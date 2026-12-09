// components/shared/lib/verification.ts
// Серверные помощники для кодов подтверждения email.
import { randomInt } from "crypto";
import { prisma } from "@/prisma/prisma-client";

/** Срок жизни кода подтверждения. Используется и в БД, и в тексте письма. */
export const VERIFICATION_CODE_TTL_MINUTES = 30;

/** Минимальная пауза между отправками кода одному пользователю. */
export const VERIFICATION_RESEND_COOLDOWN_SECONDS = 60;

/** 6-значный код из криптографического генератора (а не Math.random). */
export function generateVerificationCode(): string {
  return randomInt(100000, 1000000).toString();
}

/**
 * Сколько секунд осталось до разрешённой повторной отправки кода.
 * 0 — можно отправлять.
 */
export async function getResendCooldownSeconds(
  userId: string,
): Promise<number> {
  const latest = await prisma.emailVerification.findFirst({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
  if (!latest) return 0;

  const elapsedSeconds = (Date.now() - latest.createdAt.getTime()) / 1000;
  return Math.max(
    0,
    Math.ceil(VERIFICATION_RESEND_COOLDOWN_SECONDS - elapsedSeconds),
  );
}

/** Удаляет старые коды пользователя, создаёт новый и возвращает его. */
export async function replaceVerificationCode(userId: string): Promise<string> {
  const code = generateVerificationCode();
  const expiresAt = new Date(
    Date.now() + VERIFICATION_CODE_TTL_MINUTES * 60 * 1000,
  );

  await prisma.$transaction([
    prisma.emailVerification.deleteMany({ where: { userId } }),
    prisma.emailVerification.create({ data: { userId, code, expiresAt } }),
  ]);

  return code;
}
