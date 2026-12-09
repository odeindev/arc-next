// @app/api/auth/register/route.ts
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { Prisma } from "@prisma/client";
import { prisma } from "@/prisma/prisma-client";
import { registerRequestSchema } from "@/components/features/auth/model/schemas";
import { sendVerificationEmail } from "@/components/shared/lib/email";
import {
  getResendCooldownSeconds,
  replaceVerificationCode,
} from "@/components/shared/lib/verification";

const ALREADY_EXISTS = "Пользователь с таким email уже существует";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  const parsed = registerRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0].message },
      { status: 400 },
    );
  }
  const { email, password } = parsed.data;

  try {
    // Ищем без учёта регистра: старые записи могли быть сохранены как ввёл пользователь
    const existing = await prisma.user.findFirst({
      where: { email: { equals: email, mode: "insensitive" } },
    });

    if (existing?.emailVerified) {
      return NextResponse.json({ error: ALREADY_EXISTS }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    let userId: string;

    if (existing) {
      // Регистрация не была завершена (код потерян или истёк). Не блокируем человека:
      // принимаем новый пароль и отправляем новый код. Старый пароль перестаёт действовать.
      const waitSeconds = await getResendCooldownSeconds(existing.id);
      if (waitSeconds > 0) {
        return NextResponse.json(
          {
            error: `Код уже отправлен. Повторить можно через ${waitSeconds} с.`,
          },
          { status: 429 },
        );
      }

      await prisma.user.update({
        where: { id: existing.id },
        data: { password: hashedPassword },
      });
      userId = existing.id;
    } else {
      try {
        const user = await prisma.user.create({
          data: { email, password: hashedPassword, username: "" },
        });
        userId = user.id;
      } catch (error) {
        // Два одновременных запроса с одним email: второй упрётся в уникальный индекс
        if (
          error instanceof Prisma.PrismaClientKnownRequestError &&
          error.code === "P2002"
        ) {
          return NextResponse.json({ error: ALREADY_EXISTS }, { status: 409 });
        }
        throw error;
      }
    }

    const code = await replaceVerificationCode(userId);

    try {
      await sendVerificationEmail(existing?.email ?? email, code);
    } catch (emailError) {
      // Пользователь остаётся неподтверждённым: он может повторить регистрацию
      console.error("Ошибка отправки email:", emailError);
      return NextResponse.json(
        {
          error:
            "Не удалось отправить код подтверждения. Пожалуйста, попробуйте ещё раз или обратитесь в поддержку.",
        },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Код подтверждения отправлен на ваш email",
      email,
    });
  } catch (error) {
    console.error("Ошибка регистрации:", error);
    return NextResponse.json(
      { error: "Внутренняя ошибка сервера" },
      { status: 500 },
    );
  }
}
