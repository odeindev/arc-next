"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ShoppingCart, Store } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { ContentSection } from "@/shared/ui/content-section";
import { SectionHeader } from "@/shared/ui/section-header";
import { SectionTitle } from "@/shared/ui/section-title";
import { Pill } from "@/shared/ui/pill";
import { NoResults } from "@/shared/ui/no-results";
import { Product, products } from "./catalog";
import { categories } from "./categories";
import { ProductCard } from "./components/product-card";
import { ProductModal } from "./components/product-modal";
import useCartStore from "./use-cart-store";

interface ShopPageProps {
  className?: string;
}

// Колонки подстраиваются под ширину: 1–3 товара не растягиваются на весь ряд,
// а 20 товаров просто переносятся на новые строки.
const GRID = "grid grid-cols-[repeat(auto-fill,minmax(15.5rem,1fr))] gap-5";

export const ShopPage: React.FC<ShopPageProps> = ({ className }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [filter, setFilter] = useState<Product["type"] | "all">("all");
  const { items, addItem, removeItem, isInCart, _hasHydrated } = useCartStore();

  // Категории, в которых есть товары (пустые не показываем)
  const groups = useMemo(
    () =>
      categories
        .map((category) => ({ ...category, products: products.filter((p) => p.type === category.type) }))
        .filter((group) => group.products.length > 0),
    [],
  );
  const visibleGroups = filter === "all" ? groups : groups.filter((g) => g.type === filter);
  const cartItemsCount = items.reduce((count, item) => count + item.quantity, 0);

  const closeModal = () => setSelectedProduct(null);

  return (
    <div className={cn("relative min-h-screen flex flex-col", className)}>
      {_hasHydrated && (
        <Link
          href="/cart"
          aria-label="Корзина"
          className="fixed right-4 top-24 z-50 flex items-center gap-2 rounded-full border border-line bg-surface-raised/90 px-4 py-2.5 shadow-lg backdrop-blur-sm transition-colors hover:border-primary/50"
        >
          <ShoppingCart className="text-primary" size={20} />
          <span className="hidden text-sm font-medium text-fg-soft sm:inline">Корзина</span>
          {cartItemsCount > 0 && (
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-bold text-primary-foreground">
              {cartItemsCount}
            </span>
          )}
        </Link>
      )}

      <ContentSection
        title="Магазин сервера"
        iconSrc="/icons/shop-icon.webm"
        iconAlt="Shop Icon"
        className="flex-grow"
      >
        <SectionHeader
          title="Каталог"
          icon={Store}
          extraContent={
            groups.length > 1 && (
              <div className="flex flex-wrap gap-2">
                <Pill active={filter === "all"} count={products.length} onClick={() => setFilter("all")}>
                  Все товары
                </Pill>
                {groups.map((group) => (
                  <Pill
                    key={group.type}
                    active={filter === group.type}
                    count={group.products.length}
                    onClick={() => setFilter(group.type)}
                  >
                    {group.title}
                  </Pill>
                ))}
              </div>
            )
          }
        />

        <div className="overflow-hidden rounded-xl bg-surface-raised shadow-xl backdrop-blur-sm">
          {visibleGroups.length > 0 ? (
            <div className="divide-y divide-line-subtle/50">
              {visibleGroups.map((group) => (
                <section key={group.type} className="p-6">
                  <SectionTitle title={group.title} description={group.description} />
                  <ul className={GRID}>
                    {group.products.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onOpenModal={setSelectedProduct}
                        isInCart={isInCart(product.id)}
                        onAddToCart={() => addItem(product)}
                        onRemoveFromCart={() => removeItem(product.id)}
                      />
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          ) : (
            <NoResults title="Товаров пока нет" hint="Загляните сюда позже" />
          )}
        </div>
      </ContentSection>

      <ProductModal
        product={selectedProduct}
        onClose={closeModal}
        isInCart={selectedProduct ? isInCart(selectedProduct.id) : false}
        onAddToCart={() => {
          if (selectedProduct) addItem(selectedProduct);
          closeModal();
        }}
        onRemoveFromCart={() => {
          if (selectedProduct) removeItem(selectedProduct.id);
          closeModal();
        }}
      />
    </div>
  );
};

export default ShopPage;
