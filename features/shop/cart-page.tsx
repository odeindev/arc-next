// features/shop/cart-page.tsx
import React, { useEffect } from 'react';
import { ShoppingCart } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { SectionHeader } from '@/shared/ui/section-header';
import { StatChip } from '@/shared/ui/pill';
import { getSuggestions } from '@/features/shop/catalog';
import { ContentSection } from '@/shared/ui/content-section';
import useCartStore from '@/features/shop/use-cart-store';
import { useCartCalculations } from '@/features/shop/use-cart-calculations';
import CartEmpty from '@/features/shop/components/cart-empty';
import CartList from '@/features/shop/components/cart-list';
import CartSummary from '@/features/shop/components/cart-summary';

interface Props {
  className?: string;
}

const CartPage: React.FC<Props> = ({ className }) => {
  const { 
    items: cartItems, 
    updateQuantity, 
    removeItem, 
    updateDuration, 
    clearCart,
    addItem,
    fetchCart
  } = useCartStore();
  
  const { isCartEmpty, total } = useCartCalculations(cartItems);
  
  const suggestions = React.useMemo(() => getSuggestions(4), []);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);
  
  return (
    <div className={cn('relative min-h-screen flex flex-col', className)}>
      <ContentSection title="Корзина" className="flex-grow">
        {isCartEmpty ? (
          <CartEmpty suggestions={suggestions} onAddToCart={addItem} />
        ) : (
          <div>
            <SectionHeader
              title="Товары в корзине"
              icon={ShoppingCart}
              extraContent={<StatChip value={cartItems.length} label="позиций" />}
            />
            <CartList 
              items={cartItems}
              onQuantityChange={updateQuantity}
              onDurationChange={updateDuration}
              onRemove={removeItem}
            />
            <CartSummary
              total={total}
              onClearCart={clearCart}
            />
          </div>
        )}
      </ContentSection>
    </div>
  );
};

export default CartPage;
