import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Thank You — Quote Received", robots: { index: false, follow: false } };

export default function ThankYou() {
  return (
    <section className="section">
      <div className="wrap prose" style={{ textAlign: "center", margin: "0 auto" }}>
        <p className="eyebrow">Request received</p>
        <h1>Thank you! Your quote is on its way.</h1>
        <p className="muted">Our packaging team will reply within one business day. Check your inbox (and spam folder) for an email from us.</p>
        <p><Link href="/products/" className="btn btn-primary">Keep browsing</Link></p>
      </div>
    </section>
  );
}
