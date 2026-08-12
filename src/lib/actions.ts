"use server";

import * as Sentry from "@sentry/nextjs";
import {
  escapeHtml,
  getOrderInbox,
  rowsToHtml,
  sendEmail,
} from "@/lib/email";
import { formatCad, formatDisplayDate } from "@/lib/format";

export type ProductInquiryInput = {
  productName: string;
  productSlug: string;
  priceCad: number;
  options: Record<string, string>;
  quantity: number;
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
  notes: string;
};

export type CustomOrderInput = {
  name: string;
  email: string;
  phone: string;
  occasion: string;
  servings: string;
  neededBy: string;
  flavorIdeas: string;
  inspiration: string;
};

export type ContactInput = {
  name: string;
  email: string;
  message: string;
};

export type ActionResult =
  | { ok: true; reference: string }
  | { ok: false; error: string };

function referenceId(prefix: string) {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}`;
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function submitProductInquiry(
  input: ProductInquiryInput,
): Promise<ActionResult> {
  return Sentry.startSpan(
    { op: "ui.action", name: "Submit Product Inquiry" },
    async (span) => {
      span.setAttribute("inquiry.product", input.productSlug);
      span.setAttribute(
        "inquiry.preferred_date",
        input.preferredDate || "flexible",
      );

      try {
        if (!input.name.trim() || !isEmail(input.email) || !input.phone.trim()) {
          return {
            ok: false,
            error: "Please fill in your name, email, and phone.",
          };
        }

        const reference = referenceId("INQ");
        const optionsText = Object.entries(input.options)
          .map(([key, value]) => `${key}: ${value}`)
          .join("\n");

        const details: Array<[string, string]> = [
          ["Reference", reference],
          ["Product", input.productName],
          ["Slug", input.productSlug],
          ["Listed price", formatCad(input.priceCad)],
          ["Quantity", String(input.quantity)],
          ["Options", optionsText || "—"],
          ["Name", input.name],
          ["Email", input.email],
          ["Phone", input.phone],
          [
            "Preferred pickup date",
            input.preferredDate
              ? formatDisplayDate(input.preferredDate)
              : "Flexible / TBD",
          ],
          ["Notes / allergies", input.notes || "—"],
        ];

        const optionsHtml = Object.entries(input.options)
          .map(
            ([key, value]) =>
              `${escapeHtml(key)}: ${escapeHtml(value)}`,
          )
          .join("<br/>");

        await sendEmail({
          to: getOrderInbox(),
          subject: `Product inquiry ${reference} — ${input.productName}`,
          replyTo: input.email,
          html: `
            <h2>New product inquiry</h2>
            <p>A customer inquired about <strong>${escapeHtml(input.productName)}</strong>. Take over the sale — confirm availability, pricing, payment, and customer pickup. Share the pickup address only after the order is confirmed.</p>
            <table>${rowsToHtml(details)}</table>
            ${optionsHtml ? `<p><strong>Options</strong><br/>${optionsHtml}</p>` : ""}
          `,
        });

        await sendEmail({
          to: input.email,
          subject: `We got your inquiry (${reference})`,
          html: `
            <h2>Thanks, ${escapeHtml(input.name)}!</h2>
            <p>Cassie received your inquiry <strong>${escapeHtml(reference)}</strong> about <strong>${escapeHtml(input.productName)}</strong>.</p>
            <p>She’ll email you shortly to confirm details, pricing, payment, and customer pickup in New Baltimore, MI. You’ll get the pickup address after your order is confirmed.</p>
            <p>— Cassie's Customs</p>
          `,
        });

        return { ok: true, reference };
      } catch (error) {
        Sentry.captureException(error);
        return {
          ok: false,
          error: "Something went wrong sending your inquiry. Please try again.",
        };
      }
    },
  );
}

export async function submitCustomOrder(
  input: CustomOrderInput,
): Promise<ActionResult> {
  return Sentry.startSpan(
    { op: "ui.action", name: "Submit Custom Order" },
    async () => {
      try {
        if (!input.name.trim() || !isEmail(input.email) || !input.phone.trim()) {
          return {
            ok: false,
            error: "Please fill in your name, email, and phone.",
          };
        }
        if (!input.occasion.trim() || !input.neededBy) {
          return {
            ok: false,
            error: "Please share the occasion and the date you need it by.",
          };
        }

        const reference = referenceId("CUS");
        const details: Array<[string, string]> = [
          ["Reference", reference],
          ["Name", input.name],
          ["Email", input.email],
          ["Phone", input.phone],
          ["Occasion", input.occasion],
          ["Servings", input.servings || "—"],
          ["Needed by", formatDisplayDate(input.neededBy)],
          ["Flavor ideas", input.flavorIdeas || "—"],
          ["Inspiration / notes", input.inspiration || "—"],
        ];

        await sendEmail({
          to: getOrderInbox(),
          subject: `Custom order inquiry ${reference} — ${input.name}`,
          replyTo: input.email,
          html: `
            <h2>Custom order inquiry</h2>
            <p>Tagged as <code>custom-request</code>. Follow up to discuss design, pricing, payment, and customer pickup. Share the pickup address only after the order is confirmed.</p>
            <table>${rowsToHtml(details)}</table>
          `,
        });

        await sendEmail({
          to: input.email,
          subject: `We got your custom order inquiry (${reference})`,
          html: `
            <h2>Thanks, ${escapeHtml(input.name)}!</h2>
            <p>Cassie received your custom order inquiry <strong>${escapeHtml(reference)}</strong> for your ${escapeHtml(input.occasion)}.</p>
            <p>She’ll follow up to confirm design details, pricing, payment, and a pickup time in New Baltimore, MI. You’ll get the pickup address after your order is confirmed.</p>
            <p>— Cassie's Customs</p>
          `,
        });

        return { ok: true, reference };
      } catch (error) {
        Sentry.captureException(error);
        return {
          ok: false,
          error:
            "Something went wrong submitting your request. Please try again.",
        };
      }
    },
  );
}

export async function submitContact(input: ContactInput): Promise<ActionResult> {
  return Sentry.startSpan(
    { op: "ui.action", name: "Submit Contact Form" },
    async () => {
      try {
        if (
          !input.name.trim() ||
          !isEmail(input.email) ||
          !input.message.trim()
        ) {
          return {
            ok: false,
            error: "Please fill in your name, email, and message.",
          };
        }

        const reference = referenceId("MSG");
        const details: Array<[string, string]> = [
          ["Reference", reference],
          ["Name", input.name],
          ["Email", input.email],
          ["Message", input.message],
        ];

        await sendEmail({
          to: getOrderInbox(),
          subject: `Contact message ${reference} — ${input.name}`,
          replyTo: input.email,
          html: `<h2>New contact message</h2><table>${rowsToHtml(details)}</table>`,
        });

        await sendEmail({
          to: input.email,
          subject: "We got your message — Cassie's Customs",
          html: `
            <h2>Thanks, ${escapeHtml(input.name)}!</h2>
            <p>Cassie received your message and will get back to you soon.</p>
            <p>— Cassie's Customs</p>
          `,
        });

        return { ok: true, reference };
      } catch (error) {
        Sentry.captureException(error);
        return {
          ok: false,
          error: "Something went wrong sending your message. Please try again.",
        };
      }
    },
  );
}
