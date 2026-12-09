// ============================================
// features/auth/model/schemas.ts
// ============================================
import { z } from "zod";
import { normalizeEmail } from "@/components/shared/lib/utils";

// bcrypt учитывает только первые 72 байта пароля — длиннее смысла нет
const PASSWORD_MAX_LENGTH = 72;

const passwordRule = z
  .string()
  .min(6, "Пароль должен содержать минимум 6 символов")
  .max(
    PASSWORD_MAX_LENGTH,
    `Пароль не должен быть длиннее ${PASSWORD_MAX_LENGTH} символов`,
  );

export const loginSchema = z.object({
  email: z.string().email("Введите корректный email"),
  password: z.string().min(1, "Введите пароль"),
});

export const registrationSchema = z
  .object({
    email: z.string().email("Введите корректный email"),
    password: passwordRule,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  });

export const newPasswordSchema = z
  .object({
    password: passwordRule,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  });

export const verificationSchema = z.object({
  code: z.string().regex(/^\d{6}$/, "Код состоит из 6 цифр"),
});

export const passwordResetSchema = z.object({
  email: z.string().email("Введите корректный email"),
});

// ============================================
// Схемы запросов к серверным обработчикам.
// В отличие от клиентских, приводят email к нижнему регистру.
// ============================================
const serverEmail = z
  .string({ required_error: "Укажите email" })
  .trim()
  .email("Введите корректный email")
  .max(254, "Слишком длинный email")
  .transform(normalizeEmail);

export const registerRequestSchema = z.object({
  email: serverEmail,
  password: z
    .string({ required_error: "Укажите пароль" })
    .min(6, "Пароль должен содержать минимум 6 символов")
    .max(
      PASSWORD_MAX_LENGTH,
      `Пароль не должен быть длиннее ${PASSWORD_MAX_LENGTH} символов`,
    ),
});

export const verifyEmailRequestSchema = z.object({
  email: serverEmail,
  code: z
    .string({ required_error: "Укажите код" })
    .regex(/^\d{6}$/, "Код состоит из 6 цифр"),
});

export const resendCodeRequestSchema = z.object({
  email: serverEmail,
});

export const resetPasswordRequestSchema = resendCodeRequestSchema;

export const updatePasswordRequestSchema = z.object({
  // токен — 32 случайных байта в hex
  token: z
    .string({ required_error: "Токен не предоставлен" })
    .regex(/^[0-9a-f]{64}$/, "Недействительный токен"),
  password: passwordRule,
});
