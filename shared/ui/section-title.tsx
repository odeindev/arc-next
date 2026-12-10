// shared/ui/section-title.tsx
import React from 'react';

interface SectionTitleProps {
  title: string;
  description?: string;
}

/** Заголовок раздела внутри панели: янтарная точка + название (+ пояснение). */
export const SectionTitle: React.FC<SectionTitleProps> = ({ title, description }) => (
  <div className="mb-4">
    <div className="flex items-center">
      <div className="w-3 h-3 bg-line-strong rounded-full mr-3" />
      <h2 className="text-xl text-primary font-bold">{title}</h2>
    </div>
    {description && <p className="mt-1 ml-6 text-sm text-fg-muted">{description}</p>}
  </div>
);
