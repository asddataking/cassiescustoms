const usps = [
  {
    title: "Made From Home",
    body: "Home cottage bakery — stuffed cupcakes, 120+ flavors, and custom cakes made from scratch.",
    icon: (
      <path
        d="M4 12.5 12 5l8 7.5M6.5 11v8h11v-8"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Inquire Online",
    body: "Browse the menu, send an inquiry — Cassie takes over every sale.",
    icon: (
      <>
        <rect
          x="5"
          y="4"
          width="14"
          height="16"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M9 9h6M9 13h6M9 17h4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    title: "Customer Pickup",
    body: "Pick up in New Baltimore after Cassie confirms your order and shares the address.",
    icon: (
      <>
        <circle
          cx="12"
          cy="10"
          r="3"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M12 3c4 0 7 3.1 7 7.2 0 4.2-4.3 8.9-7 10.8-2.7-1.9-7-6.6-7-10.8C5 6.1 8 3 12 3Z"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
      </>
    ),
  },
];

export function UspRow() {
  return (
    <section className="border-b border-border bg-surface/60">
      <div className="container-site grid gap-8 py-10 md:grid-cols-3 md:gap-6 md:py-12">
        {usps.map((usp) => (
          <div key={usp.title} className="flex gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-accent/40 text-accent">
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
                {usp.icon}
              </svg>
            </div>
            <div>
              <h2 className="text-sm font-semibold tracking-[0.08em] uppercase">
                {usp.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{usp.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
