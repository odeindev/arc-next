// shared/ui/pill.tsx
import React from 'react';
import { cn } from '@/shared/lib/utils';

interface PillProps {
  active?: boolean;
  count?: number;
  onClick?: () => void;
  children: React.ReactNode;
}

/** Кнопка-«пилюля»: навигация по правилам, фильтр категорий магазина. */
export const Pill: React.FC<PillProps> = ({ active = false, count, onClick, children }) => (
  <button
    type="button"
    aria-pressed={active}
    onClick={onClick}
    className={cn(
      'px-4 py-2 text-sm rounded-full transition-all',
      active
        ? 'bg-primary text-primary-foreground font-medium shadow-lg shadow-primary/20'
        : 'bg-surface/90 text-fg-secondary hover:bg-surface-active',
    )}
  >
    {children}
    {count !== undefined && (
      <span className={cn('ml-2', active ? 'text-primary-foreground/70' : 'text-fg-muted')}>{count}</span>
    )}
  </button>
);

/** Плашка со счётчиком: «8 вопросов», «3 категории». */
export const StatChip: React.FC<{ value: number | string; label: string }> = ({ value, label }) => (
  <div className="bg-surface/90 px-4 py-2 rounded-lg text-fg-secondary flex items-center">
    <span className="font-medium text-primary mr-2">{value}</span>
    <span>{label}</span>
  </div>
);
