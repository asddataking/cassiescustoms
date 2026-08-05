"use client";

import Image from "next/image";
import Link from "next/link";
import { formatCad } from "@/lib/format";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col bg-surface">
      <Link
        href={`/shop/${product.slug}`}
        className="flex h-full flex-col no-underline"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-surface-elevated">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
        </div>
        <div className="flex flex-1 flex-col px-4 pt-4 pb-4">
          <h3 className="font-serif text-xl text-foreground">{product.name}</h3>
          <p className="mt-1 text-sm text-muted">from {formatCad(product.priceCad)}</p>
          <span className="btn btn-primary btn-full mt-4">Inquire</span>
        </div>
      </Link>
    </article>
  );
}
