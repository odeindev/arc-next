"use client";

import React, { useState, useRef, useEffect, ReactNode } from 'react';

interface ButtonProps {
  color: 'green' | 'blue' | 'orange' | 'amber' | 'purple' | 'turquoise' | 'red';
  text?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  children?: ReactNode;
  icon?: ReactNode;
  /** tinted — полупрозрачная заливка цветом (по умолчанию); primary — сплошная заливка бренд-цветом для главного действия на экране */
  variant?: 'tinted' | 'primary';
}

const colorClasses = {
  green: {
    gradient: 'from-btn-green/30 to-btn-green-deep/30 hover:from-btn-green/40 hover:to-btn-green-deep/40',
    border: 'border-btn-green/50',
    boxShadow: 'hover:shadow-[0_4px_12px_-1px_color-mix(in_srgb,var(--color-btn-green)_30%,transparent)]',
    glowColor: 'color-mix(in srgb, var(--color-btn-green) 60%, transparent)'
  },
  blue: {
    gradient: 'from-btn-blue/30 to-btn-blue-deep/30 hover:from-btn-blue/40 hover:to-btn-blue-deep/40',
    border: 'border-btn-blue/50',
    boxShadow: 'hover:shadow-[0_4px_12px_-1px_color-mix(in_srgb,var(--color-btn-blue)_30%,transparent)]',
    glowColor: 'color-mix(in srgb, var(--color-btn-blue) 60%, transparent)'
  },
  orange: {
    gradient: 'from-btn-orange/30 to-btn-orange-deep/30 hover:from-btn-orange/40 hover:to-btn-orange-deep/40',
    border: 'border-btn-orange/50',
    boxShadow: 'hover:shadow-[0_4px_12px_-1px_color-mix(in_srgb,var(--color-btn-orange)_30%,transparent)]',
    glowColor: 'color-mix(in srgb, var(--color-btn-orange) 60%, transparent)'
  },
  amber: {
    gradient: 'from-btn-amber/30 to-btn-amber-deep/30 hover:from-btn-amber/40 hover:to-btn-amber-deep/40',
    border: 'border-btn-amber/50',
    boxShadow: 'hover:shadow-[0_4px_12px_-1px_color-mix(in_srgb,var(--color-btn-amber)_30%,transparent)]',
    glowColor: 'color-mix(in srgb, var(--color-btn-amber) 60%, transparent)'
  },
  purple: {
    gradient: 'from-btn-purple/30 to-btn-purple-deep/30 hover:from-btn-purple/40 hover:to-btn-purple-deep/40',
    border: 'border-btn-purple/50',
    boxShadow: 'hover:shadow-[0_4px_12px_-1px_color-mix(in_srgb,var(--color-btn-purple)_30%,transparent)]',
    glowColor: 'color-mix(in srgb, var(--color-btn-purple) 60%, transparent)'
  },
  turquoise: {
    gradient: 'from-btn-turquoise/30 to-btn-turquoise-deep/30 hover:from-btn-turquoise/40 hover:to-btn-turquoise-deep/40',
    border: 'border-btn-turquoise/50',
    boxShadow: 'hover:shadow-[0_4px_12px_-1px_color-mix(in_srgb,var(--color-btn-turquoise)_30%,transparent)]',
    glowColor: 'color-mix(in srgb, var(--color-btn-turquoise) 60%, transparent)'
  },
  red: {
    gradient: 'from-btn-red/30 to-btn-red-deep/30 hover:from-btn-red/40 hover:to-btn-red-deep/40',
    border: 'border-btn-red/50',
    boxShadow: 'hover:shadow-[0_4px_12px_-1px_color-mix(in_srgb,var(--color-btn-red)_30%,transparent)]',
    glowColor: 'color-mix(in srgb, var(--color-btn-red) 60%, transparent)'
  }
} as const;

export const Button: React.FC<ButtonProps> = ({
  color,
  text,
  href,
  onClick,
  className = '',
  disabled = false,
  children,
  icon,
  variant = 'tinted'
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      if (buttonRef.current) {
        const rect = buttonRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        });
      }
    };

    if (isHovered && !disabled) {
      window.addEventListener('mousemove', updateMousePosition);
    }

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, [isHovered, disabled]);

  const colorConfig = colorClasses[color];
  const isPrimary = variant === 'primary';
  const shadow = isPrimary ? '' : 'text-shadow-sm';

  const renderContent = () => {
    if (children) return children;
    
    const textContent = text || '';
    const contentWithIcon = (
      <div className="flex items-center justify-center">
        {icon && <span className="inline-flex items-center">{icon}</span>}
        {textContent && <span className={icon ? "ml-2" : ""}>{textContent}</span>}
      </div>
    );
    
    if (href) {
      return (
        <a
          href={disabled ? undefined : href}
          className={`relative z-10 ${shadow} pointer-events-none w-full inline-flex items-center justify-center`}
        >
          {contentWithIcon}
        </a>
      );
    }
    
    return (
      <span className={`relative z-10 ${shadow} w-full inline-flex items-center justify-center`}>
        {contentWithIcon}
      </span>
    );
  };

  return (
    <button
      ref={buttonRef}
      onMouseEnter={() => !disabled && setIsHovered(true)}
      onMouseLeave={() => !disabled && setIsHovered(false)}
      onClick={!disabled ? onClick : undefined}
      disabled={disabled}
      className={`
        relative 
        inline-block 
        px-4 py-2 
        text-sm 
        font-bold 
        ${isPrimary ? 'text-primary-foreground' : 'text-fg'} 
        rounded-[4px] 
        border 
        overflow-hidden 
        transition-all 
        duration-300 
        ease-in-out 
        ${!disabled ? 'cursor-pointer hover:scale-105' : 'cursor-not-allowed opacity-50'}
        ${isPrimary
          ? 'bg-primary border-primary hover:bg-primary-hover hover:shadow-[0_4px_12px_-1px_color-mix(in_srgb,var(--color-primary)_40%,transparent)]'
          : `bg-gradient-to-r ${colorConfig.gradient} ${colorConfig.border} ${!disabled ? colorConfig.boxShadow : ''}`}
        ${className}
      `}
      style={
        !disabled
          ? ({
              '--mouse-x': `${mousePosition.x}px`,
              '--mouse-y': `${mousePosition.y}px`,
            } as React.CSSProperties)
          : undefined
      }
    >
      {renderContent()}

      {!disabled && !isPrimary && (
        <div
          className={`
            absolute 
            inset-0 
            transition-opacity 
            duration-300 
            ${isHovered ? 'opacity-100' : 'opacity-0'}
          `}
          style={{
            background: `radial-gradient(
              circle 100px at var(--mouse-x) var(--mouse-y), 
              ${colorConfig.glowColor}, 
              transparent 60%
            )`,
          }}
        />
      )}
    </button>
  );
};
