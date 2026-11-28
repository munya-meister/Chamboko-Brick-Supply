import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Sand & Aggregates in Harare, Zimbabwe | Chamboko Brick Supply",
  description: "Explore pitsand, riversand, quarry dust and 3/4 stones from Chamboko Brick Supply in Mt Hampden, Westgate, Harare, Zimbabwe. Ask for material and distance-based delivery quotations.",
  keywords: ["pitsand Harare", "riversand Zimbabwe", "quarry dust Harare", "3/4 stones Harare", "building sand suppliers Zimbabwe", "construction aggregates Harare", "sand delivery Mt Hampden", "stones Westgate"],
  openGraph: { title: "Sand & Aggregates | Chamboko Brick Supply", description: "Browse sand and stone aggregates for building, concrete, plastering, paving and site preparation.", images: ["/images/transport-delivery.jpg"] }
};

const aggregates = [
  { name: "Pitsand", price: "$10", image: "pitsand.jpg", description: "Commonly used for selected foundation, filling and general construction applications, depending on project requirements.", tag: "Building sand" },
  { name: "Riversand", price: "$12", image: "riversand.jpg", description: "A sand option used in mortar, concrete and other building applications where suitable grading is required.", tag: "Fine aggregate" },
  { name: "Quarry Dust", price: "$18", image: "quarry-dust.jpg", description: "Fine crushed stone material used in selected paving, bedding and construction applications.", tag: "Paving & base work" },
  { name: "3/4 Stones", price: "$18", image: "three-quarter-stones.jpg", description: "Coarse stone aggregate commonly used in concrete and other construction work.", tag: "Stone aggregate" }
];

export default function SandPage() {
  return <main className="catalogue-page">
    <header className="site-header"><div className="container navbar">
      <Link className="brand" href="/" aria-label="Chamboko Brick Supply home"><img className="brand-logo" src="/images/cbs-logo-transparent.png" alt="CBS — Chamboko Brick Supply"/></Link>
      <nav className="nav-links" aria-label="Main navigation"><Link href="/bricks">Bricks</Link><Link href="/sand">Sand & Stones</Link><Link href="/pavers">Pavers</Link><Link href="/#delivery">Delivery</Link></nav>
      <Link className="btn btn-primary" href="/#quote">Request a Quote <ArrowRight size={16}/></Link>
    </div></header>
    <section className="catalogue-hero sand-catalogue-hero"><div className="container catalogue-hero-copy">
      <span className="eyebrow">Sand & construction aggregates</span><h1>The essential materials behind every build.</h1>
      <p>Explore sand and stone options for foundations, mortar, concrete, paving and site preparation.</p>
    </div></section>
    <div className="container pavers-breadcrumb"><Link href="/">Home</Link> / Sand & Aggregates</div>
    <section className="section"><div className="container">
      <div className="pavers-intro"><span className="eyebrow">Materials catalogue</span><h2>Choose the material your project needs.</h2><p>Browse our listed sand and aggregate options. Prices are indicative of the supplied list, quoted per cubic, and should be reconfirmed before ordering. Material suitability and availability depend on the intended application.</p></div>
      <div className="catalogue-grid">{aggregates.map((item) => <article className="catalogue-card" key={item.name}>
        <div className="catalogue-image"><img src={"/images/" + item.image} alt={item.name + " construction aggregate"} loading="lazy"/><span>{item.tag}</span></div>
        <div className="catalogue-card-copy"><h3>{item.name}</h3><p>{item.description}</p><div className="catalogue-price">{item.price}<small> / cubic</small></div><Link className="catalogue-card-action" href={"/#quote"}>Enquire about {item.name} <ArrowRight size={15}/></Link></div>
      </article>)}</div>
      <p className="catalogue-note">Add your own photographs to <code>public/images/</code> using the exact filenames shown in the README.</p>
      <div className="catalogue-bottom-cta"><div><span className="eyebrow">Materials & transport</span><h2>Get a quotation for your site.</h2><p>Tell us the material, quantity and delivery location. Transport is calculated according to distance, so include your suburb or project location.</p></div><Link className="btn btn-primary" href="/#quote">Request a quotation <ArrowRight size={16}/></Link></div>
    </div></section>
    <footer className="footer"><div className="container footer-grid">
      <div><Link className="brand" href="/"><img className="brand-logo" src="/images/cbs-logo-transparent.png" alt="Chamboko Brick Supply"/></Link><p>Bricks, pavers and construction materials. Mt Hampden, Westgate, Zimbabwe.</p></div>
      <div><h3>Explore</h3><p><Link href="/bricks">Brick Collection</Link><br/><Link href="/sand">Sand & Aggregates</Link><br/><Link href="/pavers">Paving Solutions</Link></p></div>
      <div><h3>Contact</h3><p><a href="tel:+263786983153">+263 78 698 3153</a><br/><Link href="/#quote">Request a quotation</Link></p></div>
    </div></footer>
  </main>;
}