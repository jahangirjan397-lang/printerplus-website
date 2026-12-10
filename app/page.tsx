import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard, Faq, faqSchema, JsonLd, CtaBand } from "@/components/Bits";
import { byCategory, products } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const homeFaqs = [
  { q: "What is the minimum order for custom boxes?", a: `Our custom boxes start from ${site.minOrder}. Because we print in our own factory, short runs stay practical, and the unit price drops as your quantity goes up.` },
  { q: "How long does custom packaging take?", a: `Production takes ${site.turnaround} after you approve your design, plus shipping time. Tell us your deadline when you request a quote.` },
  { q: "Do you help with packaging design?", a: "Yes. Our team helps size the box to your product, checks your artwork and sends a digital proof for your approval before anything is printed." },
  { q: "Can I get a sample before placing a bulk order?", a: "Yes. We can produce a physical sample of your exact box — structure, print and finish — so you can test fit and quality before committing to a full run." },
  { q: "Which box is best for shipping e-commerce orders?", a: "For most online brands a corrugated mailer box is the best balance of protection, presentation and cost. Heavier products are better in a custom printed shipping box (RSC)." },
  { q: "Are your boxes eco-friendly?", a: "Our paperboard and corrugated boxes are recyclable, and we offer kraft stocks, soy-based inks and plastic-free finishes for brands that want a lower-impact package." },
];

const icons = [
  <svg key="f" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M5 21V9l5 3V9l5 3V5h4v16" /></svg>,
  <svg key="d" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><circle cx="11" cy="11" r="2" /></svg>,
  <svg key="t" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z" /><circle cx="7" cy="7" r="1.5" /></svg>,
  <svg key="s" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>,
];

const industriesMarquee = ["Cosmetics", "Skincare", "Candles", "Bakery", "Apparel", "Subscription Boxes", "Jewelry", "Supplements", "Soap", "Coffee & Tea", "E-commerce", "Corporate Gifts"];

