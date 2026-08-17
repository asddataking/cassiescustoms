import Image from "next/image";
import Link from "next/link";

export function SplitCtas() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-site grid gap-6 lg:grid-cols-2">
        <article className="grid overflow-hidden bg-surface md:grid-cols-2">
          <div className="relative min-h-[240px]">
            <Image
              src="/images/products/croissants-box.jpg"
              alt="Boxed gourmet treats ready for customer pickup"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 25vw"
            />
          </div>
          <div className="flex flex-col justify-center p-8">
            <h2 className="font-serif text-2xl md:text-3xl">Customer Pickup</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              This isn&apos;t a walk-in bakery. All orders are for customer pickup
              in New Baltimore, MI — serving St. Clair County and Northern Macomb.
              You&apos;ll get the pickup address only after Cassie confirms your
              order. Two-tier cakes need at least 18 inches of flat floor space in
              the car.
            </p>
            <Link href="/faq" className="btn btn-outline mt-6 self-start">
              Learn more
            </Link>
          </div>
        </article>

        <article className="grid overflow-hidden bg-surface md:grid-cols-2">
          <div className="relative min-h-[240px] md:order-2">
            <Image
              src="/images/products/cake-storybook.jpg"
              alt="Custom storybook birthday cake from Cassie's Customs"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 25vw"
            />
          </div>
          <div className="flex flex-col justify-center p-8 md:order-1">
            <h2 className="font-serif text-2xl md:text-3xl">Need Something Custom?</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Weddings, birthdays, showers — share your vision and Cassie will
              design a cake made just for your celebration.
            </p>
            <Link href="/custom-orders" className="btn btn-primary mt-6 self-start">
              Request a custom order
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
