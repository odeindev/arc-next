// features/info/faq-page.tsx
'use client';

import React, { useCallback, useMemo, useState } from 'react';
import { HelpCircle } from 'lucide-react';
import { InfoPage } from './components/info-page';
import { SectionTitle } from '@/shared/ui/section-title';
import { StatChip } from '@/shared/ui/pill';
import { FAQItem } from './components/faq-item';
import type { FaqEntry, FaqExtraNote, InfoSection } from './types';

interface FAQPageProps {
  sections: InfoSection<FaqEntry>[];
  extraNote: FaqExtraNote | null;
  className?: string;
}

const getFaqSearchTexts = (faq: FaqEntry) => [faq.question, faq.answer];

export const FAQPage: React.FC<FAQPageProps> = ({ sections, extraNote, className }) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggle = useCallback((key: string) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const stats = useMemo(
    () => (
      <div className="flex flex-wrap gap-3">
        <StatChip value={sections.reduce((n, s) => n + s.items.length, 0)} label="вопросов" />
        <StatChip value={sections.length} label="категорий" />
      </div>
    ),
    [sections],
  );

  return (
    <InfoPage
      className={className}
      title="Часто задаваемые вопросы"
      iconSrc="/icons/faq-icon.webm"
      iconAlt="FAQ"
      headerTitle="Ответы на популярные вопросы"
      headerIcon={HelpCircle}
      headerExtra={stats}
      searchPlaceholder="Поиск по вопросам и ответам..."
      sections={sections}
      getSearchTexts={getFaqSearchTexts}
      renderSections={(filtered, query) => (
        <ul className="flex flex-col divide-y divide-line-subtle/50">
          {filtered.map((section) => (
            <li key={section.id} className="p-6">
              <SectionTitle title={section.title} />
              <ul className="space-y-4">
                {section.items.map((faq, index) => {
                  const key = `${section.id}-${index}`;
                  return (
                    <FAQItem
                      key={key}
                      question={faq.question}
                      answer={faq.answer}
                      isOpen={!!expanded[key]}
                      onToggle={() => toggle(key)}
                      searchQuery={query}
                    />
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      )}
      renderFooter={
        extraNote
          ? () => (
              <div className="p-6 border-t border-line-subtle/50">
                <h2 className="text-xl text-primary font-bold mb-2">{extraNote.title}</h2>
                <div className="text-fg-secondary bg-surface-raised/30 p-4 rounded-lg space-y-3">
                  {extraNote.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            )
          : undefined
      }
    />
  );
};

export default FAQPage;
