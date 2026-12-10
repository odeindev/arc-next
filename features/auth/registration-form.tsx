// features/auth/registration-form.tsx

"use client";

import React from "react";
import { Button } from "@/shared/ui/button";
import { useRegistrationForm } from "./use-registration-form";

interface RegistrationFormProps {
  onSuccess: (data: { email: string }) => void;
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({
  onSuccess,
}) => {
  const { form, error, onSubmit, isLoading } = useRegistrationForm(onSuccess);

  return (
    <form className="space-y-6" onSubmit={onSubmit}>
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium leading-6 text-fg"
        >
          Электронный адрес
        </label>
        <div className="mt-2">
          <input
            id="email"
            type="email"
            autoComplete="email"
            {...form.register("email")}
            className="px-2 bg-field block w-full rounded-md border-0 py-1.5 text-field-fg shadow-sm focus:ring-2 focus:ring-inset focus:ring-focus sm:text-sm sm:leading-6"
          />
        </div>
        {form.formState.errors.email && (
          <p className="mt-1 text-sm text-danger">
            {form.formState.errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium leading-6 text-fg"
        >
          Пароль
        </label>
        <div className="mt-2">
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            {...form.register("password")}
            className="px-2 bg-field block w-full rounded-md border-0 py-1.5 text-field-fg shadow-sm focus:ring-2 focus:ring-inset focus:ring-focus sm:text-sm sm:leading-6"
          />
        </div>
        {form.formState.errors.password && (
          <p className="mt-1 text-sm text-danger">
            {form.formState.errors.password.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="confirm-password"
          className="block text-sm font-medium leading-6 text-fg"
        >
          Подтвердите пароль
        </label>
        <div className="mt-2">
          <input
            id="confirm-password"
            type="password"
            autoComplete="new-password"
            {...form.register("confirmPassword")}
            className="px-2 bg-field block w-full rounded-md border-0 py-1.5 text-field-fg shadow-sm focus:ring-2 focus:ring-inset focus:ring-focus sm:text-sm sm:leading-6"
          />
        </div>
        {form.formState.errors.confirmPassword && (
          <p className="mt-1 text-sm text-danger">
            {form.formState.errors.confirmPassword.message}
          </p>
        )}
      </div>

      {error && (
        <p className="text-danger-strong/60 px-4 py-1 text-center text-sm bg-surface-deep rounded-md transition-all duration-300 ease-in-out hover:bg-surface-raised hover:text-fg">
          {error}
        </p>
      )}

      <div className="flex justify-around">
        <Button variant="primary" text="Зарегистрироваться" disabled={isLoading} />
      </div>
    </form>
  );
};
