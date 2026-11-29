import type { Metadata } from "next";
import QuoteForm from "@/components/QuoteForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Printer Plus Packaging for custom boxes, samples and quotes. Email, phone and quote form.",
  alternates: { canonical: "/contact-us/" },
};

export default function Contact() {
  return (
    <>
      <section className="page-hero on-dark">
        <div className="wrap">
          <p className="eyebrow">Contact</p>
          <h1>Talk to a packaging specialist</h1>
          <p>Questions about sizes, materials or pricing? We&apos;re happy to help.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap two-col">
          <div className="panel"><QuoteForm /></div>
          <div className="prose">
            <h2>Email</h2>
            <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
            <h2>Phone</h2>
            <p><a href={site.phoneHref}>{site.phone}</a><br /><span className="muted">{site.hours}</span></p>
            {site.address && (<><h2>Address</h2><p>{site.address}</p></>)}
          </div>
        </div>
      </section>
    </>
  );
}
