import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/layout/AnnouncementBar";
import { SOCIAL_LINKS } from "@/lib/social";

export function FooterCta() {
  return (
    <section className="bg-accent text-background">
      <div className="container-site flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center md:py-12">
        <div className="flex items-start gap-4 md:items-center">
          <Image
            src="/brand/mark.png"
            alt=""
            width={40}
            height={40}
            className="mt-1 h-10 w-10 shrink-0 brightness-0 md:mt-0"
          />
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
            </ul>
            <p className="mt-5 mb-3 text-[0.65rem] font-semibold tracking-[0.16em] text-muted uppercase">
              Follow
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={SOCIAL_LINKS.facebook.href}
                  className="text-foreground/85 no-underline hover:text-accent"
                  target="_blank"
                  rel="noreferrer"
                >
                  Facebook / {SOCIAL_LINKS.facebook.handle}
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.instagram.href}
                  className="text-foreground/85 no-underline hover:text-accent"
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram {SOCIAL_LINKS.instagram.handle}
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
