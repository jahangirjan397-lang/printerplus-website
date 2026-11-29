import type { Metadata } from "next";
import QuoteForm from "@/components/QuoteForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get a Free Custom Packaging Quote",
  description:
    "Request a free, no-obligation quote for custom printed boxes. Tell us your size, quantity and style — we reply with pricing and options.",
  alternates: { canonical: "/get-a-quote/" },
};

export default function Quote() {
  return (
    <>
      <section className="page-hero on-dark">
        <div className="wrap">
          <p className="eyebrow">Request a quote</p>
          <h1>Get your custom packaging quote</h1>
          <p>Share a few details and our packaging team will reply within one business day with pricing and options.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap two-col">
          <div className="panel"><QuoteForm /></div>
          <div className="prose">
            <h2>What happens next?</h2>
            <ol>
              <li><strong>We review your request</strong> and may ask a quick question about material or finish.</li>
              <li><strong>You receive a clear price</strong> for your quantity and options.</li>
              <li><strong>We send a digital proof</strong> with your artwork placed on the box.</li>
              <li><strong>You approve</strong> and we start production in our factory.</li>
            </ol>
            <h2>Prefer to talk?</h2>
            <p>
              Email <a href={`mailto:${site.email}`}>{site.email}</a> or call <a href={site.phoneHref}>{site.phone}</a>, {site.hours}.
            </p>
            <p className="muted">Have artwork ready? Reply to our quote email with your logo or design files (AI, PDF, PNG or SVG).</p>
          </div>
        </div>
      </section>
    </>
  );
}
