import Image from "next/image";
import { SOCIAL_LINKS } from "@/lib/social";

const shots = [
  "/images/cupcakes.svg",
  "/images/cookies.svg",
  "/images/celebration-cake.svg",
  "/images/treat-box.svg",
  "/images/vanilla-cake.svg",
  "/images/brownies.svg",
  "/images/sugar-cookies.svg",
];

export function InstagramFeed() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-site">
        <div className="mb-8 text-center">
          <h2 className="section-title">Follow Along</h2>
          <p className="mt-3 text-sm text-muted">
            A peek at recent bakes — follow on{" "}
            <a
              href={SOCIAL_LINKS.facebook.href}
              target="_blank"
              rel="noreferrer"
              className="text-accent hover:underline"
            >
              Facebook
            </a>{" "}
            or{" "}
            <a
              href={SOCIAL_LINKS.instagram.href}
              target="_blank"
              rel="noreferrer"
              className="text-accent hover:underline"
            >
              Instagram {SOCIAL_LINKS.instagram.handle}
            </a>
            .
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-7 md:gap-3">
          {shots.map((src, index) => (
            <a
              key={src}
              href={SOCIAL_LINKS.facebook.href}
              target="_blank"
              rel="noreferrer"
              className="relative aspect-square overflow-hidden bg-surface"
              aria-label={`Bake photo ${index + 1} — visit Cassie's Customs on Facebook`}
            >
              <Image
                src={src}
                alt=""
                fill
                className="object-cover transition duration-300 hover:scale-105"
                sizes="14vw"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
