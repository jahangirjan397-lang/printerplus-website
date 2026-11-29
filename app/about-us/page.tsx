import type { Metadata } from "next";
import { CtaBand } from "@/components/Bits";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us — Our Packaging Factory",
  description:
    "Printer Plus Packaging prints custom boxes in our own factory, backed by a trusted partner network, for brands across the USA.",
  alternates: { canonical: "/about-us/" },
};

export default function About() {
  return (
    <>
      <section className="page-hero on-dark">
        <div className="wrap">
          <p className="eyebrow">About us</p>
          <h1>Packaging makers, not middlemen</h1>
          <p>We design, print and finish custom boxes in our own factory — and we treat every order like it carries our name, because it does.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap prose">
          {/* TODO: add the real company story, founding year, factory size, team and photos */}
          <h2>Who we are</h2>
          <p>
            {site.name} is a custom packaging and printing company serving brands across the United States. We run our own
            production facility for printing, laminating, die-cutting and gluing, and work with a carefully selected partner
            network for specialty processes — so we can take on any box style at any volume.
          </p>
          <h2>What we believe</h2>
          <p>
            Great packaging should be easy to buy. That means clear, itemised prices, real people who answer your
            questions, a proof to approve before anything is printed, and boxes that arrive exactly as approved.
          </p>
          <h2>How we work</h2>
          <p>
            Every order goes through the same four steps: quote, size and artwork proof, production in our factory, and
            tracked delivery. One project manager stays with you from first message to delivery.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
