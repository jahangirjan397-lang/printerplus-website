// Buyer's guides. Educational, original content: general packaging practice, no company claims.
export type Guide = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  updated: string; // ISO date
  readMins: number;
  sections: { id: string; h: string; body: string[]; list?: string[]; table?: { cols: string[]; rows: string[][] } }[];
  faqs: { q: string; a: string }[];
  related: string[]; // product slugs
  tool?: { href: string; label: string };
};

export const guides: Guide[] = [
  {
    slug: "how-to-measure-a-box",
    title: "How to Measure a Box: Length, Width and Depth Explained",
    metaTitle: "How to Measure a Box for Custom Packaging (L × W × D)",
    metaDescription:
      "Learn how to measure a box correctly for custom packaging: the L × W × D order, inside vs outside dimensions, clearance and inserts.",
    excerpt: "The L × W × D order, inside vs outside dimensions, and how much room to leave around your product.",
    updated: "2026-12-10",
    readMins: 6,
    tool: { href: "/tools/box-size-calculator/", label: "Box Size Calculator" },
    sections: [
      {
        id: "order",
        h: "The standard order: Length × Width × Depth",
        body: [
          "Packaging dimensions are always written in the same order: length, then width, then depth (also called height). Getting the order right matters, because the same three numbers in a different order describe a different box.",
          "Look at the box from the side that opens. Length is the longer side of the opening, width is the shorter side of the opening, and depth is the distance from the opening to the bottom.",
        ],
        list: [
          "Length (L): the longer side of the opening",
          "Width (W): the shorter side of the opening",
          "Depth (D): from the opening to the bottom of the box",
        ],
      },
      {
        id: "inside-outside",
        h: "Inside dimensions vs outside dimensions",
        body: [
          "Custom packaging is quoted on inside dimensions: the space available for your product. The outside of the box is larger, because the board itself has thickness.",
          "This difference is small on thin paperboard but adds up on corrugated and rigid boxes. If your box has to fit inside a shipping carton or on a shelf, tell us the outside limit as well, and we will check both.",
        ],
        table: {
          cols: ["Material", "Typical thickness", "Added to each outside dimension (approx.)"],
          rows: [
            ["Folding paperboard (18–24 pt)", "0.018–0.024 in (0.45–0.6 mm)", "about 1/16 in (1–2 mm)"],
            ["E-flute corrugated", "about 1/16 in (1.5 mm)", "about 1/8 in (3 mm)"],
            ["B-flute corrugated", "about 1/8 in (3 mm)", "about 1/4 in (6 mm)"],
            ["Rigid chipboard (2 mm + wrap)", "about 0.09 in (2.3 mm)", "about 3/16 in (5 mm)"],
          ],
        },
      },
      {
        id: "measure-product",
        h: "How to measure your product",
        body: [
          "Measure the product at its widest points, including caps, pumps, handles and anything that sticks out. If the product sits in an insert, measure the insert instead. Use a ruler or calliper rather than a soft tape, and round up rather than down.",
          "If you have several product variations that will share one box, measure the largest one.",
        ],
      },
      {
        id: "clearance",
        h: "How much clearance to leave",
        body: [
          "A box that is exactly the size of the product is hard to pack and may scuff the product. Too much space lets it move and break. As a rule of thumb, add about 1/16 to 1/8 inch (1.5–3 mm) on each side for retail cartons, and a little more if the product is fragile or wrapped.",
          "For shipping boxes that need padding, add the thickness of the padding on every side.",
        ],
      },
      {
        id: "send-us",
        h: "What to send with your quote request",
        body: ["To size a box accurately, it helps to send:"],
        list: [
          "Product dimensions (L × W × H) and weight",
          "How the product will be packed (loose, wrapped, in an insert)",
          "Whether the box will be shipped on its own or inside another carton",
          "Any outside size limit (shelf, mailer, shipping carton)",
        ],
      },
    ],
    faqs: [
      { q: "Is depth the same as height?", a: "Yes. In packaging, depth and height both mean the distance from the opening to the bottom of the box." },
      { q: "Should I give inside or outside dimensions?", a: "Give the inside dimensions your product needs. If the box must also fit inside something else, share that outside limit too." },
      { q: "What if I only know my product size?", a: "That is fine. Send the product size and how it will be packed, and we will recommend the box size." },
    ],
    related: ["custom-mailer-boxes", "custom-tuck-end-boxes", "custom-shipping-boxes"],
  },
  {
    slug: "packaging-materials-guide",
    title: "Packaging Materials Guide: Paperboard, Kraft, Corrugated and Rigid",
    metaTitle: "Packaging Materials Guide: SBS, Kraft, Corrugated & Rigid Board",
    metaDescription:
      "Compare packaging materials: SBS paperboard, kraft board, corrugated flutes (E, B, F) and rigid chipboard. What each is for and how thickness is measured.",
    excerpt: "SBS, kraft, corrugated flutes and rigid chipboard — what each is for and how to choose.",
    updated: "2026-12-10",
    readMins: 7,
    sections: [
      {
        id: "overview",
        h: "The four main families",
        body: [
          "Almost every custom box is made from one of four material families. Each has a different balance of print quality, strength, weight and cost.",
        ],
        table: {
          cols: ["Material", "Best for", "Strength", "Print look"],
          rows: [
            ["SBS paperboard", "Retail cartons, cosmetics, food", "Light to medium", "Bright, sharp colour"],
            ["Kraft paperboard", "Natural and eco brands", "Light to medium", "Earthy, muted colour"],
            ["Corrugated board", "Mailers and shipping", "Medium to high", "Good; best with litho-lam"],
            ["Rigid chipboard", "Luxury and gift boxes", "High, does not fold", "Premium wrapped paper"],
          ],
        },
      },
      {
        id: "sbs",
        h: "SBS paperboard",
        body: [
          "Solid bleached sulfate (SBS) is a bright white board with a smooth coated surface. It gives the sharpest print and the cleanest colours, which is why most cosmetics, supplements and retail cartons use it.",
          "Paperboard thickness in the US is measured in points (pt), where 1 pt = 0.001 inch. Most folding cartons use 16–24 pt board. Heavier products need thicker board or an auto-lock bottom.",
        ],
      },
      {
        id: "kraft",
        h: "Kraft board",
        body: [
          "Kraft board is brown, unbleached board with visible fibres. It signals a natural, low-key look and suits soap, coffee, tea, bakery and handmade products.",
          "Because kraft is brown, colours print darker and white areas need white ink. One or two colour designs often look best on kraft.",
        ],
      },
      {
        id: "corrugated",
        h: "Corrugated board and flute sizes",
        body: [
          "Corrugated board has a fluted (wavy) layer between two liners. The flute size sets the thickness and strength. Smaller flutes print better; larger flutes protect better.",
        ],
        table: {
          cols: ["Flute", "Approx. thickness", "Typical use"],
          rows: [
            ["F-flute", "about 1/32 in (0.8 mm)", "Premium retail boxes, small mailers"],
            ["E-flute", "about 1/16 in (1.5 mm)", "Mailer boxes, subscription boxes"],
            ["B-flute", "about 1/8 in (3 mm)", "Heavier mailers and shipping boxes"],
            ["C-flute", "about 5/32 in (4 mm)", "Shipping cartons"],
          ],
        },
      },
      {
        id: "rigid",
        h: "Rigid chipboard",
        body: [
          "Rigid boxes are made from thick, dense chipboard (usually 1.5–3 mm) that does not fold. The board is wrapped in printed or specialty paper, which gives a heavy, premium feel.",
          "Rigid boxes cost more and take up more space in transit, but they are the right choice when the box is part of the product, as with jewelry, luxury cosmetics, electronics and gift sets.",
        ],
      },
      {
        id: "choose",
        h: "How to choose",
        body: ["Start with how the box travels, then decide how it should look:"],
        list: [
          "Shipped on its own by carrier: corrugated mailer or shipping box",
          "Sold on a shelf: SBS or kraft folding carton",
          "Kept by the customer: rigid box",
          "Natural or eco positioning: kraft board, paper-based inserts",
        ],
      },
    ],
    faqs: [
      { q: "What does 18 pt mean?", a: "Points measure paperboard thickness. 18 pt is 0.018 inch, about 0.46 mm." },
      { q: "Is kraft board stronger than white board?", a: "At the same thickness they are similar. Kraft is chosen mainly for its look." },
      { q: "Which corrugated flute is best for mailer boxes?", a: "E-flute is the most common for mailers. B-flute is used when products are heavier." },
    ],
    related: ["custom-kraft-boxes", "custom-mailer-boxes", "custom-rigid-boxes"],
  },
  {
    slug: "print-finishes-guide",
    title: "Print Finishes Guide: Lamination, Foil, Spot UV and Embossing",
    metaTitle: "Packaging Print Finishes: Matte, Gloss, Soft-Touch, Foil, Spot UV",
    metaDescription:
      "A clear guide to packaging finishes: matte, gloss and soft-touch lamination, foil stamping, spot UV, embossing, debossing and windows.",
    excerpt: "What each finish does, when to use it and how to combine them without overdoing it.",
    updated: "2026-12-10",
    readMins: 6,
    sections: [
      {
        id: "coatings",
        h: "Coatings and laminations",
        body: [
          "A coating or lamination covers the whole printed surface. It protects the print from scuffs and sets the overall feel of the box.",
        ],
        table: {
          cols: ["Finish", "Look and feel", "Good for"],
          rows: [
            ["Matte lamination", "Smooth, low glare, modern", "Most premium brands"],
            ["Gloss lamination", "Shiny, vivid colour", "Bright, colourful designs"],
            ["Soft-touch lamination", "Velvety, almost rubbery feel", "Luxury, beauty, tech"],
            ["Aqueous coating", "Light protection, natural feel", "Budget runs, kraft"],
          ],
        },
      },
      {
        id: "foil",
        h: "Foil stamping",
        body: [
          "Foil stamping presses a thin metallic or coloured foil onto the board with heat. Gold, silver, rose gold and holographic foils are the most common. Foil works best on logos and short text, not on fine detail or large areas.",
        ],
      },
      {
        id: "spot-uv",
        h: "Spot UV",
        body: [
          "Spot UV adds a clear, glossy layer to selected areas only. On a matte box it creates contrast you can see and feel, which is why it is often used on logos and patterns.",
        ],
      },
      {
        id: "emboss",
        h: "Embossing and debossing",
        body: [
          "Embossing raises part of the board; debossing presses it in. Both add texture without ink. Combined with foil they make a logo stand out physically from the box.",
        ],
      },
      {
        id: "combine",
        h: "How to combine finishes",
        body: [
          "One or two special finishes usually look more premium than four. A popular combination is soft-touch lamination with a foil-stamped logo, or matte lamination with spot UV on a pattern.",
        ],
        list: [
          "Keep foil and spot UV to logos and accents",
          "Choose one base lamination for the whole box",
          "Ask for a physical sample if the finish is critical to your brand",
        ],
      },
    ],
    faqs: [
      { q: "Can I use foil on kraft board?", a: "Yes. Gold and black foils look especially good on kraft." },
      { q: "Does soft-touch show fingerprints?", a: "It can show marks on very dark colours. Matte lamination is more forgiving." },
    ],
    related: ["custom-rigid-boxes", "custom-cosmetic-boxes", "custom-magnetic-closure-boxes"],
  },
  {
    slug: "cmyk-vs-pantone",
    title: "CMYK vs Pantone (PMS): Which Should You Use for Packaging?",
    metaTitle: "CMYK vs Pantone for Packaging: How to Get Your Brand Colour Right",
    metaDescription:
      "CMYK vs Pantone (PMS) for printed packaging: how each works, when to use spot colours and how to keep brand colours consistent.",
    excerpt: "How full-colour and spot-colour printing differ, and how to keep your brand colour consistent.",
    updated: "2026-12-10",
    readMins: 5,
    sections: [
      {
        id: "cmyk",
        h: "CMYK: full-colour printing",
        body: [
          "CMYK mixes four inks (cyan, magenta, yellow and black) to create every colour you see in a photo. It is the standard for photographic images and multi-colour designs.",
          "Because colours are mixed from dots, some shades, especially bright oranges, greens and some blues, cannot be matched exactly in CMYK.",
        ],
      },
      {
        id: "pantone",
        h: "Pantone (PMS): spot colours",
        body: [
          "A Pantone or PMS colour is a single, pre-mixed ink. It prints the same shade every time, which is why brands with a signature colour often specify it.",
        ],
      },
      {
        id: "which",
        h: "Which should you choose?",
        body: [],
        table: {
          cols: ["Your design", "Recommended"],
          rows: [
            ["Photos and many colours", "CMYK"],
            ["One or two brand colours, no photos", "Pantone"],
            ["Photos plus a strict brand colour", "CMYK + one Pantone"],
            ["Printing on kraft", "One or two Pantone colours, often with white"],
          ],
        },
      },
      {
        id: "tips",
        h: "Tips for accurate colour",
        body: ["Screen colours are made of light, while print is made of ink, so a box will never look exactly like your monitor. To get close:"],
        list: [
          "Supply your brand's Pantone reference if you have one",
          "Set your artwork up in CMYK, not RGB",
          "Ask for a printed proof when colour is critical",
        ],
      },
    ],
    faqs: [
      { q: "Is Pantone more expensive than CMYK?", a: "Adding a spot colour adds an ink, so it can cost a little more. For one or two-colour designs it can be the simpler choice." },
      { q: "Why does my box look different from my screen?", a: "Screens display light (RGB) and print uses ink (CMYK). A printed proof shows how the colour will really look." },
    ],
    related: ["custom-tuck-end-boxes", "custom-labels-and-stickers", "custom-kraft-boxes"],
  },
  {
    slug: "packaging-artwork-checklist",
    title: "Packaging Artwork Checklist: Bleed, Safe Zone, Resolution and Files",
    metaTitle: "Packaging Artwork Checklist: Bleed, Dieline, 300 DPI & File Types",
    metaDescription:
      "Prepare print-ready packaging artwork: dielines, bleed, safe zones, 300 DPI images, CMYK colour, outlined fonts and the right file types.",
    excerpt: "Everything your designer needs to check before sending artwork for a custom box.",
    updated: "2026-12-10",
    readMins: 5,
    sections: [
      {
        id: "dieline",
        h: "Start from the dieline",
        body: [
          "A dieline is the flat outline of your box, showing every panel, fold and cut. Always place artwork on the dieline for your exact box size, so that logos and text land on the right panels.",
        ],
      },
      {
        id: "bleed",
        h: "Bleed and safe zone",
        body: [
          "Extend background colours and images about 1/8 inch (3 mm) past the cut lines. This bleed prevents white edges if the cut shifts slightly.",
          "Keep important text and logos at least 1/8 inch (3 mm) inside the fold and cut lines. This safe zone stops them from being trimmed or wrapped around a corner.",
        ],
      },
      {
        id: "checklist",
        h: "The checklist",
        body: [],
        list: [
          "Artwork placed on the dieline for the correct size",
          "1/8 in (3 mm) bleed on all edges",
          "Text and logos inside the safe zone",
          "Images at 300 DPI at final size",
          "Colour mode set to CMYK (plus any Pantone colours named)",
          "Fonts converted to outlines",
          "Dieline on its own layer, not printed",
          "File saved as AI, PDF (print quality) or EPS",
        ],
      },
      {
        id: "proof",
        h: "Check the proof carefully",
        body: [
          "Before production you will receive a proof. Check spelling, barcodes, panel placement and colours. Once approved, the proof is what gets printed, so take your time.",
        ],
      },
    ],
    faqs: [
      { q: "What file types do you accept?", a: "AI, PDF, EPS and high-resolution PNG or JPG for images. Vector files (AI, PDF, EPS) give the best results for logos and text." },
      { q: "What if I don't have a designer?", a: "Our team offers design support: send your logo and ideas, and we will help place them on the dieline." },
    ],
    related: ["custom-mailer-boxes", "custom-tuck-end-boxes", "custom-labels-and-stickers"],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
