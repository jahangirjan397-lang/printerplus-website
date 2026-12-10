import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, CtaBand, JsonLd } from "@/components/Bits";
import SizeCalc from "@/components/tools/SizeCalc";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Box Size Calculator: Inside & Outside Box Dimensions | Printer Plus Packaging" },
  description: "Free box size calculator. Enter your product size to get recommended inside and outside box dimensions in inches or millimetres.",
  alternates: { canonical: "/tools/box-size-calculator/" },
};

export default function SizeCalcPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Box Size Calculator",
          url: `${site.url}/tools/box-size-calculator/`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          publisher: { "@type": "Organization", name: site.name },
        }}
      />
      <div className="p-top"><div className="wrap">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Tools", href: "/tools/" }, { name: "Box Size Calculator", href: "/tools/box-size-calculator/" }]} />
        <div className="tool-grid" style={{ paddingBlock: "18px 64px" }}>
          <div>
            <p className="eyebrow">Free tool</p>
            <h1>Box Size Calculator</h1>
            <p className="p-lede">Enter your product size and material. We'll suggest inside and outside box dimensions in inches or millimetres.</p>
            <SizeCalc />
          </div>
          <aside className="prose">
            <h2>How it works</h2>
            <ul>
              <li>No sign-up, nothing is stored or sent.</li>
              <li>Results are a starting point; we confirm every size on your proof.</li>
              <li>Need help? Send us your product and we&apos;ll recommend a box.</li>
            </ul>
            <p>New to box sizes? Read <Link href="/guides/how-to-measure-a-box/">how to measure a box</Link>.</p>
            <p><Link href="/get-a-quote/" className="btn btn-primary">Get a quote <span className="arr">→</span></Link></p>
          </aside>
        </div>
      </div></div>
      <CtaBand />
    </>
  );
}
