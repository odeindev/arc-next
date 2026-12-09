//components/features/auth/ui/verification-form/use-verification-form.ts

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { verificationSchema } from "../../model/schemas";
import type { VerificationFormData } from "../../model/types";

export const useVerificationForm = (email: string, onSuccess: () => void) => {
  const [error, setError] = useState<string | null>(null);

  const form = useForm<VerificationFormData>({
    resolver: zodResolver(verificationSchema),
    defaultValues: {
      code: "",
    },
  });

  const onSubmit = async (data: VerificationFormData) => {
    setError(null);

    try {
      // Подтверждает email и сразу создаёт сессию (см. провайдер "email-code" в server/auth.ts)
      const result = await signIn("email-code", {
        email,
        code: data.code,
        redirect: false,
      });

      if (!result?.ok) {
        setError(
          "Неверный или истёкший код. После нескольких неверных попыток запросите новый код кнопкой ниже",
        );
        return;
      }

      onSuccess();
    } catch {
      setError("Не удалось выполнить вход. Попробуйте ещё раз");
    }
  };

  return {
    form,
    error,
    onSubmit: form.handleSubmit(onSubmit),
    isLoading: form.formState.isSubmitting,
  };
};
