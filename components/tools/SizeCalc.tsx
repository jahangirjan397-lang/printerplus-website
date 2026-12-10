"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

type Unit = "in" | "mm";
const MATERIALS = [
  { id: "paperboard", label: "Folding paperboard (18–24 pt)", t: 0.024, styles: ["custom-tuck-end-boxes", "custom-auto-lock-bottom-boxes"] },
  { id: "eflute", label: "E-flute corrugated", t: 0.0625, styles: ["custom-mailer-boxes", "custom-subscription-boxes"] },
  { id: "bflute", label: "B-flute corrugated", t: 0.125, styles: ["custom-shipping-boxes", "custom-mailer-boxes"] },
  { id: "rigid", label: "Rigid chipboard (2 mm, wrapped)", t: 0.09, styles: ["custom-rigid-boxes", "custom-magnetic-closure-boxes"] },
] as const;
const NAMES: Record<string, string> = {
  "custom-tuck-end-boxes": "Tuck end boxes",
  "custom-auto-lock-bottom-boxes": "Auto-lock bottom boxes",
  "custom-mailer-boxes": "Mailer boxes",
  "custom-subscription-boxes": "Subscription boxes",
  "custom-shipping-boxes": "Shipping boxes",
  "custom-rigid-boxes": "Rigid boxes",
  "custom-magnetic-closure-boxes": "Magnetic closure boxes",
};
const MM = 25.4;

function fmt(inches: number, unit: Unit) {
  if (unit === "mm") return `${Math.round(inches * MM)}`;
  // nearest 1/16 inch, shown as decimal for easy copying
  return (Math.round(inches * 16) / 16).toFixed(3).replace(/0+$/, "").replace(/\.$/, "");
}

export default function SizeCalc() {
  const [unit, setUnit] = useState<Unit>("in");
  const [dims, setDims] = useState({ l: "6", w: "4", h: "2" });
  const [clear, setClear] = useState("0.0625");
  const [mat, setMat] = useState<(typeof MATERIALS)[number]["id"]>("eflute");

  const res = useMemo(() => {
    const toIn = (v: string) => (unit === "mm" ? parseFloat(v) / MM : parseFloat(v));
    const l = toIn(dims.l), w = toIn(dims.w), h = toIn(dims.h);
    const c = unit === "mm" ? parseFloat(clear) / MM : parseFloat(clear);
    if (![l, w, h, c].every((n) => Number.isFinite(n) && n >= 0) || l <= 0 || w <= 0 || h <= 0) return null;
    // Packaging convention: L is the longer side of the opening, W the shorter.
    const [L, W] = l >= w ? [l, w] : [w, l];
    const m = MATERIALS.find((x) => x.id === mat)!;
    const inside = { l: L + 2 * c, w: W + 2 * c, d: h + c };
    const outside = { l: inside.l + 2 * m.t, w: inside.w + 2 * m.t, d: inside.d + 2 * m.t };
    return { inside, outside, m, swapped: w > l };
  }, [dims, clear, mat, unit]);

  function switchUnit(u: Unit) {
    if (u === unit) return;
    const f = u === "mm" ? MM : 1 / MM;
    const conv = (v: string) => {
      const n = parseFloat(v);
      return Number.isFinite(n) ? String(u === "mm" ? Math.round(n * f) : Math.round(n * f * 16) / 16) : v;
    };
    setDims({ l: conv(dims.l), w: conv(dims.w), h: conv(dims.h) });
    setClear(u === "mm" ? "1.5" : "0.0625");
    setUnit(u);
  }

  const u = unit === "in" ? "in" : "mm";
  return (
    <div className="tool">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 18 }}>
        <strong>Units</strong>
        <div className="seg" role="group" aria-label="Units">
          <button type="button" aria-pressed={unit === "in"} onClick={() => switchUnit("in")}>Inches</button>
          <button type="button" aria-pressed={unit === "mm"} onClick={() => switchUnit("mm")}>Millimetres</button>
        </div>
      </div>

      <fieldset>
        <legend>Your product size ({u})</legend>
        <div className="tool-row">
          {(["l", "w", "h"] as const).map((k) => (
            <label key={k} htmlFor={`sc-${k}`}>
              {k === "l" ? "Length" : k === "w" ? "Width" : "Height"}
              <input id={`sc-${k}`} type="number" inputMode="decimal" min="0" step="any" value={dims[k]} onChange={(e) => setDims({ ...dims, [k]: e.target.value })} />
            </label>
          ))}
        </div>
      </fieldset>

      <div className="tool-row" style={{ gridTemplateColumns: "minmax(0,1.4fr) minmax(0,1fr)" }}>
        <label htmlFor="sc-mat">
          Material
          <select id="sc-mat" value={mat} onChange={(e) => setMat(e.target.value as typeof mat)}>
            {MATERIALS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
          </select>
        </label>
        <label htmlFor="sc-clear">
          Clearance per side ({u})
          <input id="sc-clear" type="number" inputMode="decimal" min="0" step="any" value={clear} onChange={(e) => setClear(e.target.value)} />
        </label>
      </div>

      <div className="tool-out" aria-live="polite">
        {res ? (
          <>
            <div>
              <small>Recommended inside size (L × W × D)</small>
              <div className="big">{fmt(res.inside.l, unit)} × {fmt(res.inside.w, unit)} × {fmt(res.inside.d, unit)} {u}</div>
            </div>
            <div>
              <small>Approximate outside size</small>
              <div className="big" style={{ fontSize: "1.25rem" }}>{fmt(res.outside.l, unit)} × {fmt(res.outside.w, unit)} × {fmt(res.outside.d, unit)} {u}</div>
            </div>
            {res.swapped && <small>We swapped length and width: in packaging, length is always the longer side of the opening.</small>}
            <div>
              <small>Styles that suit this material</small>
              <p style={{ margin: "4px 0 0" }}>
                {res.m.styles.map((s, i) => (
                  <span key={s}>{i > 0 && " · "}<Link href={`/${s}/`}>{NAMES[s]}</Link></span>
                ))}
              </p>
            </div>
            <small>This is an estimate. We confirm exact dimensions on your dieline and proof before anything is printed.</small>
          </>
        ) : (
          <p style={{ margin: 0 }}>Enter your product&apos;s length, width and height to see the box size.</p>
        )}
      </div>
    </div>
  );
}
