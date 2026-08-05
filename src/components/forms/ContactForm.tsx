"use client";

import { useState, useTransition } from "react";
import * as Sentry from "@sentry/nextjs";
import { submitContact } from "@/lib/actions";

export function ContactForm() {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);

  if (done) {
    return (
      <div className="border border-border bg-surface p-8 text-center">
        <h2 className="font-serif text-2xl">Message sent</h2>
        <p className="mt-3 text-sm text-muted">
          Thanks! Cassie received your note ({done}) and will get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form
      className="mx-auto max-w-xl"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        setError(null);

        startTransition(async () => {
          await Sentry.startSpan(
            { op: "ui.submit", name: "Contact Form" },
            async () => {
              const result = await submitContact({
                name: String(form.get("name") || ""),
                email: String(form.get("email") || ""),
                message: String(form.get("message") || ""),
              });

              if (!result.ok) {
                setError(result.error);
                return;
              }

              setDone(result.reference);
            },
          );
        });
      }}
    >
      <div className="field">
        <label className="label" htmlFor="name">
          Name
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
        <label className="label" htmlFor="message">
          Message
        </label>
        <textarea id="message" name="message" className="textarea" required />
      </div>
      {error ? <p className="mb-3 text-sm text-danger">{error}</p> : null}
      <button type="submit" className="btn btn-primary" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
