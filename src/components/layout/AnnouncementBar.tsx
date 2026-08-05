import Link from "next/link";

export function AnnouncementBar() {
  return (
    <div className="bg-accent text-background">
      <div className="container-site flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2 text-center text-[0.65rem] font-semibold tracking-[0.14em] uppercase sm:text-xs">
        <span>Made from home, made with love ♡</span>
        <span className="hidden sm:inline" aria-hidden>
          |
        </span>
        <span>Based in New Baltimore, MI · Serving St. Clair &amp; Northern Macomb</span>
      </div>
    </div>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 text-foreground no-underline ${className}`}
      aria-label="Cassie's Customs home"
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 34 34"
        fill="none"
        aria-hidden
        className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5"
      >
        <path
          d="M17 6c1.2 2.8 1.5 4.6.8 5.4-.6.7-1.8.4-2.4-.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M12.5 13.5c1.2-1.5 3-2.4 4.5-2.4s3.3.9 4.5 2.4"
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
        <path
          d="M12 16.5c1.5 1.2 3.2 1.8 5 1.8s3.5-.6 5-1.8"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
      <span className="font-serif text-lg tracking-tight sm:text-xl">
        Cassie&apos;s Customs
      </span>
    </Link>
  );
}
