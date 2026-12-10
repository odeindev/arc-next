// shared/ui/no-results.tsx
import React from 'react';

interface NoResultsProps {
  title?: string;
  hint?: string;
}

export const NoResults: React.FC<NoResultsProps> = ({
  title = 'По вашему запросу ничего не найдено',
  hint = 'Попробуйте изменить поисковый запрос',
}) => (
  <div className="p-12 text-center">
    <div className="text-xl text-fg-muted mb-2">{title}</div>
    <div className="text-fg-subtle">{hint}</div>
  </div>
);
