import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/lib/products";
import {
  ProductGallery,
  ProductInquiryPanel,
} from "@/components/shop/ProductPurchasePanel";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <section className="container-site py-12 md:py-16">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
        <ProductGallery product={product} />
        <ProductInquiryPanel product={product} />
      </div>
    </section>
  );
}
