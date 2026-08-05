import Link from "next/link";
import { Logo } from "@/components/layout/AnnouncementBar";

export function FooterCta() {
  return (
    <section className="bg-accent text-background">
      <div className="container-site flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center md:py-12">
        <div className="flex items-start gap-4 md:items-center">
          <svg
            width="40"
            height="40"
            viewBox="0 0 34 34"
            fill="none"
            aria-hidden
            className="mt-1 shrink-0 md:mt-0"
          >
            <path
              d="M17 6c1.2 2.8 1.5 4.6.8 5.4-.6.7-1.8.4-2.4-.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M10 16.5h14c.4 0 .7.4.6.8l-1.6 8.2a2 2 0 0 1-2 1.6H13a2 2 0 0 1-2-1.6l-1.6-8.2a.6.6 0 0 1 .6-.8Z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
          <div>
            <p className="font-serif text-2xl leading-snug md:text-3xl">
              Ready to order? Send Cassie an inquiry.
            </p>
          </div>
        </div>
        <Link href="/shop" className="btn btn-dark shrink-0">
          Browse & inquire
        </Link>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <>
      <FooterCta />
      <footer className="border-t border-border bg-surface">
        <div className="container-site grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Custom cakes, cupcakes, cookies, and treat boxes made from home in
              New Baltimore, MI — serving St. Clair County and Northern Macomb.
              Browse the menu, send an inquiry — Cassie takes over the sale and
              meets you with your bake.
            </p>
          </div>
          <div>
            <p className="mb-3 text-[0.65rem] font-semibold tracking-[0.16em] text-muted uppercase">
              Explore
            </p>
            <ul className="space-y-2 text-sm">
              {[
                ["Shop", "/shop"],
                ["Custom Orders", "/custom-orders"],
                ["About", "/about"],
                ["FAQ", "/faq"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-foreground/85 no-underline hover:text-accent"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-[0.65rem] font-semibold tracking-[0.16em] text-muted uppercase">
              Good to know
            </p>
            <ul className="space-y-2 text-sm text-muted">
              <li>Based in New Baltimore, MI — not a walk-in shop</li>
              <li>Meetup delivery across St. Clair &amp; Northern Macomb</li>
              <li>No online checkout — inquire and Cassie follows up</li>
              <li>
                <a
                  href="https://instagram.com/cassies.customs"
                  className="text-foreground/85 no-underline hover:text-accent"
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram @cassies.customs
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border">
          <div className="container-site flex flex-col gap-2 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} Cassie&apos;s Customs. All rights
              reserved.
            </p>
            <p>Made from home with love in New Baltimore, MI.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
