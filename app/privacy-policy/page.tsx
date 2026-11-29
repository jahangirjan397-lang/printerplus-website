import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy-policy/" } };

export default function Privacy() {
  return (
    <section className="section">
      <div className="wrap legal">
        {/* TODO: have this reviewed for your business before launch */}
        <h1>Privacy Policy</h1>
        <p>This policy explains how {site.name} (&quot;we&quot;, &quot;us&quot;) collects and uses information when you visit {site.url} or request a quote.</p>
        <h2>Information we collect</h2>
        <p>When you submit a quote or contact form we collect the details you provide, such as your name, email, phone number, company and project details. We may also collect basic usage data through analytics tools to improve the website.</p>
        <h2>How we use it</h2>
        <p>We use your information only to respond to your request, prepare quotes, fulfil orders and communicate with you about your project. We do not sell your personal information.</p>
        <h2>Sharing</h2>
        <p>We share information only with service providers who help us operate the business (for example email, hosting and shipping providers), and only as needed to serve you.</p>
        <h2>Your choices</h2>
        <p>You can ask us to access, correct or delete your personal information at any time by emailing <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </div>
    </section>
  );
}
