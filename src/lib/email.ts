import * as Sentry from "@sentry/nextjs";
import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const orderInbox =
  process.env.ORDER_INBOX_EMAIL || "orders@cassiescustoms.example";
const fromEmail =
  process.env.RESEND_FROM_EMAIL ||
  "Cassie's Customs <onboarding@resend.dev>";

type SendEmailArgs = {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
};

export async function sendEmail({ to, subject, html, replyTo }: SendEmailArgs) {
  const payload = { to, subject, html, replyTo, from: fromEmail };

  if (!resendApiKey) {
    console.info("[email:dev-fallback]", JSON.stringify(payload, null, 2));
    return { id: "dev-fallback", skipped: true as const };
  }

  return Sentry.startSpan(
    {
      op: "http.client",
      name: "POST resend.emails.send",
    },
    async (span) => {
      span.setAttribute("email.subject", subject);
      span.setAttribute("email.to", Array.isArray(to) ? to.join(",") : to);

      try {
        const resend = new Resend(resendApiKey);
        const result = await resend.emails.send({
          from: fromEmail,
          to,
          subject,
          html,
          replyTo,
        });

        if (result.error) {
          throw new Error(result.error.message);
        }

        return { id: result.data?.id ?? "unknown", skipped: false as const };
      } catch (error) {
        Sentry.captureException(error);
        throw error;
      }
    },
  );
}

export function getOrderInbox() {
  return orderInbox;
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function rowsToHtml(rows: Array<[string, string]>): string {
  return rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#666;vertical-align:top;"><strong>${escapeHtml(label)}</strong></td><td style="padding:6px 0;">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
}
