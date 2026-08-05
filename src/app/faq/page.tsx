import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Lead times, meetup delivery, allergens, and how inquiries work at Cassie's Customs in New Baltimore, MI.",
};

const faqs = [
  {
    q: "Is this a physical bakery I can walk into?",
    a: "No. Cassie's Customs is a home-based bakery in New Baltimore, MI. There is no retail storefront. You browse online, send an inquiry, and Cassie meets you with your product at an agreed location in St. Clair County or Northern Macomb.",
  },
  {
    q: "Can I check out and pay on the website?",
    a: "No online checkout. When you inquire about a treat, Cassie takes over the sale — she confirms availability, final pricing, payment, and meetup details by email.",
  },
  {
    q: "How does meetup delivery work?",
    a: "Share a preferred meetup date and area (New Baltimore, St. Clair area, Northern Macomb communities like Chesterfield, New Haven, or Richmond, or nearby) in your inquiry. Cassie confirms a time and meeting place after reviewing your request.",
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
    a: "Use the Custom Orders form to share occasion, servings, needed-by date, flavors, and inspiration. Cassie replies with availability, a quote, payment instructions, and meetup planning.",
  },
  {
    q: "Where do you deliver?",
    a: "Meetup delivery is available from New Baltimore across St. Clair County and Northern Macomb. If you're nearby outside those areas, note that in your inquiry and Cassie will let you know if it works.",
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
