import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, CtaBand, ProductCard, JsonLd } from "@/components/Bits";
import { byCategory } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Custom Packaging by Industry",
  description: "Custom packaging by industry: cosmetics, candles, bakery, soap, apparel, jewelry, perfume, coffee and tea, chocolate, gifts, subscriptions, supplements, electronics and wine.",
  alternates: { canonical: "/industries/" },
};

export default function IndustriesHub() {
  const items = byCategory("industry");
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Custom Packaging by Industry",
          url: `${site.url}/industries/`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/${p.slug}/`, name: p.h1 })),
          },
        }}
      />
      <section className="page-hero on-dark">
        <div className="wrap">
          <p className="eyebrow">{items.length} options</p>
          <h1>Packaging made for what you sell</h1>
          <p>Each industry has its own needs: protecting glass, carrying weight, showing ingredients or creating a gift-worthy reveal. Start with your product category.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Custom Packaging by Industry", href: "/industries/" }]} />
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
