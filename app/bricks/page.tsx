import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Brick Collection in Harare, Zimbabwe | Chamboko Brick Supply",
  description: "Browse common, Willdale, load-bearing and rustic building bricks from Chamboko Brick Supply in Mt Hampden, Westgate, Harare, Zimbabwe.",
  keywords: ["bricks Harare", "brick suppliers Zimbabwe", "common bricks Harare", "Willdale bricks Zimbabwe", "load bearing bricks", "rustic face bricks", "building materials Mt Hampden", "bricks Westgate"],
  openGraph: { title: "Brick Collection | Chamboko Brick Supply", description: "Explore building and rustic brick options for construction projects in Harare and surrounding areas.", images: ["/images/home-pg-card.jpg"] }
};

const bricks = [
  { name: "Semi-Common Bricks", price: "$55", image: "semi-common-bricks.jpg", description: "A practical option for general building work and projects where a standard common brick is suitable." },
  { name: "Heart Common Bricks", price: "$95", image: "heart-common-bricks.jpg", description: "Common bricks for a range of everyday construction and masonry applications." },
  { name: "Willdale Bricks", price: "$130", image: "willdale-bricks.jpg", description: "A recognised brick option for residential and general construction projects.", tag: "Popular option" },
  { name: "Load-Bearing Bricks", price: "$161", image: "load-bearing-bricks.jpg", description: "Bricks listed for structural building applications. Confirm engineering suitability for your project." },
  { name: "Red / Dark Rustic Bricks", price: "$335", image: "red-dark-rustic-bricks.jpg", description: "Rustic finish bricks for feature walls and projects where appearance is important." },
  { name: "Plum Rustic Bricks", price: "$500", image: "plum-rustic-bricks.jpg", description: "Decorative rustic bricks with a plum-toned finish for distinctive building details." },
  { name: "Blue Rustic Bricks", price: "$850", image: "blue-rustic-bricks.jpg", description: "A distinctive rustic colour option for feature work and decorative finishes." }
];

export default function BricksPage() {
  return <main className="catalogue-page">
    <header className="site-header"><div className="container navbar">
      <Link className="brand" href="/" aria-label="Chamboko Brick Supply home"><img className="brand-logo" src="/images/cbs-logo-transparent.png" alt="CBS — Chamboko Brick Supply"/></Link>
      <nav className="nav-links" aria-label="Main navigation"><Link href="/bricks">Bricks</Link><Link href="/sand">Sand & Stones</Link><Link href="/pavers">Pavers</Link><Link href="/#delivery">Delivery</Link></nav>
      <Link className="btn btn-primary" href="/#quote">Request a Quote <ArrowRight size={16}/></Link>
    </div></header>
    <section className="catalogue-hero bricks-catalogue-hero"><div className="container catalogue-hero-copy">
      <span className="eyebrow">Chamboko brick collection</span><h1>Find the right brick for your build.</h1>
      <p>Browse common, construction and rustic brick options for homes, extensions, boundary walls and finishing details.</p>
    </div></section>
    <div className="container pavers-breadcrumb"><Link href="/">Home</Link> / Brick Collection</div>
    <section className="section"><div className="container">
      <div className="pavers-intro"><span className="eyebrow">Browse brick types</span><h2>Building bricks and rustic finishes.</h2><p>Explore the range below. Prices are indicative of the supplied price list, quoted per 1,000 bricks, and must be reconfirmed before ordering. Availability is confirmed when you request a quotation.</p></div>
      <div className="catalogue-grid">{bricks.map((brick) => <article className="catalogue-card" key={brick.name}>
        <div className="catalogue-image"><img src={"/images/" + brick.image} alt={brick.name} loading="lazy"/>{brick.tag && <span>{brick.tag}</span>}</div>
        <div className="catalogue-card-copy"><h3>{brick.name}</h3><p>{brick.description}</p><div className="catalogue-price">{brick.price}<small> / 1,000 bricks</small></div><Link className="catalogue-card-action" href={"/#quote"}>Enquire about {brick.name} <ArrowRight size={15}/></Link></div>
      </article>)}</div>
      <p className="catalogue-note">Photographs are added by Chamboko. If an image is not yet available, upload the matching file into <code>public/images/</code>.</p>
      <div className="catalogue-bottom-cta"><div><span className="eyebrow">Planning your build?</span><h2>Need help estimating your brick order?</h2><p>Use the quotation form to tell us the brick type, quantity and delivery location. Transport is calculated according to distance.</p></div><Link className="btn btn-primary" href="/#quote">Request a quotation <ArrowRight size={16}/></Link></div>
    </div></section>
    <footer className="footer"><div className="container footer-grid">
      <div><Link className="brand" href="/"><img className="brand-logo" src="/images/cbs-logo-transparent.png" alt="Chamboko Brick Supply"/></Link><p>Bricks, pavers and construction materials. Mt Hampden, Westgate, Zimbabwe.</p></div>
      <div><h3>Explore</h3><p><Link href="/bricks">Brick Collection</Link><br/><Link href="/sand">Sand & Aggregates</Link><br/><Link href="/pavers">Paving Solutions</Link></p></div>
      <div><h3>Contact</h3><p><a href="tel:+263786983153">+263 78 698 3153</a><br/><Link href="/#quote">Request a quotation</Link></p></div>
    </div></footer>
  </main>;
}