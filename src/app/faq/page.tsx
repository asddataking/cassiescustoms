import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Lead times, customer pickup, allergens, and how inquiries work at Cassie's Customs in New Baltimore, MI.",
};

const faqs = [
  {
    q: "Is this a physical bakery I can walk into?",
    a: "No. Cassie's Customs is a home-based bakery in New Baltimore, MI. There is no retail storefront or public walk-in address. You browse online, send an inquiry, and pick up after Cassie confirms your order.",
  },
  {
    q: "Can I check out and pay on the website?",
    a: "No online checkout. When you inquire about a treat, Cassie takes over the sale — she confirms availability, final pricing, payment, and pickup details by email.",
  },
  {
    q: "How does customer pickup work?",
    a: "Share a preferred pickup date in your inquiry. Once Cassie confirms your order, she'll email you the pickup address and arrange a time. The address is not listed publicly and is only shared after confirmation. Two-tier and larger cakes need at least 18 inches of flat floor space in the car — never on a seat or in someone's lap.",
  },
  {
    q: "What are typical lead times?",
    a: "Cookies and brownie bites often need about 2–3 days. Cupcakes and treat boxes usually need about 3 days. Layer and celebration cakes typically need 5–7 days. Custom designs may need more — Cassie will confirm when she replies.",
  },
  {
    q: "Can you accommodate allergies?",
    a: "Please list all allergies and dietary needs in your inquiry notes. Cassie will confirm what she can safely accommodate. Because everything is baked in a home kitchen, cross-contact is possible.",
  },
  {
    q: "How do custom orders work?",
    a: "Use the Custom Orders form to share occasion, servings, needed-by date, flavors, and inspiration. Cassie replies with availability, a quote, payment instructions, and pickup planning — including the address after your order is confirmed.",
  },
  {
    q: "Where is pickup?",
    a: "Customer pickup is in New Baltimore, MI, serving customers from St. Clair County and Northern Macomb. You'll receive the exact pickup address by email after Cassie confirms your order.",
  },
  {
    q: "How should I transport a two-tier cake?",
    a: "Two-tier and larger cakes are heavy, and the boxes are even bigger. Plan on at least 18 inches of flat floor space in your car. Cakes should always ride on the floor — never on a seat or in a lap, and don't set anything on the seat in front of the cake.",
  },
  {
    q: "How many cupcake flavors do you offer?",
    a: "Cassie offers over 120 cupcake flavors and is home of the stuffed cupcake. Use the flavor notes on your inquiry if you don't see what you want on the menu — she'll confirm what's available for your pickup date.",
  },
];

export default function FaqPage() {
  return (
    <section className="container-site py-12 md:py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-serif text-4xl md:text-5xl">FAQ</h1>
        <p className="mt-4 text-sm text-muted md:text-base">
          Quick answers about ordering from a home baker in New Baltimore —
          inquire online, Cassie handles the rest.
        </p>

        <div className="mt-10 divide-y divide-border border-y border-border">
          {faqs.map((faq) => (
            <details key={faq.q} className="group relative py-5">
              <summary className="cursor-pointer list-none pr-8 font-medium tracking-wide">
                {faq.q}
                <span className="absolute top-5 right-0 text-accent transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{faq.a}</p>
            </details>
          ))}
        </div>

        <p className="mt-10 text-sm text-muted">
          Still have a question?{" "}
          <Link href="/contact" className="text-accent hover:underline">
            Get in touch
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
