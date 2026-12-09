// ============================================
// features/auth/api/auth-api.ts
// ============================================
async function postJson(url: string, body: unknown, fallbackError: string) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || fallbackError);
  }

  return response.json();
}

export const authApi = {
  register: (email: string, password: string) =>
    postJson("/api/auth/register", { email, password }, "Ошибка регистрации"),

  verifyEmail: (email: string, code: string) =>
    postJson("/api/auth/verify-email", { email, code }, "Ошибка верификации"),

  resendCode: (email: string) =>
    postJson("/api/auth/resend-code", { email }, "Не удалось отправить код"),

  resetPassword: (email: string) =>
    postJson("/api/auth/reset-password", { email }, "Ошибка сброса пароля"),
};
