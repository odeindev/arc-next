import React, { ReactNode } from 'react';
import { cn } from '@/shared/lib/utils';

const variants = {
  /** Главное действие экрана */
  primary: 'border-primary bg-primary text-primary-foreground hover:border-primary-soft hover:bg-primary-soft active:bg-primary-hover',
  /** Всё остальное */
  secondary: 'border-line-strong bg-transparent text-fg hover:border-fg-subtle hover:bg-highlight/10 active:bg-highlight/5',
  /** Удаление, отмена, выход из аккаунта */
  danger: 'border-danger/50 bg-transparent text-danger hover:border-danger hover:bg-danger/10 active:bg-danger/20',
} as const;

interface ButtonProps {
  variant?: keyof typeof variants;
  text?: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  children?: ReactNode;
  icon?: ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'secondary', text, onClick, className, disabled, children, icon,
}) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={cn(
      'inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-bold transition-colors',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cool',
      'disabled:pointer-events-none disabled:opacity-50',
      variants[variant],
      className,
    )}
  >
    {children ?? (<>{icon}{text}</>)}
  </button>
);
