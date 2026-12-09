// @app/api/auth/resend-code/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/prisma/prisma-client";
import { resendCodeRequestSchema } from "@/components/features/auth/model/schemas";
import { sendVerificationEmail } from "@/components/shared/lib/email";
import {
  getResendCooldownSeconds,
  replaceVerificationCode,
} from "@/components/shared/lib/verification";

// Один и тот же ответ для всех случаев, чтобы по нему нельзя было узнать,
// зарегистрирован ли email.
const GENERIC_RESPONSE = {
  success: true,
  message:
    "Если аккаунт существует и ещё не подтверждён, новый код отправлен на email",
};

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  const parsed = resendCodeRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0].message },
      { status: 400 },
    );
  }
  const { email } = parsed.data;

  try {
    const user = await prisma.user.findFirst({
      where: { email: { equals: email, mode: "insensitive" } },
    });

    if (!user || user.emailVerified) {
      return NextResponse.json(GENERIC_RESPONSE);
    }

    // Слишком частые запросы молча пропускаем: новое письмо не отправляется
    const waitSeconds = await getResendCooldownSeconds(user.id);
    if (waitSeconds > 0) {
      return NextResponse.json(GENERIC_RESPONSE);
    }

    const code = await replaceVerificationCode(user.id);

    try {
      await sendVerificationEmail(user.email, code);
    } catch (emailError) {
      console.error("Ошибка отправки email:", emailError);
      return NextResponse.json(
        {
          error:
            "Не удалось отправить новый код подтверждения. Пожалуйста, попробуйте ещё раз или обратитесь в поддержку.",
        },
        { status: 500 },
      );
    }

    return NextResponse.json(GENERIC_RESPONSE);
  } catch (error) {
    console.error("Ошибка отправки кода:", error);
    return NextResponse.json(
      { error: "Внутренняя ошибка сервера" },
      { status: 500 },
    );
  }
}
