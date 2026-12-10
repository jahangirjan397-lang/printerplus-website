"use client";
import Link from "next/link";
import { useState } from "react";

type Opt = { label: string; hint: string; score: Record<string, number> };
const Q: { q: string; opts: Opt[] }[] = [
  {
    q: "How will the product reach your customer?",
    opts: [
      { label: "Shipped by carrier", hint: "E-commerce, subscriptions", score: { "custom-mailer-boxes": 3, "custom-shipping-boxes": 2, "custom-subscription-boxes": 2 } },
      { label: "Sold on a shelf", hint: "Retail, pharmacies, cafés", score: { "custom-tuck-end-boxes": 3, "custom-auto-lock-bottom-boxes": 2, "custom-display-boxes": 2, "custom-window-boxes": 1 } },
      { label: "Handed over as a gift", hint: "Events, corporate, luxury", score: { "custom-rigid-boxes": 3, "custom-magnetic-closure-boxes": 3, "custom-two-piece-boxes": 2, "custom-gift-boxes": 2 } },
      { label: "Carried out of a store", hint: "Bakery, takeaway, favours", score: { "custom-gable-boxes": 3, "custom-bakery-boxes": 2, "custom-pillow-boxes": 1 } },
    ],
  },
  {
    q: "What best describes the product?",
    opts: [
      { label: "Fragile or glass", hint: "Bottles, jars, candles", score: { "custom-rigid-boxes": 2, "custom-magnetic-closure-boxes": 1, "custom-shipping-boxes": 1, "custom-cylinder-tube-boxes": 1 } },
      { label: "Heavy", hint: "Over about 1 lb / 0.5 kg", score: { "custom-auto-lock-bottom-boxes": 2, "custom-shipping-boxes": 2, "custom-mailer-boxes": 1 } },
      { label: "Small and light", hint: "Jewelry, cosmetics, accessories", score: { "custom-tuck-end-boxes": 1, "custom-sliding-drawer-boxes": 2, "custom-pillow-boxes": 2, "custom-jewelry-boxes": 1 } },
      { label: "Soft or flat", hint: "Apparel, textiles, prints", score: { "custom-mailer-boxes": 2, "custom-two-piece-boxes": 2, "custom-sleeve-boxes": 1, "custom-apparel-boxes": 2 } },
    ],
  },
  {
    q: "What look are you after?",
    opts: [
      { label: "Luxury", hint: "Heavy, refined, keepsake", score: { "custom-rigid-boxes": 2, "custom-magnetic-closure-boxes": 2, "custom-two-piece-boxes": 1 } },
      { label: "Natural / eco", hint: "Kraft, minimal ink", score: { "custom-kraft-boxes": 3, "custom-sleeve-boxes": 1, "custom-cylinder-tube-boxes": 1 } },
      { label: "Bright and bold", hint: "Full colour, high impact", score: { "custom-tuck-end-boxes": 1, "custom-mailer-boxes": 1, "custom-hexagon-boxes": 2, "custom-display-boxes": 1 } },
      { label: "Show the product", hint: "Let customers see inside", score: { "custom-window-boxes": 3, "custom-bakery-boxes": 1 } },
    ],
  },
  {
    q: "What matters most for your budget?",
    opts: [
      { label: "Lowest unit cost", hint: "Large runs, simple print", score: { "custom-tuck-end-boxes": 2, "custom-sleeve-boxes": 2, "custom-kraft-boxes": 1, "custom-pillow-boxes": 1 } },
      { label: "A good balance", hint: "Quality without excess", score: { "custom-mailer-boxes": 1, "custom-auto-lock-bottom-boxes": 1, "custom-sliding-drawer-boxes": 1 } },
      { label: "Premium first", hint: "The box is part of the product", score: { "custom-rigid-boxes": 2, "custom-magnetic-closure-boxes": 2 } },
    ],
  },
];
const NAMES: Record<string, string> = {
  "custom-mailer-boxes": "Mailer Boxes", "custom-shipping-boxes": "Shipping Boxes", "custom-subscription-boxes": "Subscription Boxes",
  "custom-tuck-end-boxes": "Tuck End Boxes", "custom-auto-lock-bottom-boxes": "Auto-Lock Bottom Boxes", "custom-display-boxes": "Display Boxes",
  "custom-window-boxes": "Window Boxes", "custom-rigid-boxes": "Rigid Boxes", "custom-magnetic-closure-boxes": "Magnetic Closure Boxes",
  "custom-two-piece-boxes": "Two-Piece Boxes", "custom-gift-boxes": "Gift Boxes", "custom-gable-boxes": "Gable Boxes",
  "custom-bakery-boxes": "Bakery Boxes", "custom-pillow-boxes": "Pillow Boxes", "custom-cylinder-tube-boxes": "Tube Boxes",
  "custom-sliding-drawer-boxes": "Drawer Boxes", "custom-jewelry-boxes": "Jewelry Boxes", "custom-sleeve-boxes": "Sleeve Boxes",
  "custom-apparel-boxes": "Apparel Boxes", "custom-kraft-boxes": "Kraft Boxes", "custom-hexagon-boxes": "Hexagon Boxes",
};

export default function BoxFinder() {
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const done = step >= Q.length;

  const totals: Record<string, number> = {};
  answers.forEach((a, i) => Object.entries(Q[i].opts[a].score).forEach(([k, v]) => (totals[k] = (totals[k] || 0) + v)));
  const top = Object.entries(totals).sort((a, b) => b[1] - a[1]).slice(0, 3);

  return (
    <div className="tool">
      <div className="quiz-progress" aria-hidden><i style={{ width: `${(Math.min(step, Q.length) / Q.length) * 100}%` }} /></div>
      {!done ? (
        <div className="quiz-step">
          <p className="eyebrow">Question {step + 1} of {Q.length}</p>
          <h2>{Q[step].q}</h2>
          <div className="quiz-opts">
            {Q[step].opts.map((o, i) => (
              <button key={o.label} type="button" onClick={() => setAnswers([...answers, i])}>
                <strong>{o.label}</strong>
                <span>{o.hint}</span>
              </button>
            ))}
          </div>
          {step > 0 && <button type="button" className="linkbtn" onClick={() => setAnswers(answers.slice(0, -1))}>← Back</button>}
        </div>
      ) : (
        <div className="quiz-step" aria-live="polite">
          <p className="eyebrow">Your best matches</p>
          <h2>We&apos;d start with these box styles</h2>
          <ol className="bestfor" style={{ listStyle: "none", padding: 0 }}>
            {top.map(([slug], i) => (
              <li key={slug}>
                <Link href={`/${slug}/`}><strong>{i + 1}. {NAMES[slug] ?? slug}</strong></Link>
              </li>
            ))}
          </ol>
          <p style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <Link href="/get-a-quote/" className="btn btn-primary">Get a quote <span className="arr">→</span></Link>
            <button type="button" className="linkbtn" onClick={() => setAnswers([])}>Start again</button>
          </p>
        </div>
      )}
    </div>
  );
}
