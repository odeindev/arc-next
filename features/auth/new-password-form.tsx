// features/auth/new-password-form.tsx

"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/shared/ui/button";
import { useNewPasswordForm } from "./use-new-password-form";

interface NewPasswordFormProps {
  token: string;
}

const inputClassName =
  "px-2 bg-field block w-full rounded-md border-0 py-1.5 text-field-fg shadow-sm focus:ring-2 focus:ring-inset focus:ring-focus sm:text-sm sm:leading-6";

export const NewPasswordForm: React.FC<NewPasswordFormProps> = ({ token }) => {
  const router = useRouter();
  const { form, status, error, onSubmit, isLoading } =
    useNewPasswordForm(token);
  const { errors } = form.formState;

  return (
    <div className="w-full max-w-md rounded-xl bg-surface p-8 shadow-xl">
      <h1 className="mb-6 text-center text-2xl font-semibold text-fg">
        Новый пароль
      </h1>

      {status === "checking" && (
        <p className="text-center text-sm text-fg-secondary">
          Проверяем ссылку...
        </p>
      )}

      {status === "invalid" && (
        <div className="space-y-6 text-center">
          <p className="text-sm text-danger">
            Ссылка недействительна или уже использована. Запросите новую.
          </p>
          <div className="flex justify-around">
            <Button
              variant="primary"
              text="Запросить новую ссылку"
              onClick={() => router.push("/?auth=reset")}
            />
          </div>
        </div>
      )}

      {status === "ready" && (
        <form className="space-y-6" onSubmit={onSubmit}>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium leading-6 text-fg"
            >
              Новый пароль
            </label>
            <div className="mt-2">
              <input
                id="password"
                type="password"
                autoComplete="new-password"
                disabled={isLoading}
                {...form.register("password")}
                className={inputClassName}
              />
            </div>
            {errors.password && (
              <p className="mt-1 text-sm text-danger">
                {errors.password.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium leading-6 text-fg"
            >
              Повторите пароль
            </label>
            <div className="mt-2">
              <input
                id="confirmPassword"
                type="password"
                autoComplete="new-password"
                disabled={isLoading}
                {...form.register("confirmPassword")}
                className={inputClassName}
              />
            </div>
            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-danger">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {error && (
            <p className="text-danger px-4 py-2 text-center text-sm bg-surface-deep rounded-md">
              {error}
            </p>
          )}

          <div className="flex justify-around">
            <Button
              variant="primary"
              text={isLoading ? "Сохранение..." : "Сохранить пароль"}
              disabled={isLoading}
            />
          </div>
        </form>
      )}

      {status === "success" && (
        <div className="space-y-6 text-center">
          <p className="text-sm text-success">
            Пароль изменён. Теперь можно войти.
          </p>
          <div className="flex justify-around">
            <Button
              variant="primary"
              text="Войти"
              onClick={() => router.push("/?auth=login")}
            />
          </div>
        </div>
      )}
    </div>
  );
};
