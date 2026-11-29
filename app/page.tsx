"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Truck, PackageCheck, MapPin, Phone, MessageCircle, ShieldCheck, BrickWall, Send } from "lucide-react";

const phone = "263786983153";
const products = [
  { name: "Semi-Common Bricks", price: "$55", unit: "/1,000 bricks", note: "Semi-common bricks for general building projects.", image: "/images/semi-common-bricks.jpg" },
  { name: "Heart Common Bricks", price: "$95", unit: "/1,000 bricks", note: "Heart common bricks for your construction requirements.", image: "/images/heart-common-bricks.jpg" },
  { name: "Willdale Bricks", price: "$130", unit: "/1,000 bricks", note: "Willdale bricks, marked as the best seller on the supplied price list.", image: "/images/willdale-bricks.jpg", badge: "BEST SELLER" },
  { name: "Load-Bearing Bricks", price: "$161", unit: "/1,000 bricks", note: "Load-bearing bricks, marked as the strongest option on the supplied price list.", image: "/images/load-bearing-bricks.jpg" },
  { name: "Red / Dark Rustic Bricks", price: "$335", unit: "/1,000 bricks", note: "Red and dark rustic bricks for distinctive finishes.", image: "/images/red-dark-rustic-bricks.jpg" },
  { name: "Plum Rustic Bricks", price: "$500", unit: "/1,000 bricks", note: "Plum rustic bricks for decorative building finishes.", image: "/images/plum-rustic-bricks.jpg" },
  { name: "Blue Rustic Bricks", price: "$850", unit: "/1,000 bricks", note: "Blue rustic bricks from the supplied price list.", image: "/images/blue-rustic-bricks.jpg" }
];
const materials = [
  { name: "Pitsand", price: "$10", unit: "per cubic" },
  { name: "Riversand", price: "$12", unit: "per cubic" },
  { name: "Quarry Dust", price: "$18", unit: "per cubic" },
  { name: "3/4 Stones", price: "$18", unit: "per cubic" }
];

