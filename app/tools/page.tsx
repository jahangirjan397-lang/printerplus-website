import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, CtaBand } from "@/components/Bits";

export const metadata: Metadata = {
  title: "Free Packaging Tools",
  description: "Free custom packaging tools: a box size calculator for inside and outside dimensions, and a box finder to choose the right box style.",
  alternates: { canonical: "/tools/" },
};

const tools = [
  { href: "/tools/box-size-calculator/", t: "Box Size Calculator", d: "Turn your product size into recommended inside and outside box dimensions, in inches or mm." },
  { href: "/tools/box-finder/", t: "Box Finder", d: "Four quick questions to find the box style that fits your product, shipping and budget." },
];

export default function ToolsHub() {
  return (
    <>
      <section className="page-hero on-dark">
        <div className="wrap">
          <p className="eyebrow">Free tools</p>
          <h1>Packaging tools</h1>
          <p>Quick, free tools to plan your custom box before you request a quote. No sign-up required.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Tools", href: "/tools/" }]} />
          <div className="guide-list" style={{ marginTop: 28 }}>
            {tools.map((x) => (
              <Link key={x.href} href={x.href} className="guide-card">
                <h3>{x.t}</h3>
                <p>{x.d}</p>
                <span className="card-link">Open the tool <span>→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
