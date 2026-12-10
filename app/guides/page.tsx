import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, CtaBand } from "@/components/Bits";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Packaging Guides: Sizes, Materials, Finishes & Artwork",
  description:
    "Free custom packaging guides: how to measure a box, packaging materials, print finishes, CMYK vs Pantone and a print-ready artwork checklist.",
  alternates: { canonical: "/guides/" },
};

export default function GuidesHub() {
  return (
    <>
      <section className="page-hero on-dark">
        <div className="wrap">
          <p className="eyebrow">Guides</p>
          <h1>Custom packaging guides</h1>
          <p>Plain-English answers to the questions buyers ask most: sizes, materials, finishes, colour and artwork.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Guides", href: "/guides/" }]} />
          <div className="guide-list" style={{ marginTop: 28 }}>
            {guides.map((g) => (
              <Link key={g.slug} href={`/guides/${g.slug}/`} className="guide-card">
                <p className="eyebrow">{g.readMins} min read</p>
                <h3>{g.title}</h3>
                <p>{g.excerpt}</p>
                <span className="card-link">Read the guide <span>→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