export default function Home() {
  const [form, setForm] = useState({ name: "", phone: "", product: "Semi-Common Bricks", quantity: "", location: "", details: "" });
  const [menuOpen, setMenuOpen] = useState(false);

  function submitQuote(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const message = [
      "Hello Chamboko Brick Supply, I would like to request a quotation.",
      "Name: " + form.name,
      "Phone: " + form.phone,
      "Product: " + form.product,
      "Quantity: " + (form.quantity || "Please advise"),
      "Delivery location: " + form.location,
      "Additional details: " + (form.details || "None")
    ].join("\n");
    window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  }

  function enquire(product: string) {
    const message = "Hello Chamboko Brick Supply, please send me a quotation for " + product + ". Please include delivery costs to my location.";
    window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <header className="site-header">
        <div className="container navbar">
          <a className="brand" href="#" aria-label="Chamboko Brick Supply home">
            <img className="brand-logo" src="/images/cbs-logo-transparent.png" alt="CBS — Chamboko Brick Supply" />
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#products">Bricks</a><a href="/sand">Sand & Stones</a><a href="#pavers">Pavers</a><a href="#delivery">Delivery</a><a href="#about">About</a>
          </nav>
          <a className="btn btn-primary" href="#quote">Get a Quote <ArrowRight size={16}/></a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-layout">
            <div className="hero-content">
              <span className="eyebrow">Your building materials partner</span>
              <h1>Build with confidence.<br/><span>We'll deliver.</span></h1>
              <p>Bricks, pavers, sand and construction stones for projects of every scale. Get a clear materials quotation and arrange delivery directly to your site.</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#products">Explore Products <ArrowRight size={17}/></a>
                <a className="btn btn-outline" href="#quote">Request a Quotation</a>
              </div>
              <div className="hero-note">Mt Hampden, Westgate · Delivery available · Cash on delivery</div>
            </div>
            <div className="hero-floating-card">
              <img src="/images/home-pg-card.jpg" alt="Chamboko building bricks" />
              <div className="hero-floating-caption">
                <span>Built for every project</span>
                <strong>Quality bricks. Ready to build.</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-strip">
          <div className="trust-track">
            <div className="trust-group">
              <div className="trust-item"><PackageCheck size={20}/> Multiple material options</div>
              <div className="trust-item"><Truck size={20}/> Delivery available</div>
              <div className="trust-item"><ShieldCheck size={20}/> Zero-deposit offer</div>
              <div className="trust-item"><MessageCircle size={20}/> Direct WhatsApp quotes</div>
            </div>
            <div className="trust-group" aria-hidden="true">
              <div className="trust-item"><PackageCheck size={20}/> Multiple material options</div>
              <div className="trust-item"><Truck size={20}/> Delivery available</div>
              <div className="trust-item"><ShieldCheck size={20}/> Zero-deposit offer</div>
              <div className="trust-item"><MessageCircle size={20}/> Direct WhatsApp quotes</div>
            </div>
          </div>
        </section>

        <section className="section" id="products">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Brick collection</span>
              <h2>The right brick for your build.</h2>
              <p>Explore the brick options in our current price list. Whether you're building, extending or adding a decorative finish, talk to our team about quantities and availability.</p>
            </div>
            <div className="product-grid">
              {products.map((product) => (
                <article className="product-card" key={product.name}>
                  <div className="product-image">
                    <img src={product.image} alt={product.name + " building material"} loading="lazy"/>
                    {product.badge && <span style={{position:"absolute",top:14,left:14,background:"#b85c38",color:"#fff",padding:"7px 10px",fontSize:".68rem",fontWeight:800,letterSpacing:".08em"}}>{product.badge}</span>}
                  </div>
                  <div className="product-body">
                    <h3>{product.name}</h3>
                    <p>{product.note}</p>
                    <div className="product-bottom">
                      <div className="price">{product.price}<small>{product.unit}</small></div>
                      <a className="btn btn-whatsapp-card" href={"https://wa.me/"+phone+"?text="+encodeURIComponent("Hello Chamboko Brick Supply, I would like a quotation for "+product.name+". Please share availability and delivery costs.")} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Enquire on WhatsApp</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p style={{color:"var(--muted)",fontSize:".8rem",marginTop:20}}>Prices are indicative of the supplied price list and should be reconfirmed before ordering. Price list validity is seven days from issue.</p>
          </div>
        </section>

        <section className="section" id="aggregates" style={{background:"#eee8de"}}>
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Sand & aggregates</span>
              <h2>More of what your project needs.</h2>
              <p>Explore sand and aggregates commonly used for foundations, concrete, plastering, paving and site preparation.</p><a className="text-link catalogue-link" href="/sand">Explore sand & aggregates <ArrowRight size={15}/></a>
            </div>
            <div className="material-grid">
              {materials.map((item) => <article className="material-card" key={item.name}><h3>{item.name}</h3><strong>{item.price}</strong><small>{item.unit}</small></article>)}
            </div>
          </div>
        </section>

        <section className="section" id="pavers">
          <div className="container">
            <div className="delivery-panel">
              <div className="delivery-copy">
                <span className="eyebrow">Paving solutions</span>
                <h2>Planning a driveway, yard or outdoor space?</h2>
                <p>Ask Chamboko Brick Supply about paver options for your project. Contact us to confirm available styles, specifications, quantities and current pricing.</p>
                <div className="paving-actions"><a className="btn btn-primary" href="/pavers">Explore Paver Options <ArrowRight size={16}/></a></div>
              </div>
              <div className="delivery-image paving-image" role="img" aria-label="Paving solutions and finished outdoor paving"/>
            </div>
          </div>
        </section>

        <section className="section" id="delivery" style={{paddingTop:20}}>
          <div className="container">
            <div className="delivery-panel">
              <div className="delivery-copy">
                <span className="eyebrow">Supply & transport</span>
                <h2>From our supply point to your site.</h2>
                <p>Delivery is available. Transport is calculated based on the distance to your delivery location, so your quotation can account for both materials and transport.</p>
                <div className="feature-list">
                  <span>Tell us where your project is located</span>
                  <span>Share the materials and quantities you need</span>
                  <span>Receive a quotation including transport</span>
                  <span>Confirm delivery arrangements with our team</span>
                </div>
                <a className="btn btn-light" href="#quote">Calculate my delivery quote <ArrowRight size={16}/></a>
              </div>
              <div className="delivery-image transport-image" role="img" aria-label="Truck transporting building materials for site delivery"/>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container quote-layout">
            <div>
              <span className="eyebrow">Why Chamboko</span>
              <h2 style={{font:"800 clamp(2rem,4vw,3.2rem)/1.08 Manrope,sans-serif",letterSpacing:"-.055em",margin:"14px 0"}}>A straightforward way to source building materials.</h2>
              <p style={{color:"var(--muted)",lineHeight:1.85}}>Chamboko Brick Supply serves builders, homeowners, contractors and construction teams with a range of bricks and essential building aggregates.</p>
              <div className="feature-list" style={{color:"var(--ink)"}}>
                <span style={{color:"var(--ink)"}}>A range of brick and aggregate options</span>
                <span style={{color:"var(--ink)"}}>Clear product pricing from the current list</span>
                <span style={{color:"var(--ink)"}}>Delivery arrangements based on distance</span>
                <span style={{color:"var(--ink)"}}>Direct contact for quotations and orders</span>
              </div>
              <p style={{color:"var(--muted)",fontSize:".86rem"}}><MapPin size={16} style={{display:"inline",verticalAlign:"middle"}}/> Mt Hampden, Westgate, Zimbabwe</p>
            </div>
            <div style={{background:"#e8ddcc",padding:32}}>
              <span className="eyebrow">Our promise</span>
              <h3 style={{font:"800 1.8rem Manrope,sans-serif",margin:"12px 0"}}>Quality materials. Reliable delivery.</h3>
              <p style={{lineHeight:1.8,color:"#555b54"}}>Tell us what you're building. We'll help you enquire about the materials, quantities and delivery arrangements for your project.</p>
              <a className="btn btn-primary" href="#quote">Start your quotation <ArrowRight size={16}/></a>
            </div>
          </div>
        </section>

        <section className="section quote-section" id="quote">
          <div className="container quote-layout">
            <div>
              <span className="eyebrow">Let's get your project moving</span>
              <h2 style={{font:"800 clamp(2.2rem,4vw,3.5rem)/1.05 Manrope,sans-serif",letterSpacing:"-.055em",margin:"14px 0"}}>Request a materials & delivery quote.</h2>
              <p style={{color:"var(--muted)",lineHeight:1.8}}>Complete the details and we'll prepare a WhatsApp message for our team. Include your delivery location so transport can be considered.</p>
              <p style={{fontWeight:800}}>Call / WhatsApp</p>
              <a href="tel:+263786983153" style={{color:"var(--terracotta)",fontWeight:800,fontSize:"1.25rem"}}>+263 78 698 3153</a>
            </div>
            <form className="quote-form" onSubmit={submitQuote}>
              <div className="field"><label htmlFor="name">Your name *</label><input id="name" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Full name"/></div>
              <div className="field"><label htmlFor="phone">Phone number *</label><input id="phone" required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+263..."/></div>
              <div className="field"><label htmlFor="product">Product *</label><select id="product" value={form.product} onChange={e=>setForm({...form,product:e.target.value})}>{[...products.map(p=>p.name),...materials.map(m=>m.name),"Pavers","Other building materials"].map(p=><option key={p}>{p}</option>)}</select></div>
              <div className="field"><label htmlFor="quantity">Quantity required</label><input id="quantity" value={form.quantity} onChange={e=>setForm({...form,quantity:e.target.value})} placeholder="e.g. 5,000 bricks"/></div>
              <div className="field full"><label htmlFor="location">Delivery location *</label><input id="location" required value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="Town, suburb or project address"/></div>
              <div className="field full"><label htmlFor="details">Additional details</label><textarea id="details" rows={3} value={form.details} onChange={e=>setForm({...form,details:e.target.value})} placeholder="Tell us more about your project or delivery needs"/></div>
              <div className="field full"><button className="btn btn-primary" type="submit">Send quotation request on WhatsApp <Send size={16}/></button></div>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div className="container footer-grid">
            <div className="footer-brand-column">
              <a className="brand" href="/" aria-label="Chamboko Brick Supply home"><img className="brand-logo" src="/images/cbs-logo-transparent.png" alt="Chamboko Brick Supply"/></a>
              <p>Building materials for people creating something lasting. Quality bricks, pavers, sand and aggregates, with delivery arranged to your site.</p>
              <div className="footer-social" aria-label="Contact channels">
                <a href={"https://wa.me/"+phone} aria-label="WhatsApp Chamboko Brick Supply"><MessageCircle size={17}/></a>
                <a href="tel:+263786983153" aria-label="Call Chamboko Brick Supply"><Phone size={17}/></a>
              </div>
            </div>
            <div className="footer-column"><h3>Products</h3><a href="#products">Brick Collection</a><a href="/pavers">Paving Solutions</a><a href="/sand">Sand & Aggregates</a><a href="#delivery">Transport & Delivery</a></div>
            <div className="footer-column"><h3>Resources</h3><a href="#quote">Request a Quote</a><a href="#products">Product Pricing</a><a href="#delivery">Delivery Information</a><a href="#about">Why Chamboko</a></div>
            <div className="footer-column"><h3>Company</h3><a href="#about">About Us</a><a href="#quote">Contact</a><span>Mt Hampden, Westgate</span><a href="tel:+263786983153">+263 78 698 3153</a></div>
          </div>
          <div className="container footer-copyright">© {new Date().getFullYear()} Chamboko Brick Supply. All rights reserved.</div>
        </div>
        <div className="footer-landscape" aria-label="Chamboko Brick Supply building materials">
          <div className="footer-landscape-word" aria-hidden="true">CHAMBOKO</div>
          <div className="footer-landscape-caption">BUILDING THE FOUNDATION OF WHAT'S NEXT.</div>
        </div>
      </footer>
      <a className="whatsapp-float" href={"https://wa.me/"+phone+"?text="+encodeURIComponent("Hello Chamboko Brick Supply, I would like to make an enquiry.")} target="_blank" rel="noreferrer"><MessageCircle size={20}/> WhatsApp</a>
    </>
  );
}