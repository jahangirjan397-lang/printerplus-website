// Shared catalog types and defaults.
export type BoxShape = "mailer" | "rigid" | "tuck" | "pillow" | "display" | "shipper" | "label";
export type Category = "style" | "industry" | "printing";

export type Product = {
  slug: string;
  name: string; // short card name
  h1: string;
  metaTitle: string;
  metaDescription: string;
  category: Category;
  shape: BoxShape;
  tone: "kraft" | "white" | "ink" | "rose" | "sage";
  summary: string; // card text
  intro: string[];
  highlights: { title: string; text: string }[];
  bestFor: string[];
  specs: [string, string][];
  faqs: { q: string; a: string }[];
  related: string[];
  /** Long-form buying guidance rendered below the specs. */
  sections?: { h: string; body: string[]; list?: string[] }[];
  /** Optional comparison table: first column is the row label. */
  compare?: { title: string; cols: string[]; rows: string[][] };
};

export const baseSpecs = (over: Partial<Record<string, string>> = {}): [string, string][] => {
  const s: Record<string, string> = {
    Sizes: "Fully custom — any length, width and height",
    "Material / stock": "SBS white board, kraft board, corrugated (E, B flute), rigid chipboard",
    Printing: "CMYK offset or digital, Pantone (PMS) spot colors, inside & outside print",
    Finishing: "Matte or gloss lamination, soft-touch, spot UV, foil stamping, embossing / debossing",
    "Add-ons": "Custom inserts, windows, handles, tear strips, stickers & tissue",
    "Minimum order": "From 100 units",
    "Turnaround": "10–12 business days after design approval",
    Proof: "Digital proof before printing; physical samples available",
    ...over,
  };
  return Object.entries(s);
};

