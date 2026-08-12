import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Inquiry received",
};

type Props = {
  searchParams: Promise<{ ref?: string; type?: string }>;
};

export default async function OrderConfirmationPage({ searchParams }: Props) {
  const params = await searchParams;
  const reference = params.ref || "your inquiry";
  const type = params.type || "inquiry";

  const copy =
    type === "custom"
      ? "Cassie got your custom order inquiry and will email you to talk through design, pricing, payment, and pickup. The pickup address is shared once your order is confirmed."
      : "Cassie got your inquiry and will email you shortly to take over the sale — confirming details, payment, and customer pickup in New Baltimore, MI. You'll get the pickup address after your order is confirmed.";

  return (
    <section className="container-site py-16 md:py-24">
      <div className="mx-auto max-w-xl border border-border bg-surface p-8 text-center md:p-12">
        <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-accent uppercase">
          Inquiry received
        </p>
        <h1 className="mt-3 font-serif text-4xl">Thank you!</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
          {copy}
        </p>
        <p className="mt-6 text-sm">
          Reference: <strong>{reference}</strong>
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn btn-primary">
            Browse more treats
          </Link>
          <Link href="/" className="btn btn-outline">
            Back home
          </Link>
        </div>
      </div>
    </section>
  );
}
