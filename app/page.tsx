"use client";

import { useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Check,
  Layers3, Sparkles, Waves, ShieldCheck, Scissors, PackageCheck
} from "lucide-react";

const applications = [
  {
    no: "01",
    title: "Premium apparel",
    text: "A graceful finish for elevated fashion and contemporary collections.",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1200&q=85",
    position: "center 38%",
  },
  {
    no: "02",
    title: "Loungewear",
    text: "Softness and fluid movement for pieces made to be lived in.",
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1000&q=85",
    position: "center",
  },
  {
    no: "03",
    title: "Sleepwear",
    text: "A smooth, gentle hand feel for restful everyday essentials.",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1000&q=85",
    position: "center",
  },
  {
    no: "04",
    title: "Shirts & separates",
    text: "An understated sheen for versatile wardrobe staples.",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=85",
    position: "center",
  },
];

const qualities = [
  { icon: Sparkles, title: "Exceptional softness", text: "A smooth, luxurious hand feel that brings comfort to every application." },
  { icon: Waves, title: "Fluid drape", text: "Beautiful movement and a naturally graceful fall for refined silhouettes." },
  { icon: Layers3, title: "Elegant sheen", text: "A subtle surface lustre that gives Modal Satin its distinctive character." },
  { icon: ShieldCheck, title: "Consistent quality", text: "A quality-focused approach to dependable fabric for business requirements." },
];

