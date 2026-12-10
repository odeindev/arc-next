// features/shop/categories.ts
// Категории каталога. Магазин группирует товары по type и сам скрывает пустые
// категории, поэтому товаров может быть сколько угодно: добавили товар в
// catalog.ts — он появился на странице. Новая категория = новая запись здесь
// (+ значение в Product["type"]).
import { Package, Key, type LucideIcon } from 'lucide-react';
import type { Product } from './catalog';

export interface ProductCategory {
  type: Product['type'];
  title: string;
  description: string;
  /** Подпись в бейдже товара (ед. число) */
  badge: string;
  icon: LucideIcon;
  dotClass: string;
}

export const categories: ProductCategory[] = [
  {
    type: 'subscription',
    title: 'Привилегии',
    description: 'Дополнительные возможности и преимущества на сервере',
    badge: 'Привилегия',
    icon: Package,
    dotClass: 'bg-fg-subtle',
  },
  {
    type: 'key',
    title: 'Ключи к кейсам',
    description: 'Уникальные предметы и ресурсы из кейсов',
    badge: 'Ключ',
    icon: Key,
    dotClass: 'bg-fg-subtle',
  },
];

export const getCategory = (type: Product['type']) => categories.find((c) => c.type === type)!;
