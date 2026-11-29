import Link from "next/link";
import BoxArt from "./BoxArt";
import type { Product } from "@/lib/products";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export const faqSchema = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export function ProductCard({ p, i = 0 }: { p: Product; i?: number }) {
  return (
    <Link href={`/${p.slug}/`} className="card reveal" style={{ "--d": i % 4 } as React.CSSProperties}>
      <div className={`card-art tone-${p.tone}`}>
        <BoxArt shape={p.shape} tone={p.tone} label={p.h1} />
      </div>
      <div className="card-body">
        <h3>{p.name}</h3>
        <p>{p.summary}</p>
        <span className="card-link">View options <span>→</span></span>
      </div>
    </Link>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      {items.map((c, i) => (
        <span key={c.href}>
          {i < items.length - 1 ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
          {i < items.length - 1 && <span aria-hidden> / </span>}
        </span>
      ))}
    </nav>
  );
}

export function CtaBand() {
  return (
    <section className="cta-band">
      <div className="wrap cta-in reveal">
        <div>
          <h2>Ready to design your custom packaging?</h2>
          <p>Send us your size and quantity — we&apos;ll reply with pricing and options.</p>
        </div>
        <Link href="/get-a-quote/" className="btn btn-gold btn-lg">Get a Free Quote <span className="arr">→</span></Link>
      </div>
    </section>
  );
}
