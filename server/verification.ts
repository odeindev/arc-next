// server/verification.ts
// Серверные помощники для кодов подтверждения email.
import { randomInt } from "crypto";
import { Prisma } from "@prisma/client";
import { prisma } from "@/server/db";

/** Срок жизни кода подтверждения. Используется и в БД, и в тексте письма. */
export const VERIFICATION_CODE_TTL_MINUTES = 30;

/** Минимальная пауза между отправками кода одному пользователю. */
export const VERIFICATION_RESEND_COOLDOWN_SECONDS = 60;

/**
 * Сколько раз можно вводить один и тот же код (верно или неверно).
 * 6 цифр — это 1 000 000 вариантов; без лимита код можно подобрать перебором.
 * После исчерпания попыток нужно запросить новый код (у него счётчик с нуля).
 */
export const VERIFICATION_MAX_ATTEMPTS = 5;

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

/** Удаляет старые коды пользователя, создаёт новый (со счётчиком попыток 0) и возвращает его. */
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

/**
 * Подтверждает email по коду. Работает только для ещё не подтверждённого аккаунта
 * и только один раз: после успеха все коды пользователя удаляются.
 * На один код даётся не больше VERIFICATION_MAX_ATTEMPTS попыток.
 * Возвращает пользователя или null (нет аккаунта, уже подтверждён,
 * неверный/истёкший код, попытки исчерпаны).
 */
export async function confirmEmailWithCode(email: string, code: string) {
  const user = await prisma.user.findFirst({
    where: { email: { equals: email, mode: "insensitive" } },
    include: {
      emailVerifications: {
        where: { expiresAt: { gt: new Date() } },
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
  });

  if (!user || user.emailVerified) return null;

  const verification = user.emailVerifications[0];
  if (!verification) return null;

  // Сначала засчитываем попытку, и только потом сравниваем код. Увеличение счётчика
  // выполняется одной командой в БД, поэтому параллельные запросы не обходят лимит.
  let attempts: number;
  try {
    const updated = await prisma.emailVerification.update({
      where: { id: verification.id },
      data: { attempts: { increment: 1 } },
      select: { attempts: true },
    });
    attempts = updated.attempts;
  } catch (error) {
    // Запись успели удалить (например, выслан новый код) — считаем код недействительным
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return null;
    }
    throw error;
  }

  if (attempts > VERIFICATION_MAX_ATTEMPTS) return null;
  if (verification.code !== code) return null;

  await prisma.$transaction([
    prisma.user.update({
      where: { id: user.id },
      data: { emailVerified: true },
    }),
    prisma.emailVerification.deleteMany({ where: { userId: user.id } }),
  ]);

  return user;
}
