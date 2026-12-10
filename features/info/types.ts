// features/info/types.ts

/** Общая модель раздела для страниц FAQ и правил. */
export interface InfoSection<T> {
  id: string;
  title: string;
  items: T[];
}

/** Вопрос-ответ из data/faq.json */
export interface FaqEntry {
  question: string;
  answer: string;
}

export interface FaqExtraNote {
  title: string;
  paragraphs: string[];
}

/** Сырой формат data/faq.json */
export interface FaqJson {
  collection: { title: string; faqs: FaqEntry[] }[];
  extraNote?: FaqExtraNote | null;
}

/** Сырой формат data/rules.json: плоский список заголовков и правил */
export type RulesJson = { title?: string; rule?: string }[];
