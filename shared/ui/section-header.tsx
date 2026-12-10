// shared/ui/section-header.tsx
'use client'

import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/shared/lib/utils';

interface SectionHeaderProps {
  title: string;
  icon: LucideIcon;
  className?: string;
  extraContent?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ 
  title, 
  icon: Icon, 
  className, 
  extraContent 
}) => {
  return (
    <div className={cn(
      "bg-surface-raised p-6 rounded-xl mb-6 border-l-4 border-primary shadow-lg shadow-primary-hover/5",
      className
    )}>
      <h2 className="text-2xl text-fg font-bold flex items-center mb-4">
        <Icon className="mr-3 text-primary" size={28} />
        {title}
      </h2>
      
      {extraContent && (
        <div className="mt-4">
          {extraContent}
        </div>
      )}
    </div>
  );
};
