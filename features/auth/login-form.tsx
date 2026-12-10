// features/auth/login-form.tsx

'use client';

import React from 'react';
import { Button } from '@/shared/ui/button';
import { useLoginForm } from './use-login-form';

interface LoginFormProps {
  onSuccess: () => void;
  onForgotPassword: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ 
  onSuccess,
  onForgotPassword
}) => {
  const { form, error, onSubmit, isLoading } = useLoginForm(onSuccess);

  return (
    <form className="space-y-6" onSubmit={onSubmit}>
      <div>
        <label htmlFor="email" className="block text-sm font-medium leading-6 text-fg">
          Электронный адрес
        </label>
        <div className="mt-2">
          <input
            id="email"
            type="email"
            autoComplete="email"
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

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="password" className="block text-sm font-medium leading-6 text-fg">
            Пароль
          </label>
          <button
            type="button"
            onClick={onForgotPassword}
            className="text-sm font-semibold text-cool-soft hover:text-fg-muted"
          >
            Забыли пароль?
          </button>
        </div>
        <div className="mt-2">
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            {...form.register('password')}
            className="px-2 bg-field block w-full rounded-md border-0 py-1.5 text-field-fg shadow-sm focus:ring-2 focus:ring-inset focus:ring-focus sm:text-sm sm:leading-6"
          />
        </div>
        {form.formState.errors.password && (
          <p className="mt-1 text-sm text-danger">
            {form.formState.errors.password.message}
          </p>
        )}
      </div>

      {error && (
        <p className="text-danger-strong/60 px-4 py-1 text-center text-sm bg-surface-deep rounded-md transition-all duration-300 ease-in-out hover:bg-surface-raised hover:text-fg">
          {error}
        </p>
      )}

      <div className="flex justify-around">
        <Button
          variant="primary"
          text="Войти в аккаунт"
          disabled={isLoading}
        />
      </div>
    </form>
  );
};
