// @app/api/auth/verify-email/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/prisma/prisma-client";
import { verifyEmailRequestSchema } from "@/components/features/auth/model/schemas";

const INVALID_CODE = "Неверный или истёкший код подтверждения";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  const parsed = verifyEmailRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0].message },
      { status: 400 },
    );
  }
  const { email, code } = parsed.data;

  try {
    const user = await prisma.user.findFirst({
      where: { email: { equals: email, mode: "insensitive" } },
      include: { emailVerifications: true },
    });

    // Не различаем «нет такого пользователя» и «неверный код»
    if (!user) {
      return NextResponse.json({ error: INVALID_CODE }, { status: 400 });
    }

    const now = new Date();
    const verificationRecord = user.emailVerifications.find(
      (v) => v.code === code && v.expiresAt > now,
    );

    if (!verificationRecord) {
      return NextResponse.json({ error: INVALID_CODE }, { status: 400 });
    }

    // Подтверждаем email и удаляем все коды этого пользователя
    await prisma.$transaction([
      prisma.user.update({
        where: { id: user.id },
        data: { emailVerified: true },
      }),
      prisma.emailVerification.deleteMany({
        where: { userId: user.id },
      }),
    ]);

    return NextResponse.json({
      success: true,
      message: "Email успешно подтверждён",
    });
  } catch (error) {
    console.error("Ошибка верификации email:", error);
    return NextResponse.json(
      { error: "Внутренняя ошибка сервера" },
      { status: 500 },
    );
  }
}
