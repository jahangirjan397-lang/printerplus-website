import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, CtaBand, Faq, faqSchema, JsonLd, ProductCard } from "@/components/Bits";
import { getGuide, guides } from "@/lib/guides";
import { getProduct, type Product } from "@/lib/products";
import { site } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return {
    title: { absolute: `${g.metaTitle} | ${site.name}` },
    description: g.metaDescription,
    alternates: { canonical: `/guides/${g.slug}/` },
    openGraph: { type: "article", title: g.metaTitle, description: g.metaDescription, url: `/guides/${g.slug}/` },
  };
}

const fmt = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const url = `${site.url}/guides/${g.slug}/`;
  const related = g.related.map(getProduct).filter(Boolean) as Product[];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.title,
          description: g.metaDescription,
          dateModified: g.updated,
          datePublished: g.updated,
          mainEntityOfPage: url,
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/icon.svg` } },
        }}
      />
      <JsonLd data={faqSchema(g.faqs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "Guides", item: `${site.url}/guides/` },
            { "@type": "ListItem", position: 3, name: g.title, item: url },
          ],
        }}
      />

      <article>
        <div className="p-top"><div className="wrap">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Guides", href: "/guides/" }, { name: g.title, href: `/guides/${g.slug}/` }]} />
          <div className="prose" style={{ paddingBlock: "18px 8px" }}>
            <p className="eyebrow">Guide</p>
            <h1>{g.title}</h1>
            <p className="p-lede">{g.excerpt}</p>
            <p className="guide-meta">
              Updated <time dateTime={g.updated}>{fmt(g.updated)}</time> · {g.readMins} min read · {site.name}
            </p>
            <nav className="toc" aria-label="On this page">
              <p>On this page</p>
              <ol>{g.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.h}</a></li>)}</ol>
            </nav>
          </div>
        </div></div>

        <section className="section" style={{ paddingTop: 24 }}>
          <div className="wrap prose">
            {g.sections.map((s) => (
              <section key={s.id} id={s.id}>
                <h2>{s.h}</h2>
                {s.body.map((t, i) => <p key={i}>{t}</p>)}
                {s.list && <ul>{s.list.map((li) => <li key={li}>{li}</li>)}</ul>}
                {s.table && (
                  <div className="table-scroll">
                    <table className="specs compare">
                      <thead><tr>{s.table.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
                      <tbody>
                        {s.table.rows.map((r) => (
                          <tr key={r[0]}>
                            <th scope="row">{r[0]}</th>
                            {r.slice(1).map((c, i) => <td key={i}>{c}</td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
            {g.tool && (
              <p style={{ marginTop: 32 }}>
                <Link href={g.tool.href} className="btn btn-primary">Try the {g.tool.label} <span className="arr">→</span></Link>
              </p>
            )}
            <h2>Frequently asked questions</h2>
            <Faq items={g.faqs} />
          </div>
        </section>
      </article>

      {related.length > 0 && (
        <section className="section section-alt">
          <div className="wrap">
            <div className="section-head"><div><p className="eyebrow">Related packaging</p><h2>Boxes mentioned in this guide</h2></div></div>
            <div className="grid">{related.map((p, i) => <ProductCard key={p.slug} p={p} i={i} />)}</div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
