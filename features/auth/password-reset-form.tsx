// features/auth/password-reset-form.tsx

'use client';

import React from 'react';
import { Button } from '@/shared/ui/button';
import { usePasswordResetForm } from './use-password-reset-form';

interface PasswordResetFormProps {
  onSuccess: () => void;
}

export const PasswordResetForm: React.FC<PasswordResetFormProps> = ({
  onSuccess
}) => {
  const { form, successMessage, onSubmit, isLoading } = usePasswordResetForm(onSuccess);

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
            disabled={isLoading}
            {...form.register('email')}
            className="px-2 bg-field block w-full rounded-md border-0 py-1.5 text-field-fg shadow-sm focus:ring-2 focus:ring-inset focus:ring-focus sm:text-sm sm:leading-6"
          />
        </div>
        {form.formState.errors.email && (
          <p className="mt-1 text-sm text-danger">
            {form.formState.errors.email.message}
          </p>
        )}
      </div>

      {successMessage && (
        <p className="text-success px-4 py-2 text-center text-sm bg-surface rounded-md">
          {successMessage}
        </p>
      )}

      <div className="flex justify-around">
        <Button
          variant="primary"
          text={isLoading ? "Отправка..." : "Восстановить пароль"}
          disabled={isLoading}
        />
      </div>
    </form>
  );
};
