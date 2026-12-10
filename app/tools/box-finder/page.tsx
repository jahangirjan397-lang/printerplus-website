import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, CtaBand, JsonLd } from "@/components/Bits";
import BoxFinder from "@/components/tools/BoxFinder";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Box Finder: Which Custom Box Style Do I Need? | Printer Plus Packaging" },
  description: "Answer four quick questions and get the custom box styles that best fit your product, how it ships and your budget.",
  alternates: { canonical: "/tools/box-finder/" },
};

export default function BoxFinderPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Box Finder",
          url: `${site.url}/tools/box-finder/`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          publisher: { "@type": "Organization", name: site.name },
        }}
      />
      <div className="p-top"><div className="wrap">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Tools", href: "/tools/" }, { name: "Box Finder", href: "/tools/box-finder/" }]} />
        <div className="tool-grid" style={{ paddingBlock: "18px 64px" }}>
          <div>
            <p className="eyebrow">Free tool</p>
            <h1>Which box do I need?</h1>
            <p className="p-lede">Answer four quick questions and we'll suggest the box styles that fit your product best.</p>
            <BoxFinder />
          </div>
          <aside className="prose">
            <h2>How it works</h2>
            <ul>
              <li>No sign-up, nothing is stored or sent.</li>
              <li>Results are a starting point; we confirm every size on your proof.</li>
              <li>Need help? Send us your product and we&apos;ll recommend a box.</li>
            </ul>
            <p>Want the detail? Read the <Link href="/guides/packaging-materials-guide/">packaging materials guide</Link>.</p>
            <p><Link href="/get-a-quote/" className="btn btn-primary">Get a quote <span className="arr">→</span></Link></p>
          </aside>
        </div>
      </div></div>
      <CtaBand />
    </>
  );
}
