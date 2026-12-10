// entities/cart/ui/CartItem.tsx

import React from "react";
import { Trash2 } from "lucide-react";
import { QuantityInput } from "@/features/shop/components/quantity-input";
import { CartItemModel, Duration } from "../types";
import { MAX_QUANTITY } from "../duration";
import { DurationSelect } from "./duration-select";
import { ProductIcon, ProductTypeBadge } from "./product-visuals";

interface CartItemProps {
  item: CartItemModel;
  subtotal: number;
  isLast?: boolean;
  onQuantityChange: (id: number, quantity: number) => void;
  onDurationChange: (id: number, duration: Duration) => void;
  onRemove: (id: number) => void;
}

export const CartItem: React.FC<CartItemProps> = ({
  item,
  subtotal,
  isLast = false,
  onQuantityChange,
  onDurationChange,
  onRemove,
}) => {
  const { product, quantity, duration } = item;

  return (
    <div
      className={`grid grid-cols-1 items-center gap-4 p-6 transition-colors hover:bg-surface/40 md:grid-cols-12 ${
        !isLast ? "border-b border-line-subtle/50" : ""
      }`}
    >
      {/* Продукт */}
      <div className="col-span-1 flex items-center gap-4 md:col-span-6">
        <ProductIcon name={product.name} icon={product.icon} />
        <div>
          <h3 className="text-lg font-bold text-fg">{product.name}</h3>
          <ProductTypeBadge type={product.type} />
        </div>
      </div>

      {/* Цена за единицу */}
      <div className="col-span-1 text-left md:col-span-2 md:text-center">
        <div className="mb-1 text-sm text-fg-muted md:hidden">Цена:</div>
        <div className="font-bold text-primary">{product.price} ₽</div>
      </div>

      {/* Срок / Количество */}
      <div className="col-span-1 text-left md:col-span-2 md:text-center">
        {product.type === "subscription" ? (
          <>
            <div className="mb-1 text-sm text-fg-muted md:hidden">Срок:</div>
            <DurationSelect
              value={duration}
              onChange={(newDuration) =>
                onDurationChange(product.id, newDuration)
              }
            />
          </>
        ) : (
          <>
            <div className="mb-1 text-sm text-fg-muted md:hidden">
              Количество:
            </div>
            <QuantityInput
              value={quantity}
              max={MAX_QUANTITY}
              onChange={(newQty: number) =>
                onQuantityChange(product.id, newQty)
              }
            />
          </>
        )}
      </div>

      {/* Итого + удаление */}
      <div className="col-span-1 flex items-center justify-between md:col-span-2 md:justify-end">
        <div>
          <div className="mb-1 text-sm text-fg-muted md:hidden">Сумма:</div>
          <div className="font-bold text-fg">{subtotal} ₽</div>
        </div>
        <button
          type="button"
          onClick={() => onRemove(product.id)}
          aria-label="Удалить товар"
          className="ml-4 rounded-full p-2 text-fg-muted transition-colors hover:bg-surface-raised hover:text-danger"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </div>
  );
};
