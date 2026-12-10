// components/cart/CartList.tsx

import React, { useState, useEffect } from "react";
import { CartItem } from "@/features/shop/components/cart-item";
import { CartItem as CartItemType } from "@/features/shop/use-cart-store";
import { useCartCalculations } from "@/features/shop/use-cart-calculations";

interface CartListProps {
  items: CartItemType[];
  onQuantityChange: (id: number, quantity: number) => void;
  onDurationChange: (
    id: number,
    duration: "30-d" | "90-d" | "180-d" | "1-y",
  ) => void;
  onRemove: (id: number) => void;
}

const CartList: React.FC<CartListProps> = ({
  items,
  onQuantityChange,
  onDurationChange,
  onRemove,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState<number | null>(null);
  const { calculateItemTotal } = useCartCalculations(items);

  // Обработчик клика вне выпадающего списка
  useEffect(() => {
    const handleClickOutside = () => {
      if (dropdownOpen !== null) {
        setDropdownOpen(null);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [dropdownOpen]);

  return (
    <div className="bg-surface-raised backdrop-blur-sm rounded-xl overflow-hidden mb-6 shadow-xl">
      <div className="hidden md:grid grid-cols-12 gap-4 text-fg-secondary border-b border-line-subtle/70 p-6">
        <div className="col-span-6 font-medium">Товар</div>
        <div className="col-span-2 text-center font-medium">Цена</div>
        <div className="col-span-2 text-center font-medium">
          Количество/срок
        </div>
        <div className="col-span-2 text-right font-medium">Сумма</div>
      </div>

      {items.map((item, index) => {
        const adaptedItem = {
          ...item,
          product: {
            ...item.product,
            price: parseFloat(
              String(item.product.price).replace(/[^\d.]/g, ""),
            ),
          },
          duration: item.duration ?? "30-d",
        };

        return (
          <CartItem
            key={item.product.id}
            item={adaptedItem}
            onQuantityChange={onQuantityChange}
            onDurationChange={onDurationChange}
            onRemove={onRemove}
            subtotal={calculateItemTotal(adaptedItem)} // ← было item
            isLast={index === items.length - 1}
          />
        );
      })}
    </div>
  );
};

export default CartList;
