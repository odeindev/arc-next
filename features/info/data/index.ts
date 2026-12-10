// features/info/data/index.ts
//
// Единая точка загрузки контента страниц FAQ и правил.
// JSON импортируется статически и обрабатывается на сервере при сборке:
// клиент больше не делает fetch после открытия страницы, а контент
// попадает прямо в HTML. Редактировать FAQ и правила по-прежнему можно
// независимо: faq.json и rules.json — отдельные файлы.
import type { FaqEntry, FaqExtraNote, FaqJson, InfoSection, RulesJson } from '../types';
import faqJson from './faq.json';
import rulesJson from './rules.json';

export function getFaqData(): {
  sections: InfoSection<FaqEntry>[];
  extraNote: FaqExtraNote | null;
} {
  const data = faqJson as FaqJson;
  return {
    sections: data.collection.map((section, index) => ({
      id: `faq-${index}`,
      title: section.title,
      items: section.faqs,
    })),
    extraNote: data.extraNote ?? null,
  };
}

/** Плоский список [{title}, {rule}, {rule}, {title}, ...] → разделы с правилами. */
export function getRuleSections(): InfoSection<string>[] {
  return (rulesJson as RulesJson).reduce<InfoSection<string>[]>((sections, item) => {
    if (item.title) {
      sections.push({
        id: item.title.toLowerCase().replace(/\s+/g, '-'),
        title: item.title,
        items: [],
      });
    } else if (item.rule && sections.length > 0) {
      sections[sections.length - 1].items.push(item.rule);
    }
    return sections;
  }, []);
}
