import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Cassie — a home baker based in New Baltimore, MI, creating custom cakes and treats for customer pickup serving St. Clair County and Northern Macomb.",
};

export default function AboutPage() {
  return (
    <section className="container-site py-12 md:py-16">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="relative aspect-[4/5] overflow-hidden bg-surface">
          <Image
            src="/images/products/about-baker.jpg"
            alt="Cassie in her New Baltimore kitchen with a fresh homemade bake"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>
        <div>
          <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-accent uppercase">
            About
          </p>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl">
            Baked from home, for your moments
          </h1>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted md:text-base">
            <p>
              Cassie&apos;s Customs is a home-based bakery in New Baltimore, MI,
              serving St. Clair County and Northern Macomb. There isn&apos;t a
              shop to walk into — instead, you browse the menu online, send an
              inquiry, and Cassie takes over the sale. When your bake is ready,
              you pick it up — she&apos;ll share the address only after your
              order is confirmed.
            </p>
            <p>
              Every cake, cupcake, cookie, and treat box is proudly handmade from
              scratch in small batches. Cassie is home of the stuffed cupcake,
              with over 120 cupcake flavors, plus custom cakes — storybook sheet
              cakes, two-tier themes, edible images, and signature buttercream.
            </p>
            <p>
              Whether you need a dozen cookies for the office or a custom
              celebration cake, the process is simple: inquire online, Cassie
              confirms pricing and payment, then shares pickup details.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="btn btn-primary">
              Shop the menu
            </Link>
            <Link href="/custom-orders" className="btn btn-outline">
              Custom order
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
