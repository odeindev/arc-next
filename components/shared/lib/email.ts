// components/shared/lib/email.ts
//
// Отправка писем. Способ выбирается по переменным окружения, а не по NODE_ENV:
//   SMTP_HOST (+ SMTP_PORT)  — SMTP-сервер; для разработки это Mailpit (localhost:1025).
//   RESEND_API_KEY           — отправка через Resend (production).
// Адрес отправителя берётся из EMAIL_FROM, например: "Arc Craft <noreply@ваш-домен>".
import nodemailer from "nodemailer";
import { Resend } from "resend";
import { VERIFICATION_CODE_TTL_MINUTES } from "./verification";

interface Mail {
  to: string;
  subject: string;
  html: string;
}

/** Отправляет письмо; при любой проблеме бросает ошибку (её обрабатывает вызывающий код). */
export async function sendMail({ to, subject, html }: Mail): Promise<void> {
  const from = process.env.EMAIL_FROM;
  if (!from) {
    throw new Error("Не задана переменная окружения EMAIL_FROM");
  }

  const smtpHost = process.env.SMTP_HOST;
  if (smtpHost) {
    const transport = nodemailer.createTransport({
      host: smtpHost,
      port: Number(process.env.SMTP_PORT ?? 1025),
      secure: false,
    });
    await transport.sendMail({ from, to, subject, html });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Отправка почты не настроена: задайте SMTP_HOST (разработка) или RESEND_API_KEY (production)",
    );
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({ from, to, subject, html });
  if (error) {
    throw new Error(`Resend не отправил письмо: ${error.message}`);
  }
}

/** Письмо с кодом подтверждения регистрации. */
export async function sendVerificationEmail(
  email: string,
  code: string,
): Promise<void> {
  await sendMail({
    to: email,
    subject: "Подтверждение регистрации",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 5px;">
        <h2 style="color: #333;">Подтверждение регистрации</h2>
        <p>Благодарим вас за регистрацию! Для завершения регистрации введите следующий код:</p>
        <div style="text-align: center; margin: 20px 0;">
          <span style="font-size: 24px; font-weight: bold; padding: 10px 15px; background-color: #f5f5f5; border-radius: 5px;">${code}</span>
        </div>
        <p>Код действителен в течение ${VERIFICATION_CODE_TTL_MINUTES} минут.</p>
        <p>Если вы не запрашивали этот код, проигнорируйте это письмо.</p>
      </div>
    `,
  });
}
