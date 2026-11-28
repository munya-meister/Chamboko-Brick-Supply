import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "Chamboko Brick Supply | Bricks, Pavers & Building Materials in Zimbabwe",
    template: "%s | Chamboko Brick Supply"
  },
  description:
    "Buy quality bricks, pavers, sand and construction stones in Harare, Mt Hampden and Westgate, Zimbabwe. Chamboko Brick Supply offers brick supply, paving enquiries and site delivery quotes.",
  applicationName: "Chamboko Brick Supply",
  icons: {
    icon: "/images/cbs-logo-transparent.png",
    shortcut: "/images/cbs-logo-transparent.png",
    apple: "/images/cbs-logo-transparent.png"
  },
  keywords: [
    "Chamboko Brick Supply",
    "brick suppliers in Zimbabwe",
    "semi-common bricks",
    "heart common bricks",
    "Willdale bricks",
    "load-bearing bricks",
    "red rustic bricks",
    "dark rustic bricks",
    "plum rustic bricks",
    "blue rustic bricks",
    "bricks for sale in Harare",
    "pavers suppliers Zimbabwe",
    "building materials Zimbabwe",
    "sand suppliers Harare",
    "quarry dust Zimbabwe",
    "brick delivery Zimbabwe",
    "construction materials delivery",
    "brick suppliers Harare Zimbabwe",
    "bricks for sale Mt Hampden",
    "building materials Westgate Harare",
    "construction supplies Harare",
    "concrete pavers Zimbabwe",
    "paving blocks Harare",
    "driveway paving materials",
    "yard paving solutions Zimbabwe",
    "pitsand and riversand suppliers",
    "quarry dust and 3/4 stones",
    "building sand delivery Harare",
    "brick delivery Mt Hampden",
    "site material transport Zimbabwe",
    "residential and commercial building materials"
  ],
  openGraph: {
    type: "website",
    locale: "en_ZW",
    siteName: "Chamboko Brick Supply",
    title: "Chamboko Brick Supply | Quality Materials. Reliable Delivery.",
    description:
      "Bricks, sand and construction aggregates from Mt Hampden, Westgate. Ask about pavers and delivery."
  },
  twitter: {
    card: "summary_large_image",
    title: "Chamboko Brick Supply",
    description: "Quality building materials. Reliable delivery."
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Chamboko Brick Supply",
    description:
      "Supplier of bricks, sand and construction stones in Mt Hampden, Westgate, Zimbabwe. Pavers and delivery enquiries are welcome.",
    telephone: "+263786983153",
    areaServed: ["Mt Hampden", "Westgate", "Harare", "Zimbabwe"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mount Hampden",
      addressRegion: "Harare",
      addressCountry: "ZW"
    }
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