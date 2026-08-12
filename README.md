# Cassie's Customs

Home-based custom bakery storefront based in New Baltimore, MI, serving St. Clair County and Northern Macomb. Customers browse made-to-order treats and send an inquiry — Cassie takes over the sale (pricing, payment, customer pickup). Pickup address is shared after the order is confirmed. There is no cart, checkout, or online payment.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Resend for product inquiries, custom requests, and contact emails
- Sentry for errors and light tracing

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Resend API key (optional locally — inquiries still succeed and log to the console) |
| `ORDER_INBOX_EMAIL` | Cassie's inbox for new inquiries |
| `RESEND_FROM_EMAIL` | From address verified in Resend |
| `NEXT_PUBLIC_SITE_URL` | Public site URL |
| `NEXT_PUBLIC_SENTRY_DSN` | Sentry DSN (optional) |

## How ordering works

1. Customer browses `/shop` and product pages
2. They submit an inquiry (options + contact + preferred pickup date)
3. Cassie gets an email and replies to close the sale
4. After confirmation, she shares the pickup address and arranges pickup in New Baltimore

Custom cakes use `/custom-orders`. General questions use `/contact`.

## Editing the menu

Products live in [`src/lib/products.ts`](src/lib/products.ts). Update prices, options, lead times, and featured flags there. Swap placeholder SVGs in [`public/images/`](public/images/) for real photos when ready.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Deploy

Deploy to Vercel, set the env vars above, and point the domain. Listed prices are starting points in USD — Cassie confirms the final total.
