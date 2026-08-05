"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Logo } from "@/components/layout/AnnouncementBar";
import { searchProducts } from "@/lib/products";
import { formatCad } from "@/lib/format";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/custom-orders", label: "Custom Orders" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

const shopLinks = [
  { href: "/shop", label: "All treats" },
  { href: "/shop?category=cakes", label: "Cakes" },
  { href: "/shop?category=cupcakes", label: "Cupcakes" },
  { href: "/shop?category=cookies", label: "Cookies" },
  { href: "/shop?category=treat-boxes", label: "Treat Boxes" },
];

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M20 20l-3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const shopMenuId = useId();

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!mobileOpen && !searchOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen, searchOpen]);

  const closeOverlays = () => {
    setMobileOpen(false);
    setShopOpen(false);
    setSearchOpen(false);
    setQuery("");
  };

  const results = searchProducts(query).slice(0, 6);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="container-site flex h-[4.25rem] items-center justify-between gap-4 md:h-[5rem]">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          <Link
            href="/"
            onClick={closeOverlays}
            className={`text-xs font-medium tracking-[0.14em] uppercase no-underline transition-colors ${
              pathname === "/" ? "text-accent" : "text-foreground/85 hover:text-accent"
            }`}
          >
            Home
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setShopOpen(true)}
            onMouseLeave={() => setShopOpen(false)}
          >
            <button
              type="button"
              className={`inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                pathname.startsWith("/shop")
                  ? "text-accent"
                  : "text-foreground/85 hover:text-accent"
              }`}
              aria-expanded={shopOpen}
              aria-controls={shopMenuId}
              onClick={() => setShopOpen((open) => !open)}
            >
              Shop
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
                <path
                  d="M2 3.5 5 6.5 8 3.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  fill="none"
                />
              </svg>
            </button>
            <div
              id={shopMenuId}
              className={`absolute top-full left-0 min-w-[12rem] border border-border bg-surface pt-2 shadow-xl transition ${
                shopOpen ? "visible opacity-100" : "invisible opacity-0"
              }`}
            >
              {shopLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeOverlays}
                  className="block px-4 py-2.5 text-xs tracking-[0.08em] text-foreground/90 no-underline uppercase hover:bg-accent-muted hover:text-accent"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {navLinks.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeOverlays}
              className={`text-xs font-medium tracking-[0.14em] uppercase no-underline transition-colors ${
                pathname === link.href
                  ? "text-accent"
                  : "text-foreground/85 hover:text-accent"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center text-foreground/90 transition-colors hover:text-accent"
            aria-label="Search treats"
            onClick={() => setSearchOpen(true)}
          >
            <SearchIcon />
          </button>
          <Link
            href="/shop"
            className="btn btn-primary hidden !px-4 !py-2 !text-[0.65rem] sm:inline-flex"
          >
            Inquire
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center text-foreground lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span className="sr-only">Menu</span>
            <div className="flex w-5 flex-col gap-1.5">
              <span
                className={`h-px w-full bg-current transition ${mobileOpen ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-full bg-current transition ${mobileOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`h-px w-full bg-current transition ${mobileOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </div>
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-border bg-surface lg:hidden">
          <nav className="container-site flex flex-col py-4" aria-label="Mobile">
            <Link
              href="/"
              onClick={closeOverlays}
              className="py-3 text-sm tracking-[0.12em] uppercase no-underline"
            >
              Home
            </Link>
            <p className="pt-2 pb-1 text-[0.65rem] tracking-[0.16em] text-muted uppercase">
              Shop
            </p>
            {shopLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeOverlays}
                className="py-2 pl-3 text-sm text-foreground/90 no-underline"
              >
                {link.label}
              </Link>
            ))}
            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeOverlays}
                className="py-3 text-sm tracking-[0.12em] uppercase no-underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}

      {searchOpen ? (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
          <div className="container-site pt-24">
            <div className="border border-border bg-surface p-4 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-4">
                <h2 className="font-serif text-2xl">Search treats</h2>
                <button
                  type="button"
                  className="text-xs tracking-[0.14em] text-muted uppercase hover:text-foreground"
                  onClick={() => setSearchOpen(false)}
                >
                  Close
                </button>
              </div>
              <input
                ref={searchRef}
                className="input"
                placeholder="Cupcakes, cookies, cakes…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search products"
              />
              <ul className="mt-4 divide-y divide-border">
                {results.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/shop/${product.slug}`}
                      className="flex items-center justify-between gap-4 py-3 text-foreground no-underline hover:text-accent"
                      onClick={closeOverlays}
                    >
                      <span>{product.name}</span>
                      <span className="text-sm text-muted">
                        from {formatCad(product.priceCad)}
                      </span>
                    </Link>
                  </li>
                ))}
                {!results.length ? (
                  <li className="py-6 text-sm text-muted">
                    No treats match that search.
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
