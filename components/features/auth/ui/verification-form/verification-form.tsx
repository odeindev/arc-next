//components/features/auth/ui/verification-form/verification-form.tsx

"use client";

import React from "react";
import { Button } from "@/components/shared/ui";
import { authApi } from "../../api/auth-api";
import { useVerificationForm } from "./use-verification-form";

// Должно совпадать с паузой на сервере (VERIFICATION_RESEND_COOLDOWN_SECONDS)
const RESEND_COOLDOWN_SECONDS = 60;

interface VerificationFormProps {
  email: string;
  password: string;
  onSuccess: () => void;
}

export const VerificationForm: React.FC<VerificationFormProps> = ({
  email,
  password,
  onSuccess,
}) => {
  const { form, error, onSubmit, isLoading } = useVerificationForm(
    email,
    password,
    onSuccess,
  );

  // Код только что отправлен, поэтому пауза до повторной отправки начинается сразу
  const [cooldown, setCooldown] = React.useState(RESEND_COOLDOWN_SECONDS);
  const [isResending, setIsResending] = React.useState(false);
  const [resendInfo, setResendInfo] = React.useState<string | null>(null);
  const [resendError, setResendError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const handleResend = async () => {
    setResendInfo(null);
    setResendError(null);
    setIsResending(true);
    try {
      await authApi.resendCode(email);
      setResendInfo("Если письмо не пришло, проверьте папку «Спам».");
      setCooldown(RESEND_COOLDOWN_SECONDS);
    } catch (err) {
      setResendError(
        err instanceof Error ? err.message : "Не удалось отправить код",
      );
    } finally {
      setIsResending(false);
    }
  };

  return (
    <form className="space-y-6" onSubmit={onSubmit}>
      <div>
        <p className="text-sm text-gray-300 mb-4">
          Мы отправили код подтверждения на адрес {email}. Пожалуйста, введите
          его ниже для завершения регистрации.
        </p>
        <label
          htmlFor="verification-code"
          className="block text-sm font-medium leading-6 text-white"
        >
          Код подтверждения
        </label>
        <div className="mt-2">
          <input
            id="verification-code"
            type="text"
            {...form.register("code")}
            className="px-2 bg-amber-50 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
          />
        </div>
        {form.formState.errors.code && (
          <p className="mt-1 text-sm text-red-400">
            {form.formState.errors.code.message}
          </p>
        )}
      </div>

      {error && (
        <p className="text-[rgba(239,68,68,0.6)] px-4 py-1 text-center text-sm bg-slate-900 rounded-md transition-all duration-300 ease-in-out hover:bg-slate-700 hover:text-white">
          {error}
        </p>
      )}

      <div className="flex justify-around">
        <Button
          color="blue"
          text={isLoading ? "Проверка..." : "Подтвердить"}
          disabled={isLoading}
        />
      </div>

      <div className="text-center text-sm">
        <button
          type="button"
          onClick={handleResend}
          disabled={cooldown > 0 || isResending}
          className="text-slate-300 underline underline-offset-2 transition-colors hover:text-white disabled:cursor-not-allowed disabled:no-underline disabled:text-slate-500"
        >
          {isResending
            ? "Отправка..."
            : cooldown > 0
              ? `Отправить код ещё раз (${cooldown} с)`
              : "Отправить код ещё раз"}
        </button>
        {resendInfo && <p className="mt-2 text-slate-400">{resendInfo}</p>}
        {resendError && <p className="mt-2 text-red-400">{resendError}</p>}
      </div>
    </form>
  );
};
