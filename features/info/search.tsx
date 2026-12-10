// features/info/search.tsx
import React from 'react';
import type { InfoSection } from './types';

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const normalizeQuery = (query: string) => query.trim().toLowerCase();

/** Есть ли запрос хотя бы в одном из текстов. */
export const textMatches = (texts: string[], query: string) => {
  const q = normalizeQuery(query);
  return !q || texts.some((text) => text.toLowerCase().includes(q));
};

/**
 * Оставляет в разделах только подходящие элементы и убирает пустые разделы.
 * getTexts — какие строки элемента участвуют в поиске.
 */
export function filterSections<T>(
  sections: InfoSection<T>[],
  query: string,
  getTexts: (item: T) => string[],
): InfoSection<T>[] {
  if (!normalizeQuery(query)) return sections;
  return sections
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => textMatches(getTexts(item), query)),
    }))
    .filter((section) => section.items.length > 0);
}

/** Подсвечивает совпадения с запросом (без dangerouslySetInnerHTML). */
export function highlightText(text: string, query: string): React.ReactNode {
  const q = query.trim();
  if (!q) return text;
  // split с группой захвата: совпадения оказываются на нечётных индексах
  const parts = text.split(new RegExp(`(${escapeRegExp(q)})`, 'gi'));
  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <mark key={index} className="bg-primary/30 text-fg px-1 rounded">
        {part}
      </mark>
    ) : (
      <React.Fragment key={index}>{part}</React.Fragment>
    ),
  );
}
