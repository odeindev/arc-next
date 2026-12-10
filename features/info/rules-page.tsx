// features/info/rules-page.tsx
'use client';

import React, { useMemo } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Pill } from '@/shared/ui/pill';
import { InfoPage } from './components/info-page';
import { RuleSection } from './components/rule-section';
import { useActiveSection } from './use-scroll';
import type { InfoSection } from './types';

interface RulesPageProps {
  sections: InfoSection<string>[];
  className?: string;
}

const getRuleSearchTexts = (rule: string) => [rule];

export const RulesPage: React.FC<RulesPageProps> = ({ sections, className }) => {
  const { activeSection, highlightedSection, setSectionRef, scrollToSection } =
    useActiveSection(sections);

  const navigation = useMemo(
    () => (
      <div className="flex flex-wrap gap-2">
        {sections.map((section) => (
          <Pill key={section.id} active={activeSection === section.id} onClick={() => scrollToSection(section.id)}>
            {section.title}
          </Pill>
        ))}
      </div>
    ),
    [sections, activeSection, scrollToSection],
  );

  return (
    <InfoPage
      className={className}
      title="Правила сервера"
      iconSrc="/icons/rules-icon.webm"
      iconAlt="Rules"
      headerTitle="Общие правила и положения"
      headerIcon={AlertTriangle}
      headerExtra={navigation}
      searchPlaceholder="Поиск по правилам..."
      panelClassName="bg-surface-raised/70"
      sections={sections}
      getSearchTexts={getRuleSearchTexts}
      renderSections={(filtered, query) =>
        filtered.map((section) => (
          <RuleSection
            key={section.id}
            id={section.id}
            title={section.title}
            rules={section.items}
            isHighlighted={highlightedSection === section.id}
            searchQuery={query}
            setRef={(el) => setSectionRef(el, section.id)}
          />
        ))
      }
    />
  );
};

export default RulesPage;
