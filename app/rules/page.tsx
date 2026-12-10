// app/rules/page.tsx
import type { Metadata } from 'next';
import RulesPage from '@/features/info/rules-page';
import { getRuleSections } from '@/features/info/data';

export const metadata: Metadata = { title: 'Правила сервера — Arc Web' };

// Серверный компонент: JSON читается при сборке и попадает прямо в HTML.
export default function Page() {
  return <RulesPage sections={getRuleSections()} />;
}
