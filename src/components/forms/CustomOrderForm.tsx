"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import * as Sentry from "@sentry/nextjs";
import { submitCustomOrder } from "@/lib/actions";
import { addDays, toDateInputValue } from "@/lib/format";

export function CustomOrderForm() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const minDate = useMemo(() => toDateInputValue(addDays(new Date(), 7)), []);

  return (
    <form
      className="mx-auto max-w-2xl"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        setError(null);

        startTransition(async () => {
          await Sentry.startSpan(
            { op: "ui.submit", name: "Custom Order Request" },
            async () => {
              const result = await submitCustomOrder({
                name: String(form.get("name") || ""),
                email: String(form.get("email") || ""),
                phone: String(form.get("phone") || ""),
                occasion: String(form.get("occasion") || ""),
                servings: String(form.get("servings") || ""),
                neededBy: String(form.get("neededBy") || ""),
                flavorIdeas: String(form.get("flavorIdeas") || ""),
                inspiration: String(form.get("inspiration") || ""),
              });

              if (!result.ok) {
                setError(result.error);
                return;
              }

              router.push(
                `/order-confirmation?ref=${encodeURIComponent(result.reference)}&type=custom`,
              );
            },
          );
        });
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="field sm:col-span-2">
          <label className="label" htmlFor="name">
            Full name
          </label>
          <input id="name" name="name" className="input" required />
        </div>
        <div className="field">
          <label className="label" htmlFor="email">
            Email
          </label>
          <input id="email" name="email" type="email" className="input" required />
        </div>
        <div className="field">
          <label className="label" htmlFor="phone">
            Phone
          </label>
          <input id="phone" name="phone" type="tel" className="input" required />
        </div>
        <div className="field">
          <label className="label" htmlFor="occasion">
            Occasion
          </label>
          <input
            id="occasion"
            name="occasion"
            className="input"
            placeholder="Birthday, wedding, shower…"
            required
          />
        </div>
        <div className="field">
          <label className="label" htmlFor="servings">
            Servings
          </label>
          <input
            id="servings"
            name="servings"
            className="input"
            placeholder="e.g. 8×6 two-tier, 1/2 sheet, 20–25 servings"
          />
        </div>
        <div className="field sm:col-span-2">
          <label className="label" htmlFor="neededBy">
            Needed by
          </label>
          <input
            id="neededBy"
            name="neededBy"
            type="date"
            className="input"
            required
            min={minDate}
          />
          <p className="mt-2 text-xs text-muted">
            Custom cakes usually need at least 7 days of lead time.
          </p>
        </div>
        <div className="field sm:col-span-2">
          <label className="label" htmlFor="flavorIdeas">
            Flavor ideas
          </label>
          <textarea
            id="flavorIdeas"
            name="flavorIdeas"
            className="textarea"
            placeholder="Vanilla, chocolate, yellow, marble… signature buttercream or vanilla cheesecake filling…"
          />
        </div>
        <div className="field sm:col-span-2">
          <label className="label" htmlFor="inspiration">
            Inspiration / notes
          </label>
          <textarea
            id="inspiration"
            name="inspiration"
            className="textarea"
            placeholder="Colors, theme, allergies, inspiration links…"
          />
        </div>
      </div>

      {error ? <p className="mt-2 text-sm text-danger">{error}</p> : null}

      <button type="submit" className="btn btn-primary mt-4" disabled={pending}>
        {pending ? "Sending…" : "Request a custom order"}
      </button>
    </form>
  );
}
