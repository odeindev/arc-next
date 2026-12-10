// features/info/components/no-results.tsx
import React from 'react';

export const NoResults: React.FC = () => (
  <div className="p-12 text-center">
    <div className="text-xl text-fg-muted mb-2">По вашему запросу ничего не найдено</div>
    <div className="text-fg-subtle">Попробуйте изменить поисковый запрос</div>
  </div>
);
