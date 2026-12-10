// features/info/components/info-page.tsx
'use client';

import React, { useMemo, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { ContentSection } from '@/shared/ui/content-section';
import { SectionHeader } from '@/shared/ui/section-header';
import { SearchField } from './search-field';
import { ScrollTopButton } from './scroll-top-button';
import { NoResults } from '@/shared/ui/no-results';
import { useDebounce } from '../use-debounce';
import { useScrollToTop } from '../use-scroll';
import { filterSections } from '../search';
import type { InfoSection } from '../types';

interface InfoPageProps<T> {
  /** Заголовок страницы и иконка над ним */
  title: string;
  iconSrc: string;
  iconAlt: string;
  /** Плашка под полем поиска */
  headerTitle: string;
  headerIcon: LucideIcon;
  headerExtra?: React.ReactNode;
  searchPlaceholder: string;
  /** Данные и поиск */
  sections: InfoSection<T>[];
  getSearchTexts: (item: T) => string[];
  /** Отрисовка отфильтрованных разделов */
  renderSections: (sections: InfoSection<T>[], query: string) => React.ReactNode;
  /** Блок под списком; не показывается во время поиска */
  renderFooter?: () => React.ReactNode;
  panelClassName?: string;
  className?: string;
}

/**
 * Каркас страниц «FAQ» и «Правила»: поиск с дебаунсом, шапка, панель со списком,
 * пустой результат и кнопка «Наверх». Специфика страниц передаётся через props.
 */
export function InfoPage<T>({
  title,
  iconSrc,
  iconAlt,
  headerTitle,
  headerIcon,
  headerExtra,
  searchPlaceholder,
  sections,
  getSearchTexts,
  renderSections,
  renderFooter,
  panelClassName = 'bg-surface-raised',
  className,
}: InfoPageProps<T>) {
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 300);
  const { showScrollTop, scrollToTop } = useScrollToTop();

  const filtered = useMemo(
    () => filterSections(sections, debouncedSearch, getSearchTexts),
    [sections, debouncedSearch, getSearchTexts],
  );

  return (
    <div className={cn('relative min-h-screen flex flex-col', className)}>
      <ContentSection title={title} iconSrc={iconSrc} iconAlt={iconAlt} className="flex-grow">
        <SearchField
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder={searchPlaceholder}
          className="mb-6"
        />

        <SectionHeader title={headerTitle} icon={headerIcon} extraContent={headerExtra} />

        <div className={cn('backdrop-blur-sm rounded-xl overflow-hidden shadow-xl', panelClassName)}>
          {filtered.length > 0 ? (
            <>
              {renderSections(filtered, debouncedSearch)}
              {!debouncedSearch && renderFooter?.()}
            </>
          ) : (
            <NoResults />
          )}
        </div>
      </ContentSection>

      <ScrollTopButton show={showScrollTop} onClick={scrollToTop} />
    </div>
  );
}
