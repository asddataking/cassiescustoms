"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { CATEGORIES, getProductsByCategory, type ProductCategory } from "@/lib/products";
import { ProductCard } from "@/components/ui/ProductCard";

export function ShopCatalog() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") || "all";
  const category = (
    CATEGORIES.some((item) => item.id === categoryParam) ? categoryParam : "all"
  ) as ProductCategory | "all";

  const products = useMemo(() => getProductsByCategory(category), [category]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((item) => {
          const href = item.id === "all" ? "/shop" : `/shop?category=${item.id}`;
          const active = category === item.id;
          return (
            <Link
              key={item.id}
              href={href}
              className={`px-4 py-2 text-xs tracking-[0.14em] uppercase no-underline transition-colors ${
                active
                  ? "bg-accent text-background"
                  : "border border-border text-foreground/85 hover:border-accent hover:text-accent"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
