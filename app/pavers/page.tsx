import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CarFront, Building2, Footprints, Trees, MessageCircle, PackageCheck } from "lucide-react";

const phone = "263786983153";
const whatsapp = "https://wa.me/" + phone + "?text=" + encodeURIComponent("Hello Chamboko Brick Supply, I would like to explore your paving options. Please share available paver styles, colours, specifications and prices.");

export const metadata: Metadata = {
  title: "Pavers & Paving Solutions in Harare, Zimbabwe",
  description: "Explore paving solutions for driveways, yards, walkways and outdoor spaces with Chamboko Brick Supply in Mt Hampden, Westgate, Harare. Enquire about available paver styles, colours and pricing.",
  keywords: ["pavers Harare", "paving blocks Zimbabwe", "paving solutions Harare", "driveway pavers Zimbabwe", "yard paving Harare", "outdoor paving Mt Hampden", "paving materials Westgate", "Chamboko Brick Supply pavers"],
  openGraph: {
    title: "Pavers & Paving Solutions | Chamboko Brick Supply",
    description: "Explore paving ideas for driveways, yards, walkways and outdoor spaces. Ask us about current paver availability and pricing.",
    images: ["/images/paving-solutions.jpg"]
  }
};

const paverStyles = [
  { name: "Interlocking Pavers", image: "interlocking-pavers.jpg", description: "A versatile modular paving option for driveways, paths and outdoor areas.", tag: "Versatile choice" },
  { name: "Zigzag / I-Shape Pavers", image: "zigzag-pavers.jpg", description: "Distinctive interlocking shapes often selected for areas that need a firm, patterned finish.", tag: "Driveways & parking" },
  { name: "Rectangular Pavers", image: "rectangular-pavers.jpg", description: "A clean, classic format that can be laid in straight, staggered or herringbone patterns.", tag: "Classic layout" },
  { name: "Cobblestone Pavers", image: "cobblestone-pavers.jpg", description: "A traditional stone-inspired look for paths, courtyards and feature areas.", tag: "Traditional style" },
  { name: "Holland / Brick Pavers", image: "holland-pavers.jpg", description: "Brick-like rectangular units that create neat repeating patterns for outdoor surfaces.", tag: "Neat patterns" },
  { name: "Hexagonal Pavers", image: "hexagonal-pavers.jpg", description: "Geometric six-sided units for distinctive garden paths, patios and feature spaces.", tag: "Geometric design" },
  { name: "Flagstone-Style Pavers", image: "flagstone-pavers.jpg", description: "Irregular stone-inspired shapes for a more natural-looking patio or garden path.", tag: "Natural look" },
  { name: "Grass / Permeable Grid Pavers", image: "grass-grid-pavers.jpg", description: "Open-grid paving concepts that can allow grass or ground cover between sections.", tag: "Green spaces" }
];

const uses = [
  { title: "Driveways & parking", description: "Explore paving options for home driveways, parking areas and entrances, with a finish suited to the character of your property.", icon: CarFront },
  { title: "Yards & courtyards", description: "Create a neat, practical outdoor surface around your home, rental property or business premises.", icon: Building2 },
  { title: "Walkways & paths", description: "Plan defined paths and pedestrian areas that connect entrances, gardens and outdoor spaces.", icon: Footprints },
  { title: "Patios & garden spaces", description: "Give patios, garden seating areas and entertainment spaces a more finished outdoor look.", icon: Trees }
];

