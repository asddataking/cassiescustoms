import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopCatalog } from "@/components/shop/ShopCatalog";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse made-to-order cakes, cupcakes, cookies, and treat boxes from Cassie's Customs.",
};

export default function ShopPage() {
  return (
    <section className="container-site py-12 md:py-16">
      <div className="mb-10 max-w-2xl">
        <h1 className="font-serif text-4xl md:text-5xl">Shop</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
          Every item is baked to order. Pick a treat, send an inquiry with your
          preferences — Cassie replies to finalize the sale and arrange customer
          pickup (address shared after confirmation).
        </p>
      </div>
      <Suspense fallback={<p className="text-sm text-muted">Loading menu…</p>}>
        <ShopCatalog />
      </Suspense>
    </section>
  );
}
