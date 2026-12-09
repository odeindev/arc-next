//components/features/auth/ui/new-password-form/new-password-form.tsx

"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/shared/ui";
import { useNewPasswordForm } from "./use-new-password-form";

interface NewPasswordFormProps {
  token: string;
}

const inputClassName =
  "px-2 bg-amber-50 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6";

export const NewPasswordForm: React.FC<NewPasswordFormProps> = ({ token }) => {
  const router = useRouter();
  const { form, status, error, onSubmit, isLoading } =
    useNewPasswordForm(token);
  const { errors } = form.formState;

  return (
    <div className="w-full max-w-md rounded-xl bg-slate-800 p-8 shadow-xl">
      <h1 className="mb-6 text-center text-2xl font-semibold text-white">
        Новый пароль
      </h1>

      {status === "checking" && (
        <p className="text-center text-sm text-slate-300">
          Проверяем ссылку...
        </p>
      )}

      {status === "invalid" && (
        <div className="space-y-6 text-center">
          <p className="text-sm text-red-400">
            Ссылка недействительна или уже использована. Запросите новую.
          </p>
          <div className="flex justify-around">
            <Button
              color="green"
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
              className="block text-sm font-medium leading-6 text-white"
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
              <p className="mt-1 text-sm text-red-400">
                {errors.password.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium leading-6 text-white"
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
              <p className="mt-1 text-sm text-red-400">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {error && (
            <p className="text-red-400 px-4 py-2 text-center text-sm bg-slate-900 rounded-md">
              {error}
            </p>
          )}

          <div className="flex justify-around">
            <Button
              color="green"
              text={isLoading ? "Сохранение..." : "Сохранить пароль"}
              disabled={isLoading}
            />
          </div>
        </form>
      )}

      {status === "success" && (
        <div className="space-y-6 text-center">
          <p className="text-sm text-green-400">
            Пароль изменён. Теперь можно войти.
          </p>
          <div className="flex justify-around">
            <Button
              color="green"
              text="Войти"
              onClick={() => router.push("/?auth=login")}
            />
          </div>
        </div>
      )}
    </div>
  );
};
