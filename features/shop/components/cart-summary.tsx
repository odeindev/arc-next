// components/cart/CartSummary.tsx

import React from "react";
import Link from "next/link";
import { Trash2, PackageCheck, Undo } from "lucide-react";
import { Button } from "@/shared/ui/button";

interface CartSummaryProps {
  total: number;
  onClearCart: () => void;
}

const CartSummary: React.FC<CartSummaryProps> = ({ total, onClearCart }) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-surface-raised backdrop-blur-sm rounded-xl p-6 shadow-xl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center mb-6 md:mb-0">
        <Link href="/shop">
          <button className="flex items-center text-fg-secondary hover:text-danger hover:bg-surface-raised/50 px-4 py-2 rounded-lg transition-colors">
            <Undo size={20} className="mr-2" />
            Вернуться назад
          </button>
        </Link>
        <button
          onClick={onClearCart}
          className="flex items-center text-fg-secondary hover:text-danger hover:bg-surface-raised/50 px-4 py-2 rounded-lg transition-colors"
        >
          <Trash2 size={20} className="mr-2" />
          Очистить корзину
        </button>
      </div>
      <div className="w-full md:w-auto">
        <div className="flex justify-between md:justify-end items-center mb-4">
          <div className="text-fg-secondary mr-4 font-medium">Итого:</div>
          <div className="text-2xl font-bold bg-gradient-to-r from-primary to-primary-deep bg-clip-text text-transparent">
            {total} ₽
          </div>
        </div>
        <Button
          color="amber"
          variant="primary"
          text="Оформить заказ"
          icon={<PackageCheck className="" />}
          className="w-full md:w-64 group relative overflow-hidden shadow-lg shadow-primary/10"
        />
      </div>
    </div>
  );
};

export default CartSummary;
