import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="border-b border-border">
      <div className="container-site grid items-center gap-10 py-12 md:grid-cols-2 md:gap-12 md:py-16 lg:py-20">
        <div className="animate-fade-up">
          <h1 className="font-serif text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.05] tracking-tight">
            Custom bakes,{" "}
            <span className="text-accent italic">made for you.</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted md:text-lg">
            Cakes, cupcakes, cookies and more — made from home with quality
            ingredients and lots of care. Browse the menu, send an inquiry, and
            Cassie takes it from there with customer pickup in New Baltimore, MI
            (St. Clair County &amp; Northern Macomb). Pickup address is shared
            after your order is confirmed.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="btn btn-primary">
              Browse treats
            </Link>
            <Link href="/custom-orders" className="btn btn-outline">
              Custom order
            </Link>
          </div>
        </div>
        <div className="animate-fade-in relative aspect-[4/5] overflow-hidden bg-surface md:aspect-[5/6]">
          <Image
            src="/images/products/cupcakes-market.jpg"
            alt="Assorted Cassie's Customs cupcakes packaged and ready for pickup"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
