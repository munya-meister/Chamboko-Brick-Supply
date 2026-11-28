# Chamboko Brick Supply

A search-friendly website for Chamboko Brick Supply, a building-materials supplier based in Mt Hampden, Westgate, Zimbabwe.

## Stack

- Next.js App Router
- React and TypeScript
- Custom responsive CSS
- WhatsApp quotation handoff

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Deployment

Import this GitHub repository into Vercel. Vercel should detect Next.js automatically.

Set this environment variable in Vercel before production launch:

- `NEXT_PUBLIC_SITE_URL`: the final canonical website URL, including `https://` and without a trailing slash.

The sitemap and sitemap reference in robots.txt are generated from this value. Do not use a guessed domain.

## Product image files

Place the following image files in `public/images/`. The website references these exact paths:

- `hero-bricks.jpg` — homepage hero photograph
- `semi-common-bricks.jpg` — Semi-Common Bricks
- `heart-common-bricks.jpg` — Heart Common Bricks
- `willdale-bricks.jpg` — Willdale Bricks
- `load-bearing-bricks.jpg` — Load-Bearing Bricks
- `red-dark-rustic-bricks.jpg` — Red / Dark Rustic Bricks
- `plum-rustic-bricks.jpg` — Plum Rustic Bricks
- `blue-rustic-bricks.jpg` — Blue Rustic Bricks\n- `paving-solutions.jpg` — Paving solutions section\n- `transport-delivery.jpg` — Transport and delivery section

Use the exact filenames and JPG extension, or update the corresponding paths in `app/page.tsx`. Until the files are uploaded, those image locations will show as missing.

## Before launch

- Confirm the official website domain and set `NEXT_PUBLIC_SITE_URL`.
- Replace temporary stock photography with real Chamboko product, yard and delivery photographs.
- Confirm paver stock, specifications and prices before publishing them as available products.
- Confirm delivery coverage, transport terms and current prices with the business.
- Connect and verify the Google Business Profile and Google Search Console property.
- Add a privacy notice if enquiry details are later stored by the website.
- Run a production build and test the enquiry flow on mobile and desktop.

## Business contact

Chamboko Brick Supply  
Mt Hampden, Westgate, Zimbabwe  
Phone / WhatsApp: +263 78 698 3153

Prices shown on the website reflect the supplied price list and should be reconfirmed before orders are accepted.
### Paver gallery images

Add these optional paver photos to `public/images/` using the exact filenames below. Each filename maps to its matching card on `/pavers`.

- `interlocking-pavers.jpg`
- `zigzag-pavers.jpg`
- `rectangular-pavers.jpg`
- `cobblestone-pavers.jpg`
- `holland-pavers.jpg`
- `hexagonal-pavers.jpg`
- `flagstone-pavers.jpg`
- `grass-grid-pavers.jpg`

The gallery describes common paver styles; it does not confirm current Chamboko stock. Confirm availability, sizes and prices before advertising a style as available.


### Dedicated product catalogues

- `/bricks` — Brick Collection
- `/sand` — Sand & Aggregates
- `/pavers` — Paving Solutions

The catalogue cards are informational and do not each open WhatsApp. Customers can use the shared quotation form to request prices and include their delivery location.

Add aggregate photographs to `public/images/` using the exact filenames listed above. Prices shown are indicative and must be reconfirmed before orders are accepted.
