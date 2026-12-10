// features/info/components/rule-section.tsx
import React from 'react';
import { cn } from '@/shared/lib/utils';
import { SectionTitle } from '@/shared/ui/section-title';
import { RuleItem } from './rule-item';

interface RuleSectionProps {
  title: string;
  id: string;
  rules: string[];
  isHighlighted: boolean;
  searchQuery: string;
  setRef: (el: HTMLDivElement | null) => void;
}

export const RuleSection = React.memo(function RuleSection({
  title,
  id,
  rules,
  isHighlighted,
  searchQuery,
  setRef,
}: RuleSectionProps) {
  return (
    <div
      className={cn(
        'mb-8 last:mb-0 border-b border-line-strong pb-6 last:border-0 last:pb-0 p-6 transition-all',
        isHighlighted && 'section-highlight',
      )}
      ref={setRef}
      id={id}
    >
      <SectionTitle title={title} />
      <ul className="space-y-3 py-6">
        {rules.map((rule, index) => (
          <RuleItem key={index} rule={rule} searchQuery={searchQuery} />
        ))}
      </ul>
    </div>
  );
});

export default RuleSection;
