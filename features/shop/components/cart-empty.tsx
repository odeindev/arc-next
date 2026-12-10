// features/shop/components/cart-empty.tsx
import React from 'react';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { SectionTitle } from '@/shared/ui/section-title';
import type { Product } from '../catalog';
import { ProductCard } from './product-card';

interface CartEmptyProps {
  /** Подборка товаров под сообщением; пустой массив — блок не показывается */
  suggestions: Product[];
  onAddToCart: (product: Product) => void;
}

const CartEmpty: React.FC<CartEmptyProps> = ({ suggestions, onAddToCart }) => (
  <div className="overflow-hidden rounded-xl bg-surface-raised shadow-xl backdrop-blur-sm">
    <div className="flex flex-col items-center px-6 py-14 text-center">
      {/* то же янтарное свечение, что у сундука на главной */}
      <div className="relative mb-6 flex h-28 w-28 items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-primary)_28%,transparent)_0%,transparent_70%)]" />
        <ShoppingCart size={56} className="relative text-primary" />
      </div>
      <h2 className="mb-3 text-3xl font-bold text-fg">Корзина пока пуста</h2>
      <p className="mb-8 max-w-md text-fg-secondary">
        Выберите привилегии или ключи в магазине — они появятся здесь, и можно будет оформить заказ.
      </p>
      <Link href="/shop">
        <Button color="amber" variant="primary" text="Перейти в магазин" className="w-64 py-3" />
      </Link>
    </div>

    {suggestions.length > 0 && (
      <div className="border-t border-line-subtle/50 p-6">
        <SectionTitle title="Популярное в магазине" />
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(15.5rem,1fr))] gap-5">
          {suggestions.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isInCart={false}
              onAddToCart={() => onAddToCart(product)}
              onRemoveFromCart={() => {}}
            />
          ))}
        </ul>
      </div>
    )}
  </div>
);

export default CartEmpty;
