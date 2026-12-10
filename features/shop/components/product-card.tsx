"use client";

import React from "react";
import { Check, Info, MinusCircle, PlusCircle } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/lib/utils";
import type { Product } from "@/features/shop/catalog";
import { ProductIcon, ProductTypeBadge } from "./product-visuals";

interface ProductCardProps {
  product: Product;
  isInCart: boolean;
  onAddToCart: () => void;
  onRemoveFromCart: () => void;
  /** Если не передан, кнопка «Подробнее» не показывается (например, в пустой корзине) */
  onOpenModal?: (product: Product) => void;
}

// Та же «вставка», что и вопросы FAQ: светлее фона секции, тоньше панели.
export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenModal,
  isInCart,
  onAddToCart,
  onRemoveFromCart,
}) => (
  <li
    className={cn(
      "group relative flex flex-col rounded-lg bg-surface p-5 shadow-sm transition-all duration-300",
      "hover:shadow-md hover:ring-1 hover:ring-primary/20",
      isInCart && "ring-1 ring-primary/40",
    )}
  >
    {isInCart && (
      <span
        className="absolute right-3 top-3 rounded-full bg-primary p-1 text-primary-foreground"
        aria-label="В корзине"
      >
        <Check size={14} strokeWidth={3} />
      </span>
    )}

    <div className="mb-4 flex items-center gap-4">
      <ProductIcon name={product.name} icon={product.icon} />
      <div className="min-w-0">
        <h3 className="truncate text-lg font-bold text-fg transition-colors group-hover:text-primary">
          {product.name}
        </h3>
        <ProductTypeBadge type={product.type} />
      </div>
    </div>

    <p className="mb-5 line-clamp-3 text-sm text-fg-secondary" title={product.description}>
      {product.description}
    </p>

    <div className="mt-auto">
      <div className="mb-3 text-2xl font-bold text-primary">{product.price} ₽</div>
      <div className="flex gap-2">
        {onOpenModal && (
          <Button
            color="blue"
            className="flex flex-1 items-center justify-center gap-1 py-1 text-sm font-medium"
            onClick={() => onOpenModal(product)}
            icon={<Info size={16} />}
            text="Подробнее"
          />
        )}
        {isInCart ? (
          <Button
            color="red"
            className="flex-1 rounded-lg py-1 text-sm font-medium"
            onClick={onRemoveFromCart}
            icon={<MinusCircle size={16} />}
            text="Убрать"
          />
        ) : (
          <Button
            color="amber"
            variant="primary"
            className="flex-1 rounded-lg py-1 text-sm"
            onClick={onAddToCart}
            icon={<PlusCircle size={16} />}
            text="В корзину"
          />
        )}
      </div>
    </div>
  </li>
);

export default ProductCard;
