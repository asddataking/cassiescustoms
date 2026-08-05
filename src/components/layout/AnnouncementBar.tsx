import Image from "next/image";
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
      className={`group inline-flex items-center no-underline ${className}`}
      aria-label="Cassie's Customs home"
    >
      <Image
        src="/brand/logo-transparent.png"
        alt="Cassie's Customs"
        width={180}
        height={180}
        priority
        className="h-12 w-auto transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-14"
      />
    </Link>
  );
}
