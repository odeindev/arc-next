// app/api/auth/reset-password/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/server/db";
import { resetPasswordRequestSchema } from "@/components/features/auth/model/schemas";
import { sendPasswordResetEmail } from "@/server/email";
import {
  createPasswordResetToken,
  getResetCooldownSeconds,
} from "@/server/password-reset";

// Один и тот же ответ для любого email, чтобы по нему нельзя было узнать, есть ли аккаунт
const GENERIC_RESPONSE = {
  message: "Если учётная запись существует, инструкции будут отправлены",
};

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  const parsed = resetPasswordRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0].message },
      { status: 400 },
    );
  }
  const { email } = parsed.data;

  try {
    // Адрес сайта берём только из настроек: адрес из заголовков запроса подделывается,
    // и в письмо могла бы попасть ссылка на чужой сайт.
    const appUrl = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "");
    if (!appUrl) {
      console.error("Не задана переменная окружения NEXT_PUBLIC_APP_URL");
      return NextResponse.json(
        { error: "Произошла ошибка при обработке запроса" },
        { status: 500 },
      );
    }

    const user = await prisma.user.findFirst({
      where: { email: { equals: email, mode: "insensitive" } },
    });

    // Для неподтверждённого аккаунта сброс не нужен: его завершают повторной регистрацией
    if (!user || !user.emailVerified) {
      return NextResponse.json(GENERIC_RESPONSE);
    }

    // Слишком частые запросы молча пропускаем
    if ((await getResetCooldownSeconds(user.id)) > 0) {
      return NextResponse.json(GENERIC_RESPONSE);
    }

    const token = await createPasswordResetToken(user.id);

    try {
      await sendPasswordResetEmail(
        user.email,
        `${appUrl}/reset-password/${token}`,
      );
    } catch (emailError) {
      console.error("Ошибка отправки письма со сбросом пароля:", emailError);
      return NextResponse.json(
        { error: "Не удалось отправить письмо. Попробуйте ещё раз позже." },
        { status: 500 },
      );
    }

    return NextResponse.json(GENERIC_RESPONSE);
  } catch (error) {
    console.error("Ошибка при обработке запроса на сброс пароля:", error);
    return NextResponse.json(
      { error: "Произошла ошибка при обработке запроса" },
      { status: 500 },
    );
  }
}
