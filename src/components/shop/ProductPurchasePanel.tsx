"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import * as Sentry from "@sentry/nextjs";
import { submitProductInquiry } from "@/lib/actions";
import { addDays, formatCad, toDateInputValue } from "@/lib/format";
import { getDefaultOptions, type Product } from "@/lib/products";

export function ProductInquiryPanel({ product }: { product: Product }) {
  const router = useRouter();
  const defaults = useMemo(() => getDefaultOptions(product), [product]);
  const [options, setOptions] = useState(defaults);
  const [quantity, setQuantity] = useState(1);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const minDate = useMemo(
    () => toDateInputValue(addDays(new Date(), product.leadTimeDays)),
    [product.leadTimeDays],
  );

  return (
    <div>
      <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-accent uppercase">
        {product.category.replace("-", " ")}
      </p>
      <h1 className="mt-2 font-serif text-4xl md:text-5xl">{product.name}</h1>
      <p className="mt-3 text-xl text-muted">from {formatCad(product.priceCad)}</p>
      <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted md:text-base">
        {product.description}
      </p>

      <dl className="mt-6 grid gap-3 text-sm text-muted sm:grid-cols-2">
        <div>
          <dt className="text-[0.65rem] tracking-[0.14em] uppercase">Lead time</dt>
          <dd className="mt-1 text-foreground">About {product.leadTimeDays} days</dd>
        </div>
        {product.serves ? (
          <div>
            <dt className="text-[0.65rem] tracking-[0.14em] uppercase">Serves</dt>
            <dd className="mt-1 text-foreground">{product.serves}</dd>
          </div>
        ) : null}
      </dl>

      <div className="mt-8 border border-border bg-surface p-5 md:p-6">
        <h2 className="font-serif text-2xl">Send an inquiry</h2>
        <p className="mt-2 text-sm text-muted">
          No online checkout — tell Cassie what you&apos;d like and she&apos;ll take
          over the sale (pricing, payment, and pickup). The pickup address is
          shared after your order is confirmed.
        </p>

        <form
          className="mt-6"
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            setError(null);

            startTransition(async () => {
              await Sentry.startSpan(
                { op: "ui.submit", name: "Product Inquiry" },
                async (span) => {
                  span.setAttribute("product.slug", product.slug);
                  const result = await submitProductInquiry({
                    productName: product.name,
                    productSlug: product.slug,
                    priceCad: product.priceCad,
                    options,
                    quantity,
                    name: String(form.get("name") || ""),
                    email: String(form.get("email") || ""),
                    phone: String(form.get("phone") || ""),
                    preferredDate: String(form.get("preferredDate") || ""),
                    notes: String(form.get("notes") || ""),
                  });

                  if (!result.ok) {
                    setError(result.error);
                    return;
                  }

                  router.push(
                    `/order-confirmation?ref=${encodeURIComponent(result.reference)}&type=inquiry`,
                  );
                },
              );
            });
          }}
        >
          <div className="space-y-4">
            {product.options.map((option) => (
              <div key={option.id} className="field">
                <label className="label" htmlFor={option.id}>
                  {option.label}
                </label>
                <select
                  id={option.id}
                  className="select"
                  value={options[option.id]}
                  onChange={(event) =>
                    setOptions((current) => ({
                      ...current,
                      [option.id]: event.target.value,
                    }))
                  }
                >
                  {option.values.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>
            ))}

            <div className="field">
              <label className="label" htmlFor="quantity">
                Quantity
              </label>
              <input
                id="quantity"
                className="input max-w-[8rem]"
                type="number"
                min={1}
                max={20}
                value={quantity}
                onChange={(event) =>
                  setQuantity(Math.max(1, Number(event.target.value) || 1))
                }
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="field sm:col-span-2">
                <label className="label" htmlFor="name">
                  Full name
                </label>
                <input id="name" name="name" className="input" required autoComplete="name" />
              </div>
              <div className="field">
                <label className="label" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="input"
                  required
                  autoComplete="email"
                />
              </div>
              <div className="field">
                <label className="label" htmlFor="phone">
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="input"
                  required
                  autoComplete="tel"
                />
              </div>
              <div className="field sm:col-span-2">
                <label className="label" htmlFor="preferredDate">
                  Preferred pickup date
                </label>
                <input
                  id="preferredDate"
                  name="preferredDate"
                  type="date"
                  className="input"
                  min={minDate}
                />
                <p className="mt-2 text-xs text-muted">
                  Suggested earliest: {minDate} (about {product.leadTimeDays}{" "}
                  days lead time). Pickup address is emailed after Cassie
                  confirms your order.
                </p>
              </div>
              <div className="field sm:col-span-2">
                <label className="label" htmlFor="notes">
                  Notes / allergies
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  className="textarea"
                  placeholder="Flavor tweaks, colors, inscription, allergies…"
                />
              </div>
            </div>
          </div>

          {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}

          <button type="submit" className="btn btn-primary mt-4" disabled={pending}>
            {pending ? "Sending inquiry…" : "Send inquiry to Cassie"}
          </button>
        </form>

        {product.slug === "custom-celebration-cake" ? (
          <p className="mt-6 text-sm text-muted">
            Need something more elaborate?{" "}
            <Link href="/custom-orders" className="text-accent hover:underline">
              Request a custom order
            </Link>
            .
          </p>
        ) : null}
      </div>
    </div>
  );
}

export function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const current = product.images[active] ?? product.images[0];

  return (
    <div className="lg:sticky lg:top-28">
      <div className="relative aspect-[4/5] overflow-hidden bg-surface-elevated">
        <Image
          src={current}
          alt={product.name}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      {product.images.length > 1 ? (
        <div className="mt-3 grid grid-cols-4 gap-2">
          {product.images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`View photo ${index + 1} of ${product.name}`}
              aria-current={index === active}
              className={`relative aspect-square overflow-hidden border ${
                index === active ? "border-accent" : "border-transparent"
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                className="object-cover"
                sizes="120px"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
