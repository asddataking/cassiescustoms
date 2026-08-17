const testimonials = [
  {
    quote:
      "The celebration cake was stunning and tasted even better. Pickup was easy and stress-free.",
    name: "Amanda R.",
  },
  {
    quote:
      "Ordered cupcakes for the office — everyone asked where they came from. Will order again!",
    name: "Jordan P.",
  },
  {
    quote:
      "That cake was for my granddaughter and it tasted as great as it looked. Thank you Cassie's Customs you did amazing job.",
    name: "Lisa V.",
  },
];

export function Testimonials() {
  return (
    <section className="border-y border-border bg-surface/40 py-16 md:py-20">
      <div className="container-site">
        <h2 className="section-title mb-12">What Our Customers Are Saying</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((item) => (
            <figure key={item.name} className="text-center">
              <div className="mb-4 flex justify-center gap-1 text-accent" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, index) => (
                  <svg key={index} width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                    <path
                      d="m8 1.5 1.8 3.6 4 .6-2.9 2.8.7 4L8 10.8 4.4 12.5l.7-4L2.2 5.7l4-.6L8 1.5Z"
                      fill="currentColor"
                    />
                  </svg>
                ))}
              </div>
              <blockquote className="text-sm leading-relaxed text-muted italic md:text-base">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-4 text-xs font-semibold tracking-[0.14em] uppercase">
                {item.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
