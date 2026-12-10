// features/info/components/faq-item.tsx
import React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { highlightText, textMatches } from '../search';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  searchQuery?: string;
}

export const FAQItem = React.memo<FAQItemProps>(function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
  searchQuery = '',
}) {
  const isMatch = !!searchQuery && textMatches([question, answer], searchQuery);

  return (
    <li
      className={cn(
        'bg-surface rounded-lg shadow-sm transition-all duration-300',
        isOpen && 'ring-1 ring-primary/20 shadow-md bg-surface-raised/60',
        isMatch && 'ring-1 ring-primary/30',
      )}
    >
      <button
        className={cn(
          'w-full text-left px-5 py-4 rounded-lg flex items-center justify-between',
          'focus:outline-none focus:ring-2 focus:ring-primary/30 focus:ring-offset-2 focus:ring-offset-surface',
          'hover:bg-surface-raised/70 transition-colors',
          isOpen && 'rounded-b-none',
        )}
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="text-lg font-medium text-fg-soft flex-grow pr-4">
          {highlightText(question, searchQuery)}
        </span>
        <ChevronDown
          className={cn(
            'flex-shrink-0 w-5 h-5 text-fg-muted transition-transform duration-300',
            isOpen && 'rotate-180',
          )}
        />
      </button>

      <div
        className={cn(
          'overflow-hidden transition-all duration-300 ease-in-out',
          isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0',
        )}
      >
        <div className="px-5 py-4 text-fg-secondary border-t border-line/20 bg-surface/30 rounded-b-lg">
          <p>{highlightText(answer, searchQuery)}</p>
        </div>
      </div>
    </li>
  );
});

export default FAQItem;
