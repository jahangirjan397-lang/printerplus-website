import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BoxArt from "@/components/BoxArt";
import QuoteForm from "@/components/QuoteForm";
import { Breadcrumbs, CtaBand, Faq, faqSchema, JsonLd, ProductCard } from "@/components/Bits";
import { getProduct, products } from "@/lib/products";
import { site } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: { absolute: p.metaTitle },
    description: p.metaDescription,
    alternates: { canonical: `/${p.slug}/` },
    openGraph: { title: p.metaTitle, description: p.metaDescription, url: `/${p.slug}/` },
  };
}

const catLabel = { style: "Box Styles", industry: "Industries", printing: "Printing" } as const;
const catHref = { style: "/box-styles/", industry: "/industries/", printing: "/products/" } as const;

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const related = p.related.map(getProduct).filter(Boolean) as typeof products;
  const url = `${site.url}/${p.slug}/`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.h1,
          description: p.metaDescription,
          url,
          brand: { "@type": "Brand", name: site.name },
          category: "Custom Packaging",
        }}
      />
      <JsonLd data={faqSchema(p.faqs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: catLabel[p.category], item: `${site.url}${catHref[p.category]}` },
            { "@type": "ListItem", position: 3, name: p.h1, item: url },
          ],
        }}
      />

      <div className="p-top"><div className="wrap">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: catLabel[p.category], href: catHref[p.category] },
            { name: p.name, href: `/${p.slug}/` },
          ]}
        />
        <div className="p-hero">
          <div className="enter">
            <p className="eyebrow" style={{ marginTop: 18 }}>{catLabel[p.category]}</p>
            <h1>{p.h1}</h1>
            <p className="p-lede">{p.intro[0]}</p>
            <div className={`p-art tone-${p.tone}`}>
              <BoxArt shape={p.shape} tone={p.tone} label={p.h1} />
            </div>
            <ul className="p-chips">
              <li>From {site.minOrder}</li>
              <li>{site.turnaround} after approval</li>
              <li>Own factory</li>
              <li>Ships across the USA</li>
            </ul>
            <p>{p.intro[1]}</p>
          </div>
          <aside className="p-side" id="quote">
            <h2>Request a price</h2>
            <p>Tell us the size and quantity — we&apos;ll reply with pricing and options.</p>
            <QuoteForm product={p.slug} compact />
          </aside>
        </div>
      </div></div>

      <section className="section section-alt">
        <div className="wrap p-body">
          <div>
            <div className="section-head reveal">
              <div>
                <p className="eyebrow">Why choose them</p>
                <h2>Why brands choose our {p.name.toLowerCase()}</h2>
              </div>
            </div>
            <div className="highlights">
              {p.highlights.map((h, i) => (
                <div className="hl reveal" key={h.title} style={{ "--d": i } as React.CSSProperties}>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2>Best for</h2>
            <ul className="bestfor">
              {p.bestFor.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>

          <div>
            <h2>{p.name} specifications</h2>
            <table className="specs">
              <tbody>
                {p.specs.map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {p.compare && (
            <div>
              <h2>{p.compare.title}</h2>
              <div className="table-scroll">
                <table className="specs compare">
                  <thead>
                    <tr>{p.compare.cols.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr>
                  </thead>
                  <tbody>
                    {p.compare.rows.map((r) => (
                      <tr key={r[0]}>
                        <th scope="row">{r[0]}</th>
                        {r.slice(1).map((c, i) => <td key={i}>{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {p.sections && p.sections.length > 0 && (
            <div className="prose">
              {p.sections.map((sec) => (
                <section key={sec.h}>
                  <h2>{sec.h}</h2>
                  {sec.body.map((t, i) => <p key={i}>{t}</p>)}
                  {sec.list && <ul>{sec.list.map((li) => <li key={li}>{li}</li>)}</ul>}
                </section>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">FAQ</p>
              <h2>{p.name}: frequently asked questions</h2>
            </div>
          </div>
          <div className="reveal"><Faq items={p.faqs} /></div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-alt">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <p className="eyebrow">You may also need</p>
                <h2>Related packaging</h2>
              </div>
            </div>
            <div className="grid">
              {related.map((r, i) => <ProductCard key={r.slug} p={r} i={i} />)}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
