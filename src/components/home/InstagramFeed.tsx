import Image from "next/image";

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
          <h2 className="section-title">Follow Along @cassies.customs</h2>
          <p className="mt-3 text-sm text-muted">
            A peek at recent bakes —{" "}
            <a
              href="https://instagram.com/cassies.customs"
              target="_blank"
              rel="noreferrer"
              className="text-accent hover:underline"
            >
              join on Instagram
            </a>
            .
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-7 md:gap-3">
          {shots.map((src, index) => (
            <a
              key={src}
              href="https://instagram.com/cassies.customs"
              target="_blank"
              rel="noreferrer"
              className="relative aspect-square overflow-hidden bg-surface"
              aria-label={`Instagram bake photo ${index + 1}`}
            >
              <Image src={src} alt="" fill className="object-cover transition duration-300 hover:scale-105" sizes="14vw" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
