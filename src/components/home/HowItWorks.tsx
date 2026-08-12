const steps = [
  {
    title: "Browse Treats",
    body: "Explore cakes, cupcakes, cookies, and boxes on the menu.",
    icon: "1",
  },
  {
    title: "Send an Inquiry",
    body: "Pick options and tell Cassie what you need and when.",
    icon: "2",
  },
  {
    title: "Cassie Confirms",
    body: "She finalizes details, pricing, and payment — then shares the pickup address.",
    icon: "3",
  },
  {
    title: "Customer Pickup",
    body: "Pick up your bake at the address Cassie sends once your order is confirmed.",
    icon: "4",
  },
];

export function HowItWorks() {
  return (
    <section className="border-y border-border bg-surface/40 py-16 md:py-20">
      <div className="container-site">
        <div className="mb-12 text-center">
          <h2 className="section-title">Easy Online Ordering</h2>
          <p className="mt-3 text-sm text-muted md:text-base">
            Browse like a shop — Cassie personally takes over every sale.
          </p>
        </div>
        <ol className="grid gap-8 md:grid-cols-4 md:gap-4">
          {steps.map((step, index) => (
            <li key={step.title} className="relative text-center md:px-2">
              {index < steps.length - 1 ? (
                <span
                  className="pointer-events-none absolute top-5 right-[-12%] hidden h-px w-[24%] bg-border md:block"
                  aria-hidden
                />
              ) : null}
              <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center border border-accent text-sm font-semibold text-accent">
                {step.icon}
              </div>
              <h3 className="text-sm font-semibold tracking-[0.08em] uppercase">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
