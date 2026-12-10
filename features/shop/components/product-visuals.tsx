// features/shop/components/product-visuals.tsx
// Общие визуальные элементы товара: карточка магазина, строка корзины.
import React from 'react';
import Image from 'next/image';
import { getCategory } from '../categories';
import type { Product } from '../catalog';

export const ProductIcon: React.FC<{ name: string; icon?: string; size?: number }> = ({
  name,
  icon,
  size = 56,
}) => (
  <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
    <div className="absolute inset-0 rounded-lg bg-primary/20 blur-md" />
    {icon ? (
      <Image src={icon} alt={name} width={size} height={size} className="relative z-10 rounded-lg" />
    ) : (
      <div className="relative z-10 flex h-full w-full items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-deep">
        <span className="text-xl font-bold text-primary-foreground">{name.charAt(0).toUpperCase()}</span>
      </div>
    )}
  </div>
);

export const ProductTypeBadge: React.FC<{ type: Product['type'] }> = ({ type }) => {
  const category = getCategory(type);
  return (
    <p className="flex items-center text-sm text-fg-muted">
      <span className={`mr-2 inline-block h-2 w-2 rounded-full ${category.dotClass}`} />
      {category.badge}
    </p>
  );
};
