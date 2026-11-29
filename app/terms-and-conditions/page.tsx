import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms & Conditions", alternates: { canonical: "/terms-and-conditions/" } };

export default function Terms() {
  return (
    <section className="section">
      <div className="wrap legal">
        {/* TODO: have this reviewed for your business before launch */}
        <h1>Terms &amp; Conditions</h1>
        <h2>Quotes and orders</h2>
        <p>Quotes are valid for 30 days. An order is confirmed when you approve the final proof and payment terms are agreed.</p>
        <h2>Proofs and artwork</h2>
        <p>You are responsible for reviewing spelling, dimensions and artwork on the proof. Production follows the approved proof. You confirm you have the rights to all artwork, logos and trademarks you supply.</p>
        <h2>Color and tolerances</h2>
        <p>Printed color can vary slightly between screen, proof and final stock. Industry-standard tolerances apply to color, cutting and quantities.</p>
        <h2>Shipping</h2>
        <p>Delivery dates are estimates and begin after proof approval. Please inspect your shipment on arrival and report any damage within 7 days.</p>
        <h2>Reprints and refunds</h2>
        <p>Because every order is custom made, we cannot accept returns. If boxes do not match the approved proof due to our error, we will reprint or refund the affected items.</p>
        <h2>Contact</h2>
        <p>{site.name} · <a href={`mailto:${site.email}`}>{site.email}</a></p>
      </div>
    </section>
  );
}
