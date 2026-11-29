import type { Metadata } from "next";
import { ProductCard, CtaBand } from "@/components/Bits";
import { byCategory } from "@/lib/products";

export const metadata: Metadata = {
  title: "All Custom Packaging Boxes & Printing Products",
  description:
    "Browse every custom box style and industry packaging we make — mailer, rigid, kraft, tuck end, display, shipping boxes, labels and more.",
  alternates: { canonical: "/products/" },
};

export default function Products() {
  return (
    <>
      <section className="page-hero on-dark">
        <div className="wrap">
          <p className="eyebrow">Our products</p>
          <h1>Custom packaging for every product</h1>
          <p>Pick a box style or browse by industry. Every box is made to your exact size and printed in our own factory.</p>
        </div>
      </section>
      <section className="section" id="styles">
        <div className="wrap">
          <div className="section-head"><div><p className="eyebrow">Box styles</p><h2>Shop by box style</h2></div></div>
          <div className="grid">{byCategory("style").map((p) => <ProductCard key={p.slug} p={p} />)}</div>
        </div>
      </section>
      <section className="section section-alt" id="industries">
        <div className="wrap">
          <div className="section-head"><div><p className="eyebrow">Industries</p><h2>Shop by industry</h2></div></div>
          <div className="grid">
            {[...byCategory("industry"), ...byCategory("printing")].map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