export default function PaversPage() {
  return (
    <main className="pavers-page">
      <header className="site-header">
        <div className="container navbar">
          <Link className="brand" href="/" aria-label="Chamboko Brick Supply home">
            <img className="brand-logo" src="/images/cbs-logo-transparent.png" alt="CBS — Chamboko Brick Supply" />
          </Link>
          <nav className="nav-links" aria-label="Main navigation">
            <Link href="/#products">Bricks</Link><Link href="/#aggregates">Sand & Stones</Link><Link href="/pavers">Pavers</Link><Link href="/#delivery">Delivery</Link><Link href="/#about">About</Link>
          </nav>
          <a className="btn btn-primary" href={whatsapp}>Ask about Pavers <ArrowRight size={16}/></a>
        </div>
      </header>

      <section className="pavers-hero">
        <div className="container pavers-hero-content">
          <span className="eyebrow" style={{color:"#ffd0a0"}}>Chamboko paving solutions</span>
          <h1>Give your outdoor spaces a better finish.</h1>
          <p>Explore paving ideas for driveways, yards, walkways and patios. Talk to Chamboko Brick Supply about the paver styles, colours, specifications and quantities available for your project.</p>
          <a className="btn btn-primary" href={whatsapp}>Explore available pavers <MessageCircle size={16}/></a>
        </div>
      </section>

      <div className="container pavers-breadcrumb"><Link href="/">Home</Link> / Paving Solutions</div>

      <section className="section" style={{paddingTop:30}}>
        <div className="container">
          <div className="pavers-intro">
            <span className="eyebrow">Paver styles</span>
            <h2>Explore different types of pavers.</h2>
            <p>Browse popular paving styles and ideas for your project. These cards are a style guide, not a live stock list. Contact us to confirm which designs, colours, sizes and quantities are currently available.</p>
          </div>
          <div className="paver-style-grid">
            {paverStyles.map((paver) => {
              const enquiry = "Hello Chamboko Brick Supply, I am interested in " + paver.name + ". Please let me know if it is available, along with sizes, colours and pricing.";
              return <article className="paver-style-card" key={paver.name}>
                <div className="paver-style-image">
                  <img src={"/images/" + paver.image} alt={paver.name + " paving style"} loading="lazy" />
                  <span>{paver.tag}</span>
                </div>
                <div className="paver-style-copy">
                  <h3>{paver.name}</h3>
                  <p>{paver.description}</p>
                  <a href={"https://wa.me/" + phone + "?text=" + encodeURIComponent(enquiry)}>Enquire about this style <ArrowRight size={15}/></a>
                </div>
              </article>;
            })}
          </div>
          <div className="pavers-image-note">Add the photographs to <code>public/images/</code> using the exact filenames listed in the README.</div>
          <div className="pavers-intro">
            <span className="eyebrow">Find the right application</span>
            <h2>Where are you planning to pave?</h2>
            <p>Different outdoor spaces have different practical and visual requirements. Browse common paving applications below, then contact our team to discuss suitable options and current availability.</p>
          </div>
          <div className="paver-use-grid">
            {uses.map(({title,description,icon:Icon}) => <article className="paver-use-card" key={title}>
              <div className="paver-use-icon"><Icon size={23}/></div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section" style={{paddingTop:0}}>
        <div className="container">
          <div className="pavers-cta">
            <div>
              <span className="eyebrow" style={{color:"#f3b99c"}}>Paver enquiries</span>
              <h2>Want to see the pavers currently available?</h2>
              <p>Send us your project location, the area you want to pave and any preferred look or colour. We can discuss available styles, quantities, pricing and delivery arrangements. Availability and prices are confirmed when you enquire.</p>
            </div>
            <a className="btn btn-primary" href={whatsapp}>Request paver options <ArrowRight size={16}/></a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div><Link className="brand" href="/"><img className="brand-logo" src="/images/cbs-logo-transparent.png" alt="Chamboko Brick Supply"/></Link><p>Bricks, pavers and construction materials. Delivery available from Mt Hampden, Westgate, Zimbabwe.</p></div>
            <div><h3>Explore</h3><p><Link href="/#products">Bricks</Link><br/><Link href="/#aggregates">Sand & Stones</Link><br/><Link href="/pavers">Paving Solutions</Link><br/><Link href="/#delivery">Delivery & Transport</Link></p></div>
            <div><h3>Contact</h3><p>Mt Hampden, Westgate, Zimbabwe<br/><a href="tel:+263786983153">+263 78 698 3153</a><br/><a href={whatsapp}>WhatsApp our team</a></p></div>
          </div>
          <div className="footer-bottom">© {new Date().getFullYear()} Chamboko Brick Supply. All rights reserved.</div>
        </div>
      </footer>
    </main>
  );
}
