import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import Script from "next/script";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-PZ07ZPB9B9";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const siteDescription =
  "Home-based custom bakery based in New Baltimore, MI, serving St. Clair County and Northern Macomb. Browse cakes, cupcakes, cookies, and treat boxes — inquire online and Cassie takes over the sale with customer pickup. Pickup address is shared after your order is confirmed.";

export const metadata: Metadata = {
  title: {
    default: "Cassie's Customs | Custom Bakery New Baltimore, MI",
    template: "%s | Cassie's Customs",
  },
  description: siteDescription,
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  applicationName: "Cassie's Customs",
  icons: {
    icon: [
      { url: "/brand/favicon.ico" },
      { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Cassie's Customs",
    title: "Cassie's Customs | Custom Bakery New Baltimore, MI",
    description: siteDescription,
    images: [
      {
        url: "/brand/og-share.png",
        width: 1200,
        height: 630,
        alt: "Cassie's Customs — custom bakery based in New Baltimore, MI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cassie's Customs | Custom Bakery New Baltimore, MI",
    description: siteDescription,
    images: ["/brand/og-share.png"],
  },
  other: {
    "geo.region": "US-MI",
    "geo.placename": "New Baltimore, Michigan",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: "Cassie's Customs",
  description: siteDescription,
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  image: "/brand/og-share.png",
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Baltimore",
    addressRegion: "MI",
    addressCountry: "US",
  },
  areaServed: ["St. Clair County, MI", "Northern Macomb County, MI"],
  sameAs: ["https://www.facebook.com/cassiescustoms99"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-US"
      className={`${montserrat.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <AnnouncementBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