export default function Home() {
  const styles = byCategory("style");
  const industries = [...byCategory("industry"), ...byCategory("printing")];

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url }} />
      <JsonLd data={faqSchema(homeFaqs)} />

      {/* ───── HERO ───── */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="enter">
            <p className="eyebrow">Custom packaging · Own factory</p>
            <h1>
              Custom Boxes{" "}
              <span className="mark">
                with Your Logo
                <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden><path d="M3 14 C 80 4, 200 2, 297 10" /></svg>
              </span>
            </h1>
            <p className="hero-lede">
              Mailer, rigid, kraft, display and shipping boxes — designed with you, printed in our own factory and
              delivered across the USA. You approve a proof before anything is printed.
            </p>
            <div className="hero-ctas">
              <Link href="/get-a-quote/" className="btn btn-primary btn-lg">Get a Free Quote <span className="arr">→</span></Link>
              <Link href="/products/" className="btn btn-ghost btn-lg">Explore Boxes</Link>
            </div>
            <ul className="hero-proof">
              <li>From {site.minOrder}</li>
              <li>{site.turnaround} after approval</li>
              <li>Ships across the USA</li>
            </ul>
          </div>

          <div className="stage" aria-hidden>
            <div className="stage-ring" />
            <div className="stage-ring r2 spin" />
            <div className="stage-shadow" />
            <div className="float">
              <div className="cube">
                <div className="face fr"><div className="brand">YOUR LOGO<small>HERE</small></div></div>
                <div className="face bk"><div className="brand">YOUR LOGO<small>HERE</small></div></div>
                <div className="face rt"><div className="brand" style={{ fontSize: "0.9em" }}>P+</div></div>
                <div className="face lf"><div className="brand" style={{ fontSize: "0.9em" }}>P+</div></div>
                <div className="face tp"><div className="seal">P+</div></div>
                <div className="face bt" />
              </div>
            </div>
            <div className="chip c1"><i>★</i><div>Gold foil stamping<small>Premium finish</small></div></div>
            <div className="chip c2"><i>✓</i><div>Proof approved<small>Before anything is printed</small></div></div>
            <div className="chip c3"><i>⬢</i><div>Made in our factory<small>Quality you can trust</small></div></div>
          </div>
        </div>
      </section>

      {/* ───── MARQUEE ───── */}
      <div className="marquee" aria-label="Industries we serve">
        <div className="marquee-track">
          {[...industriesMarquee, ...industriesMarquee].map((t, i) => <span key={i} aria-hidden={i >= industriesMarquee.length}>{t}</span>)}
        </div>
      </div>

      {/* ───── USPs ───── */}
      <section className="section-tight">
        <div className="wrap usp-grid">
          {site.usps.map((u, i) => (
            <div className="usp-item reveal" key={u.title} style={{ "--d": i } as React.CSSProperties}>
              <div className="usp-ico">{icons[i]}</div>
              <h3>{u.title}</h3>
              <p>{u.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───── STYLES ───── */}
      <section className="section section-alt" id="styles">
        <div className="wrap">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">Shop by box style</p>
              <h2>Every structure, built to <span className="gold">your exact size</span></h2>
            </div>
            <p>Choose a proven box style and we&apos;ll engineer it around your product — no stock sizes, no wasted space, no extra void fill.</p>
          </div>
          <div className="grid">
            {styles.map((p, i) => <ProductCard key={p.slug} p={p} i={i} />)}
          </div>
        </div>
      </section>

      {/* ───── STATS ───── */}
      <section className="stats">
        <div className="wrap stats-grid reveal">
          <div className="stat"><b data-count={products.length} data-suffix="+">{products.length}+</b><span>Box styles &amp; industries</span></div>
          <div className="stat"><b data-count="100">100</b><span>Units minimum order</span></div>
          <div className="stat"><b data-count="8">8</b><span>Premium finishing options</span></div>
          <div className="stat"><b data-count="100" data-suffix="%">100%</b><span>Proof approved before print</span></div>
        </div>
      </section>

      {/* ───── PROCESS ───── */}
      <section className="section process on-dark">
        <div className="wrap">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">How it works</p>
              <h2>From idea to doorstep in <span className="gold">four steps</span></h2>
            </div>
            <p>A simple, transparent process — you see and approve everything before a single sheet is printed.</p>
          </div>
          <div className="steps reveal">
            {[
              ["Request a quote", "Tell us the box style, size and quantity. We reply with a clear, itemised price."],
              ["Size & artwork", "We confirm the box size, check your artwork and send a digital proof for approval."],
              ["Print in our factory", "Your boxes are printed, finished, die-cut and quality-checked on our own production line."],
              ["Delivered to you", "Packed flat and shipped to your door anywhere in the United States, with tracking."],
            ].map(([t, d], i) => (
              <div className="step" key={t}>
                <div className="step-num">0{i + 1}</div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── INDUSTRIES ───── */}
      <section className="section" id="industries">
        <div className="wrap">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">Shop by industry</p>
              <h2>Packaging made for <span className="gold">what you sell</span></h2>
            </div>
            <p>Beauty, candles, food, apparel or retail — each category has its own rules for protection, compliance and shelf appeal. We know them.</p>
          </div>
          <div className="grid">
            {industries.map((p, i) => <ProductCard key={p.slug} p={p} i={i} />)}
          </div>
        </div>
      </section>

      {/* ───── FACTORY ───── */}
      <section className="section section-alt">
        <div className="wrap split">
          <div className="reveal">
            <p className="eyebrow">Why brands choose us</p>
            <h2>We own the presses. <span className="gold">That changes everything.</span></h2>
            <p className="muted">
              Many packaging websites are brokers that pass your order to whoever is cheapest that week. We run our own
              printing and converting factory, backed by a trusted partner network for specialty work — so you deal with
              the people who actually make your boxes.
            </p>
            <ul className="checks">
              <li><strong>Consistent quality</strong><span>The same press, the same color profile, the same team on every reorder.</span></li>
              <li><strong>Honest lead times</strong><span>We schedule our own production, so the date we promise is the date we ship.</span></li>
              <li><strong>Factory pricing</strong><span>No middleman markup — better unit prices, especially on larger runs.</span></li>
              <li><strong>Real samples</strong><span>Need to feel it first? We can run a physical sample of your exact box.</span></li>
            </ul>
            <Link href="/about-us/" className="btn btn-primary">About our factory <span className="arr">→</span></Link>
          </div>
          <div className="factory-card on-dark reveal" style={{ "--d": 2 } as React.CSSProperties}>
            <p className="eyebrow">Quality checked</p>
            <h3>Every box is checked against your approved proof</h3>
            <p>Color, registration, cut accuracy and glue lines are inspected before anything is packed and shipped.</p>
            <div className="fc-list">
              <div><b>Pantone</b><span>Exact brand color matching</span></div>
              <div><b>Offset &amp; digital</b><span>Right press for every run</span></div>
              <div><b>Die-cutting</b><span>Precise custom shapes</span></div>
              <div><b>Hand finishing</b><span>Rigid boxes &amp; inserts</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── FINISHES ───── */}
      <section className="section">
        <div className="wrap">
          <div className="center-head reveal">
            <p className="eyebrow">Finishing options</p>
            <h2>The details customers <span className="gold">remember</span></h2>
            <p>Add texture, shine and depth. Mix finishes to make your logo literally stand out from the box.</p>
          </div>
          <div className="finishes">
            {[
              ["f-matte", "Matte lamination", "Smooth, modern, no glare"],
              ["f-gloss", "Gloss lamination", "Vivid color with shine"],
              ["f-soft", "Soft-touch", "Velvet feel in the hand"],
              ["f-foil", "Foil stamping", "Gold, silver, rose gold"],
              ["f-spot", "Spot UV", "Glossy highlights on matte"],
              ["f-emboss", "Emboss / deboss", "Raised or pressed logos"],
              ["f-holo", "Holographic", "Rainbow, eye-catching"],
              ["f-window", "Window cut-out", "Show the product inside"],
            ].map(([cls, t, d], i) => (
              <div className="finish reveal" key={t} style={{ "--d": i % 4 } as React.CSSProperties}>
                <i className={cls} aria-hidden />
                <strong>{t}</strong>
                <span>{d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── GUIDE / SEO CONTENT ───── */}
      <section className="section section-alt">
        <div className="wrap prose reveal">
          <p className="eyebrow">Buyer&apos;s guide</p>
          <h2>How to choose the right custom packaging box</h2>
          <p>
            The right box depends on three things: how the product travels, where it is sold and how you want the customer
            to feel when they open it. Start with protection. If the box goes straight into a carrier network, choose
            corrugated — a <Link href="/custom-mailer-boxes/">custom mailer box</Link> for presentation or a{" "}
            <Link href="/custom-shipping-boxes/">printed shipping box</Link> for heavier orders.
          </p>
          <p>
            If the product sits on a retail shelf, a paperboard <Link href="/custom-tuck-end-boxes/">tuck end box</Link>{" "}
            gives you six printable panels at a low unit cost, while a{" "}
            <Link href="/custom-display-boxes/">counter display box</Link> turns checkout space into sales. For luxury
            products, nothing beats the weight and feel of a <Link href="/custom-rigid-boxes/">rigid set-up box</Link> with
            a foil-stamped logo.
          </p>
          <p>
            Natural and organic brands often choose <Link href="/custom-kraft-boxes/">kraft boxes</Link> with a one-color
            print, which look intentional, cost less and are widely recyclable across the United States. Beauty brands
            lean on <Link href="/custom-cosmetic-boxes/">cosmetic boxes</Link> with foil and soft-touch, while home
            fragrance brands need <Link href="/custom-candle-boxes/">candle boxes</Link> with inserts that protect glass.
          </p>
          <h3>What affects the price of custom boxes?</h3>
          <p>
            Five things drive unit price: quantity, box size, material, number of print colors and finishing. Quantity has
            the biggest effect — setup is shared across the run, so 1,000 boxes cost far less per unit than 100. Choosing a
            standard board thickness and keeping special finishes to the logo area are the easiest ways to stay on budget
            without losing the premium feel.
          </p>
          <p>
            Not sure where to start? Send us your product dimensions and we&apos;ll recommend the best structure for your
            budget.
          </p>
        </div>
      </section>

      {/* ───── PLAN YOUR BOX (tools + guides) ───── */}
      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">Plan before you order</p>
              <h2>Free tools and guides to <span className="gold">get it right first time</span></h2>
            </div>
            <p>Work out your box size, choose a style and prepare print-ready artwork before you ask for a quote.</p>
          </div>
          <div className="guide-list">
            <Link href="/tools/box-size-calculator/" className="guide-card reveal"><p className="eyebrow">Tool</p><h3>Box Size Calculator</h3><p>Product size in, inside and outside box dimensions out. Inches or mm.</p><span className="card-link">Open the tool <span>→</span></span></Link>
            <Link href="/tools/box-finder/" className="guide-card reveal" style={{ "--d": 1 } as React.CSSProperties}><p className="eyebrow">Tool</p><h3>Box Finder</h3><p>Four quick questions to find the box style that fits your product and budget.</p><span className="card-link">Find my box <span>→</span></span></Link>
            <Link href="/guides/" className="guide-card reveal" style={{ "--d": 2 } as React.CSSProperties}><p className="eyebrow">Guides</p><h3>Packaging guides</h3><p>Materials, finishes, colour and artwork, explained in plain English.</p><span className="card-link">Read the guides <span>→</span></span></Link>
          </div>
        </div>
      </section>

      {/* ───── FAQ ───── */}
      <section className="section">
        <div className="wrap">
          <div className="center-head reveal">
            <p className="eyebrow">FAQ</p>
            <h2>Questions, <span className="gold">answered</span></h2>
          </div>
          <div className="reveal"><Faq items={homeFaqs} /></div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
