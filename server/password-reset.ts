// server/password-reset.ts
// Серверные помощники для сброса пароля.
// В БД хранится не сам токен, а его SHA-256: если база утечёт, по ней нельзя собрать рабочую ссылку.
import { createHash, randomBytes } from "crypto";
import { prisma } from "@/server/db";

export const PASSWORD_RESET_TTL_MINUTES = 60;

/** Минимальная пауза между письмами со сбросом для одного пользователя. */
const RESET_COOLDOWN_SECONDS = 60;

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

/** Сколько секунд осталось до разрешённой повторной отправки письма. 0 — можно. */
export async function getResetCooldownSeconds(userId: string): Promise<number> {
  const latest = await prisma.passwordReset.findFirst({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
  if (!latest) return 0;

  const elapsedSeconds = (Date.now() - latest.createdAt.getTime()) / 1000;
  return Math.max(0, Math.ceil(RESET_COOLDOWN_SECONDS - elapsedSeconds));
}

/** Удаляет старые токены пользователя, создаёт новый и возвращает его (для ссылки в письме). */
export async function createPasswordResetToken(
  userId: string,
): Promise<string> {
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(
    Date.now() + PASSWORD_RESET_TTL_MINUTES * 60 * 1000,
  );

  await prisma.$transaction([
    prisma.passwordReset.deleteMany({ where: { userId } }),
    prisma.passwordReset.create({
      data: { userId, token: hashToken(token), expiresAt },
    }),
  ]);

  return token;
}

/** Находит действующую (не истёкшую) запись сброса по токену из ссылки. */
export async function findValidPasswordReset(token: string) {
  return prisma.passwordReset.findFirst({
    where: { token: hashToken(token), expiresAt: { gt: new Date() } },
  });
}
