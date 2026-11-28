import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://chambokobricksupply.co.zw";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Chamboko Brick Supply | Bricks, Pavers & Building Materials in Zimbabwe",
    template: "%s | Chamboko Brick Supply"
  },
  description:
    "Source quality bricks, pavers, sand and construction stones from Chamboko Brick Supply. Based in Mt Hampden, serving customers across Zimbabwe with delivery available.",
  applicationName: "Chamboko Brick Supply",
  keywords: [
    "brick suppliers in Zimbabwe",
    "bricks for sale in Harare",
    "pavers suppliers Zimbabwe",
    "building materials Zimbabwe",
    "sand suppliers Harare",
    "quarry dust Zimbabwe",
    "brick delivery Zimbabwe",
    "construction materials delivery"
  ],
  openGraph: {
    type: "website",
    locale: "en_ZW",
    siteName: "Chamboko Brick Supply",
    title: "Chamboko Brick Supply | Quality Materials. Reliable Delivery.",
    description:
      "Bricks, pavers, sand and construction aggregates, with delivery available across Zimbabwe.",
    url: siteUrl
  },
  twitter: {
    card: "summary_large_image",
    title: "Chamboko Brick Supply",
    description: "Quality building materials. Reliable delivery across Zimbabwe."
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Chamboko Brick Supply",
    description:
      "Supplier of bricks, pavers, sand and construction stones, with delivery available across Zimbabwe.",
    telephone: "+263786983153",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mount Hampden",
      addressRegion: "Harare",
      addressCountry: "ZW"
    },
    areaServed: { "@type": "Country", name: "Zimbabwe" },
    priceRange: "$$"
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {children}
      </body>
    </html>
  );
}