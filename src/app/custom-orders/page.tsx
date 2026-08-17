import type { Metadata } from "next";
import { CustomOrderForm } from "@/components/forms/CustomOrderForm";

export const metadata: Metadata = {
  title: "Custom Orders",
  description:
    "Request a custom cake or dessert for weddings, birthdays, and celebrations in New Baltimore, MI and surrounding St. Clair / Northern Macomb.",
};

export default function CustomOrdersPage() {
  return (
    <section className="container-site py-12 md:py-16">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <h1 className="font-serif text-4xl md:text-5xl">Custom Orders</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
          Dreaming of a one-of-a-kind cake? Recent custom work includes 1/2 sheet
          storybook cakes, 8&quot; × 6&quot; two-tiers, edible wafer paper and
          images, signature buttercream, and vanilla cheesecake filling. Share the
          occasion, servings, flavors, and inspiration — Cassie follows up with a
          quote. You&apos;ll get the pickup address after your order is confirmed.
        </p>
      </div>
      <CustomOrderForm />
    </section>
  );
}
