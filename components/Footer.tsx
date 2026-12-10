import Link from "next/link";
import { byCategory } from "@/lib/products";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div>
          <Link href="/" className="logo logo-light">
            <span className="logo-mark" aria-hidden>P+</span>
            <span className="logo-text">Printer Plus<small>Packaging</small></span>
          </Link>
          <p className="ftr-about">{site.tagline}</p>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <br />
            <a href={site.phoneHref}>{site.phone}</a>
            <br />
            <span className="muted">{site.hours}</span>
            {site.address && (<><br /><span className="muted">{site.address}</span></>)}
          </p>
        </div>
        <div>
          <p className="ftr-h">Box Styles</p>
          {byCategory("style").map((p) => <Link key={p.slug} href={`/${p.slug}/`}>{p.name}</Link>)}
        </div>
        <div>
          <p className="ftr-h">Industries</p>
          {byCategory("industry").map((p) => <Link key={p.slug} href={`/${p.slug}/`}>{p.name}</Link>)}
          {byCategory("printing").map((p) => <Link key={p.slug} href={`/${p.slug}/`}>{p.name}</Link>)}
        </div>
        <div>
          <p className="ftr-h">Resources</p>
          <Link href="/guides/">Packaging Guides</Link>
          <Link href="/tools/box-size-calculator/">Box Size Calculator</Link>
          <Link href="/tools/box-finder/">Box Finder</Link>
          <p className="ftr-h" style={{ marginTop: 18 }}>Company</p>
          <Link href="/about-us/">About Us</Link>
          <Link href="/contact-us/">Contact Us</Link>
          <Link href="/get-a-quote/">Get a Quote</Link>
          <Link href="/products/">All Products</Link>
          <Link href="/box-styles/">Box Styles</Link>
          <Link href="/industries/">Industries</Link>
          <Link href="/privacy-policy/">Privacy Policy</Link>
          <Link href="/terms-and-conditions/">Terms &amp; Conditions</Link>
        </div>
      </div>
      <div className="wrap ftr-bottom">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
