'use client';

import { cn } from '@/shared/lib/utils';
import { Check, Copy, Server } from 'lucide-react';
import { ServerInfoProps } from './types';

// =====================================================
// КОНСТАНТЫ
// =====================================================
const UI_CONFIG = {
  ANIMATION: {
    PULSE_DURATION: 'animate-pulse',
    FADE_IN: 'animate-in fade-in slide-in-from-bottom-2 duration-300',
    FADE_IN_TEXT: 'animate-in fade-in slide-in-from-bottom-1 duration-300',
  },
  COLORS: {
    PRIMARY: 'blue',
    SUCCESS: 'green',
  },
} as const;

// =====================================================
// КОМПОНЕНТ
// =====================================================
export const ServerInfoCard = ({ serverVersion, serverIp, onCopy, copied }: ServerInfoProps) => {
  // Упрощенная обработка нажатия (вся логика в родительском компоненте)
  const handleCopy = () => {
    onCopy();
  };

  return (
    <div
      className={cn(
        'relative px-6 py-8 rounded-xl overflow-hidden',
        'border border-line-subtle',
        'bg-gradient-to-t from-surface/70 to-surface-deep/70',
        'shadow-xl max-w-lg mx-auto mt-4 transition-all duration-300',
        'backdrop-blur-sm'
      )}
    >
      {/* Декоративные элементы фона */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-64 h-64 bg-info-strong/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-info-deep/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      </div>

      {/* Информация о версии */}
      <div className="relative flex items-center justify-center gap-4 mb-6">
        <div
          className={cn(
            'border border-info-strong/50 rounded-full',
            'bg-gradient-to-br from-info-deep/30 to-info-deep/30',
            'p-2.5 shadow-lg shadow-info-deep/20',
            UI_CONFIG.ANIMATION.PULSE_DURATION
          )}
          aria-hidden="true"
        >
          <Server className="text-info" size={22} />
        </div>
        <span className="font-bold text-fg text-lg">
          Версия сервера:{' '}
          <span className="text-info relative">
            {serverVersion}
            <span className="absolute bottom-0.5 left-0 w-full h-px bg-gradient-to-r from-transparent via-info/50 to-transparent" />
          </span>
        </span>
      </div>

      {/* Копирование IP */}
      <div className="bg-gradient-to-t from-surface-raised/90 to-surface/90 px-6 py-4 rounded-lg mb-2 border border-line-subtle/50 shadow-inner">
        <div className="text-center text-fg-secondary mb-3 font-medium">
          Нажми, чтобы скопировать адрес:
        </div>
        <button
          className={cn(
            'relative flex items-center justify-center gap-3 w-full',
            'cursor-pointer p-3 rounded-lg group',
            'transition-all duration-300 overflow-hidden',
            'focus:outline-none focus:ring-2 focus:ring-info-strong/50'
          )}
          onClick={handleCopy}
          aria-label={copied ? 'IP адрес скопирован' : 'Скопировать IP адрес'}
          tabIndex={0}
        >
          {/* Интерактивный фон с hover-эффектом */}
          <div
            className={cn(
              'absolute inset-0',
              'bg-gradient-to-r from-info-strong/10 to-info-deep/10',
              'group-hover:from-info-strong/30 group-hover:to-info-deep/30',
              'border border-info-strong/30 rounded-lg',
              'transition-all duration-300'
            )}
          >
            <div
              className={cn(
                'absolute inset-0 opacity-0 group-hover:opacity-100',
                'transition-opacity duration-300 rounded-lg',
                'bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-info-strong)_30%,transparent)_0%,transparent_70%)]',
                '[transform-origin:center] group-hover:scale-150'
              )}
            />
          </div>

          <span className="font-semibold text-fg text-lg relative z-10">IP:</span>
          <span
            className={cn(
              'font-bold text-info mr-2 text-lg tracking-wide relative z-10',
              'group-hover:text-info-soft transition-colors duration-300'
            )}
          >
            {serverIp}
          </span>

          <div className="relative z-10 transition-transform group-hover:scale-110 duration-300">
            {copied ? (
              <span className="flex items-center text-success gap-1">
                <Check size={20} className={UI_CONFIG.ANIMATION.FADE_IN} />
                <span className={cn('text-sm', UI_CONFIG.ANIMATION.FADE_IN_TEXT)}>
                  Скопировано
                </span>
              </span>
            ) : (
              <Copy
                size={20}
                className="text-fg-muted group-hover:text-info transition-colors duration-300"
              />
            )}
          </div>
        </button>
      </div>

      {/* Декоративная нижняя линия */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-info-strong/40 to-transparent"
        aria-hidden="true"
      />
    </div>
  );
};
