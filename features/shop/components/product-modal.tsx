"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Modal } from "@/shared/ui/modal";
import { Button } from "@/shared/ui/button";
import { Product } from "@/features/shop/catalog";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  isInCart: boolean;
  onAddToCart: () => void;
  onRemoveFromCart: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  isInCart,
  onAddToCart,
  onRemoveFromCart,
}) => {
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = useCallback(() => {
    if (isClosing) return;

    setIsClosing(true);

    setTimeout(() => {
      onClose();
    }, 280);
  }, [onClose, isClosing]);

  useEffect(() => {
    if (product) {
      setIsClosing(false);
    }
  }, [product]);

  if (!product) return null;

  return (
    <Modal
      isOpen={!!product}
      onClose={handleClose}
      closing={isClosing}
      logoSrc={null}
      contentClassName="!min-h-0 !px-6 !py-6 !bg-surface !rounded-lg !text-fg"
    >
      <div className="flex items-center mb-4">
        {product.icon ? (
          <Image
            src="/api/placeholder/64/64"
            alt={product.name}
            width={64}
            height={64}
            className="mr-4"
          />
        ) : (
          <div className="w-16 h-16 bg-surface-raised rounded-full mr-4 flex items-center justify-center">
            <span className="text-primary font-bold text-2xl">
              {product.name.charAt(0)}
            </span>
          </div>
        )}

        <div>
          <h3 className="text-2xl font-bold">{product.name}</h3>
          <p className="text-primary font-bold">{product.price} ₽</p>
        </div>
      </div>

      <div className="border-t border-b border-line-subtle py-4 my-4">
        <p className="mb-4">{product.description}</p>

        {product.benefits && (
          <div className="mt-4">
            <h4 className="text-lg font-bold mb-2">Преимущества:</h4>

            <ul className="list-disc pl-5 space-y-1">
              {product.benefits.map((benefit, index) => (
                <li key={index} className="text-fg-secondary">
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="flex justify-around mt-6 items-center">
        {isInCart ? (
          <Button
            color="red"
            text="Убрать из корзины"
            className="w-2/3"
            onClick={onRemoveFromCart}
          />
        ) : (
          <Button
            color="amber"
            variant="primary"
            text="Добавить в корзину"
            className="w-2/3"
            onClick={onAddToCart}
          />
        )}
      </div>
    </Modal>
  );
};
