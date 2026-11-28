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
    "Source bricks, sand and construction stones from Chamboko Brick Supply in Mt Hampden, Westgate, Zimbabwe. Ask about pavers and arrange delivery to your site.",
  applicationName: "Chamboko Brick Supply",
  icons: {\n    icon: "/images/cbs-logo-transparent.png",\n    shortcut: "/images/cbs-logo-transparent.png",\n    apple: "/images/cbs-logo-transparent.png"\n  },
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
    "construction materials delivery"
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