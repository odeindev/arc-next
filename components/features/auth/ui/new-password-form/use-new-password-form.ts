//components/features/auth/ui/new-password-form/use-new-password-form.ts

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authApi } from "../../api/auth-api";
import { newPasswordSchema } from "../../model/schemas";
import type { NewPasswordFormData } from "../../model/types";

// checking — проверяем ссылку, ready — показываем форму,
// invalid — ссылка недействительна, success — пароль изменён
type Status = "checking" | "ready" | "invalid" | "success";

export const useNewPasswordForm = (token: string) => {
  const [status, setStatus] = useState<Status>("checking");
  const [error, setError] = useState<string | null>(null);

  const form = useForm<NewPasswordFormData>({
    resolver: zodResolver(newPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  // Сразу проверяем ссылку, чтобы не просить ввести пароль, который всё равно не примут
  useEffect(() => {
    let cancelled = false;

    authApi
      .validateResetToken(token)
      .then((isValid) => {
        if (!cancelled) setStatus(isValid ? "ready" : "invalid");
      })
      .catch(() => {
        if (!cancelled) setStatus("invalid");
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  const onSubmit = async (data: NewPasswordFormData) => {
    setError(null);

    try {
      await authApi.updatePassword(token, data.password);
      setStatus("success");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Не удалось обновить пароль",
      );
    }
  };

  return {
    form,
    status,
    error,
    onSubmit: form.handleSubmit(onSubmit),
    isLoading: form.formState.isSubmitting,
  };
};