const specs = [
  ["Fabric", "Modal Satin"],
  ["Hand feel", "Exceptionally soft and smooth"],
  ["Appearance", "Elegant, subtle sheen"],
  ["Drape", "Fluid and graceful"],
  ["Supply", "Bulk and B2B enquiries"],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function submitQuote(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to send your enquiry.");
      setSent(true);
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-art" aria-hidden="true" />
        <div className="hero-wash" aria-hidden="true" />
        <header className="site-header shell">
          <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Deeksha Enterprises home">
            <span className="wordmark-symbol">D</span>
            <span>DEEKSHA <small>ENTERPRISES</small></span>
          </a>
          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
            <a href="#story" onClick={closeMenu}>THE COMPANY</a>
            <a href="#fabric" onClick={closeMenu}>MODAL SATIN</a>
            <a href="#applications" onClick={closeMenu}>APPLICATIONS</a>
            <a href="#process" onClick={closeMenu}>OUR APPROACH</a>
            <a href="#contact" onClick={closeMenu}>CONTACT</a>
          </nav>
          <a className="header-cta" href="#contact">REQUEST A QUOTE <ArrowUpRight size={14} /></a>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </header>

        <div className="hero-center">

          <h1>THE ART OF<br /><em>MODAL SATIN.</em></h1>
          <p className="hero-subtitle">Engineered for a softer standard.</p>
          <a className="hero-explore" href="#fabric">EXPLORE THE FABRIC <ArrowDown size={13} /></a>
        </div>
        <div className="hero-bottom shell">
          <span>SOFTNESS IN EVERY THREAD</span>
          <span>MODAL SATIN · TEXTILE MANUFACTURING</span>
        </div>
      </section>

      <section className="intro section" id="story">
        <div className="shell">
          <div className="intro-top">
            <div>
              <p className="eyebrow">THE COMPANY</p>
              <h2>We create fabrics<br />for a more <em>considered</em><br />kind of everyday.</h2>
            </div>
            <div className="intro-copy">
              <p className="lead">At Deeksha Enterprises, we believe the character of a fabric is felt before it is seen.</p>
              <p>Our focus is Modal Satin — a fabric defined by its exceptional softness, fluid drape and elegant sheen. We bring a material-first approach to serving brands, garment manufacturers and textile businesses.</p>
              <a className="under-link" href="#process">DISCOVER OUR APPROACH <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <div className="factory-image">
            <div className="factory-label"><span>TEXTILE MANUFACTURING</span><span>QUALITY · CRAFT · CONSISTENCY</span></div>
          </div>
          <div className="image-note"><span>THE MAKING OF A SOFTER STANDARD</span><span>01 — DEEKSHA ENTERPRISES</span></div>
        </div>
      </section>

      <section className="fabric section" id="fabric">
        <div className="shell fabric-layout">
          <div className="fabric-visual">
            <div className="fabric-photo" role="img" aria-label="Close-up of flowing champagne Modal Satin fabric" />
            <span className="vertical-note">A TOUCH THAT SPEAKS FOR ITSELF</span>
            <span className="fabric-stamp">01 / 01</span>
          </div>
          <div className="fabric-content">
            <p className="eyebrow">FLAGSHIP FABRIC · 01</p>
            <h2>Modal<br /><em>Satin</em></h2>
            <p className="fabric-tagline">Engineered for a softer standard.</p>
            <p className="paragraph">Premium Modal Satin, thoughtfully presented for exceptional softness, fluid drape, elegant sheen and consistent performance — manufactured for brands and businesses that demand better fabric.</p>
            <a className="dark-button" href="#contact">ENQUIRE ABOUT MODAL SATIN <ArrowUpRight size={16} /></a>
            <div className="spec-list">
              {specs.map(([key, value]) => (
                <div className="spec-row" key={key}><span>{key}</span><strong>{value}</strong></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="qualities section" id="qualities">
        <div className="shell">
          <div className="section-heading">
            <div><p className="eyebrow">THE MODAL SATIN FEEL</p><h2>Made to be felt.<br /><em>Made to move.</em></h2></div>
            <p>Thoughtful fabric character, from the first touch to the finished piece.</p>
          </div>
          <div className="quality-grid">
            {qualities.map(({ icon: Icon, title, text }, index) => (
              <article className="quality-card" key={title}>
                <span className="quality-number">0{index + 1}</span>
                <Icon size={25} strokeWidth={1.2} />
                <h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="applications section" id="applications">
        <div className="shell">
          <div className="section-heading applications-heading">
            <div><p className="eyebrow">APPLICATIONS</p><h2>One fabric.<br /><em>Many expressions.</em></h2></div>
            <p>From fashion to comfort-led essentials, Modal Satin brings a refined finish to a range of applications.</p>
          </div>
          <div className="application-grid">
            {applications.map((item) => (
              <article className="application-card" key={item.no}>
                <div className="application-image" style={{ backgroundImage: `url("${item.image}")`, backgroundPosition: item.position }}>
                  <span>{item.no}</span><h3>{item.title}</h3>
                </div>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="process section" id="process">
        <div className="shell process-layout">
          <div className="process-copy">
            <p className="eyebrow">OUR APPROACH</p>
            <h2>Good fabric is<br />never <em>an accident.</em></h2>
            <p>From understanding the requirement to delivering fabric for your business, we value clear communication, careful attention and consistency at every stage.</p>
            <a className="under-link" href="#contact">LET'S DISCUSS YOUR REQUIREMENTS <ArrowUpRight size={15} /></a>
          </div>
          <div className="process-steps">
            <div className="process-step"><span>01</span><div><h3>Understand</h3><p>We begin with your application, quantity and fabric requirements.</p></div><Scissors size={20} /></div>
            <div className="process-step"><span>02</span><div><h3>Develop</h3><p>We align on the fabric details and the finish your product calls for.</p></div><Layers3 size={20} /></div>
            <div className="process-step"><span>03</span><div><h3>Supply</h3><p>We coordinate your business enquiry with a focus on dependable supply.</p></div><PackageCheck size={20} /></div>
          </div>
        </div>
      </section>

      <section className="closing-banner">
        <div className="closing-bg" />
        <div className="closing-inner"><p className="eyebrow">A SOFTER STANDARD STARTS HERE</p><h2>Let your next<br /><em>creation begin.</em></h2><a className="light-button" href="#contact">TALK TO OUR TEAM <ArrowUpRight size={16} /></a></div>
      </section>

      <section className="contact section" id="contact">
        <div className="shell contact-layout">
          <div className="contact-copy">
            <p className="eyebrow">CONTACT DEEKSHA ENTERPRISES</p>
            <h2>Let's make<br />something <em>better.</em></h2>
            <p>Have a requirement for Modal Satin? Share a few details and our team will connect with you.</p>
            <div className="contact-detail"><span className="detail-line" />BULK ENQUIRIES · BUSINESS PARTNERSHIPS · FABRIC REQUIREMENTS</div>
          </div>
          <form className="quote-form" onSubmit={submitQuote}>
            <div className="form-heading"><strong>REQUEST A QUOTE</strong><span>WE'RE HERE TO HELP</span></div>
            {sent ? (
              <div className="success-message"><span><Check size={18} /></span><div><strong>Thank you for reaching out.</strong><p>Your enquiry has been received. Our team will be in touch.</p></div></div>
            ) : (
              <>
                <label>Name<input name="name" placeholder="Your full name" required /></label>
                <div className="form-two"><label>Company<input name="company" placeholder="Business name" /></label><label>Phone<input name="phone" type="tel" placeholder="+91" required /></label></div>
                <label>Email<input name="email" type="email" placeholder="you@company.com" required /></label>
                <label>Enquiry type<select name="interest" defaultValue="Modal Satin"><option>Modal Satin</option><option>Bulk fabric supply</option><option>Custom fabric requirement</option><option>Other business enquiry</option></select></label>
                <label>Tell us about your requirement<textarea name="message" rows={3} placeholder="Quantity, application, specifications or questions..." /></label>
                {error && <p className="form-error">{error}</p>}
                <button className="dark-button submit-button" type="submit" disabled={loading}>{loading ? "SENDING..." : "SEND ENQUIRY"} <ArrowUpRight size={16} /></button>
                <small className="privacy-note">Your information will only be used to respond to your enquiry.</small>
              </>
            )}
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="shell footer-main">
          <a className="wordmark footer-wordmark" href="#home"><span className="wordmark-symbol">D</span><span>DEEKSHA <small>ENTERPRISES</small></span></a>
          <p>FABRIC WITH A SOFTER POINT OF VIEW.</p>
          <a href="#home" className="back-top">BACK TO TOP ↑</a>
        </div>
        <div className="shell footer-bottom"><span>© {new Date().getFullYear()} DEEKSHA ENTERPRISES</span><span>MODAL SATIN · TEXTILE MANUFACTURING</span><span>CRAFTED WITH CARE</span></div>
      </footer>
    </main>
  );
}
