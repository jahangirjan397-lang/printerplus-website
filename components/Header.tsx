import Link from "next/link";
import { byCategory } from "@/lib/products";
import { site } from "@/lib/site";

// Pure HTML/CSS navigation: <details> for mobile + :focus-within dropdowns. No JavaScript shipped.
export default function Header() {
  const styles = byCategory("style");
  const industries = byCategory("industry");
  const printing = byCategory("printing");
  return (
    <>
      <div className="topbar">
        <div className="wrap topbar-in">
          <span><b>Own factory</b> · Design support · Shipping across the USA</span>
          <a href={site.phoneHref} className="topbar-phone">{site.phone}</a>
        </div>
      </div>
      <header className="hdr">
        <div className="wrap hdr-in">
          <Link href="/" className="logo" aria-label={`${site.name} home`}>
            <span className="logo-mark" aria-hidden>P+</span>
            <span className="logo-text">Printer Plus<small>Packaging</small></span>
          </Link>

          <nav className="nav" aria-label="Main">
            <div className="nav-item">
              <Link href="/box-styles/">Box Styles</Link>
              <div className="dd dd-cols">
                {styles.map((p) => (
                  <Link key={p.slug} href={`/${p.slug}/`}>{p.name}</Link>
                ))}
              </div>
            </div>
            <div className="nav-item">
              <Link href="/industries/">Industries</Link>
              <div className="dd dd-cols">
                {industries.map((p) => (
                  <Link key={p.slug} href={`/${p.slug}/`}>{p.name}</Link>
                ))}
              </div>
            </div>
            {printing.map((p) => (
              <div className="nav-item" key={p.slug}>
                <Link href={`/${p.slug}/`}>{p.name}</Link>
              </div>
            ))}
            <div className="nav-item">
              <Link href="/guides/">Resources</Link>
              <div className="dd">
                <Link href="/guides/">Packaging Guides</Link>
                <Link href="/tools/box-size-calculator/">Box Size Calculator</Link>
                <Link href="/tools/box-finder/">Box Finder</Link>
                <Link href="/guides/packaging-artwork-checklist/">Artwork Checklist</Link>
              </div>
            </div>
            <div className="nav-item"><Link href="/about-us/">About</Link></div>
            <div className="nav-item"><Link href="/contact-us/">Contact</Link></div>
          </nav>

          <Link href="/get-a-quote/" className="btn btn-primary hdr-cta">Get a Free Quote</Link>

          <details className="mnav">
            <summary aria-label="Open menu"><span /><span /><span /></summary>
            <div className="mnav-panel">
              <p className="mnav-h">Box Styles</p>
              {styles.map((p) => <Link key={p.slug} href={`/${p.slug}/`}>{p.name}</Link>)}
              <p className="mnav-h">Industries</p>
              {industries.map((p) => <Link key={p.slug} href={`/${p.slug}/`}>{p.name}</Link>)}
              <p className="mnav-h">Resources</p>
              <Link href="/guides/">Packaging Guides</Link>
              <Link href="/tools/box-size-calculator/">Box Size Calculator</Link>
              <Link href="/tools/box-finder/">Box Finder</Link>
              <p className="mnav-h">More</p>
              {printing.map((p) => <Link key={p.slug} href={`/${p.slug}/`}>{p.name}</Link>)}
              <Link href="/about-us/">About Us</Link>
              <Link href="/contact-us/">Contact</Link>
              <Link href="/get-a-quote/" className="btn btn-primary">Get a Free Quote</Link>
            </div>
          </details>
        </div>
      </header>
    </>
  );
}
