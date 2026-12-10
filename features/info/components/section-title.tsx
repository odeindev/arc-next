// features/info/components/section-title.tsx
import React from 'react';

/** Заголовок раздела (точка + название) — общий для FAQ и правил. */
export const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <div className="flex items-center mb-4">
    <div className="w-3 h-3 bg-line-strong rounded-full mr-3" />
    <h2 className="text-xl text-primary font-bold">{title}</h2>
  </div>
);
