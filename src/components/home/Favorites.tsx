import { ProductCard } from "@/components/ui/ProductCard";
import { getFeaturedProducts } from "@/lib/products";
import Link from "next/link";

export function Favorites() {
  const featured = getFeaturedProducts();

  return (
    <section className="py-16 md:py-20">
      <div className="container-site">
        <div className="mb-10 flex flex-col items-center gap-3 text-center">
          <h2 className="section-title">Shop Our Favorites</h2>
          <p className="max-w-lg text-sm text-muted md:text-base">
            Made-to-order bestsellers — inquire with your preferences and Cassie
            will take over the sale.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/shop" className="btn btn-outline">
            View full menu
          </Link>
        </div>
      </div>
    </section>
  );
}
