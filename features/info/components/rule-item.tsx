// features/info/components/rule-item.tsx
import React from 'react';
import { highlightText } from '../search';

interface RuleItemProps {
  rule: string;
  searchQuery: string;
}

// Правило — это просто текст, поэтому без hover/cursor-pointer/role="button":
// интерактивный вид у неинтерактивного элемента вводит в заблуждение.
export const RuleItem = React.memo<RuleItemProps>(function RuleItem({ rule, searchQuery }) {
  return (
    <li className="bg-surface rounded-lg p-4 text-fg-secondary border-l-2 border-line animate-fade-in">
      {highlightText(rule, searchQuery)}
    </li>
  );
});

export default RuleItem;
