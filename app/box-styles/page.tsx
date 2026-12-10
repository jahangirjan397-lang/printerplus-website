import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, CtaBand, ProductCard, JsonLd } from "@/components/Bits";
import { byCategory } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Custom Box Styles",
  description: "Every custom box style we make: mailer, rigid, two-piece, magnetic, drawer, sleeve, tuck end, auto-lock, gable, hexagon, tube, window, pillow, display and shipping boxes.",
  alternates: { canonical: "/box-styles/" },
};

export default function BoxStylesHub() {
  const items = byCategory("style");
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Custom Box Styles",
          url: `${site.url}/box-styles/`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/${p.slug}/`, name: p.h1 })),
          },
        }}
      />
      <section className="page-hero on-dark">
        <div className="wrap">
          <p className="eyebrow">{items.length} options</p>
          <h1>Custom box styles, made to your size</h1>
          <p>Choose the structure first, then the material and finish. Every style below is made to your exact dimensions in our own factory, from 100 units.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Custom Box Styles", href: "/box-styles/" }]} />
          <div className="grid" style={{ marginTop: 28 }}>
            {items.map((p, i) => <ProductCard key={p.slug} p={p} i={i} />)}
          </div>
          <p className="hub-intro" style={{ marginTop: 40 }}>
            Not sure which to choose? Answer four questions in our <Link href="/tools/box-finder/">Box Finder</Link>, or read the{" "}
            <Link href="/guides/packaging-materials-guide/">packaging materials guide</Link>.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
