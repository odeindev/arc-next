// app/faq/page.tsx
import type { Metadata } from 'next';
import FAQPage from '@/features/info/faq-page';
import { getFaqData } from '@/features/info/data';

export const metadata: Metadata = { title: 'Часто задаваемые вопросы — Arc Web' };

// Серверный компонент: JSON читается при сборке и попадает прямо в HTML.
export default function Page() {
  const { sections, extraNote } = getFaqData();
  return <FAQPage sections={sections} extraNote={extraNote} />;
}
