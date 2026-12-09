// app/api/auth/update-password/route.ts
import { NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import { prisma } from "@/server/db";
import { updatePasswordRequestSchema } from "@/components/features/auth/model/schemas";
import { findValidPasswordReset } from "@/server/password-reset";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  const parsed = updatePasswordRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0].message },
      { status: 400 },
    );
  }
  const { token, password } = parsed.data;

  try {
    const passwordReset = await findValidPasswordReset(token);

    if (!passwordReset) {
      return NextResponse.json(
        { error: "Недействительный или истёкший токен" },
        { status: 400 },
      );
    }

    const hashedPassword = await bcryptjs.hash(password, 10);

    // Обновляем пароль и удаляем все токены сброса этого пользователя (ссылка работает один раз)
    await prisma.$transaction([
      prisma.user.update({
        where: { id: passwordReset.userId },
        data: { password: hashedPassword },
      }),
      prisma.passwordReset.deleteMany({
        where: { userId: passwordReset.userId },
      }),
    ]);

    return NextResponse.json({ message: "Пароль успешно обновлён" });
  } catch (error) {
    console.error("Ошибка при обновлении пароля:", error);
    return NextResponse.json(
      { error: "Произошла ошибка при обновлении пароля" },
      { status: 500 },
    );
  }
}
