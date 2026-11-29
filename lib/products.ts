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
};

const baseSpecs = (over: Partial<Record<string, string>> = {}): [string, string][] => {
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

export const products: Product[] = [
  {
    slug: "custom-mailer-boxes",
    name: "Mailer Boxes",
    h1: "Custom Mailer Boxes with Logo",
    metaTitle: "Custom Mailer Boxes with Logo | Printed Shipping Mailers",
    metaDescription:
      "Custom printed mailer boxes for e-commerce and subscription brands. Sturdy corrugated, full-color print inside & out, design support and US shipping.",
    category: "style",
    shape: "mailer",
    tone: "white",
    summary: "Self-locking corrugated mailers that ship safely and open like a gift.",
    intro: [
      "Custom mailer boxes are the workhorse of direct-to-consumer brands. They are strong enough to go through carriers without an outer shipper, yet they open with the same moment of delight as a retail box. That makes them the default choice for subscription kits, apparel, cosmetics, electronics accessories and influencer PR packages.",
      "We produce every mailer in our own factory from E-flute or B-flute corrugated board, with the print laminated directly onto the outer liner for sharp, scuff-resistant graphics. Add a printed interior, a custom insert or a peel-and-seal strip and your unboxing becomes part of your marketing.",
    ],
    highlights: [
      { title: "Ships without an outer box", text: "E-flute and B-flute corrugated protects products through USPS, UPS and FedEx networks." },
      { title: "Print inside and out", text: "Put your logo on the outside and a thank-you message or QR code on the inside flap." },
      { title: "Tab-lock, no tape needed", text: "Front tuck tabs and dust flaps lock the box shut and keep corners clean." },
      { title: "Flat-packed to save space", text: "Mailers arrive flat and fold in seconds, cutting your storage and freight costs." },
    ],
    bestFor: ["Subscription boxes", "E-commerce orders", "PR & influencer kits", "Apparel and accessories", "Corporate gifting"],
    specs: baseSpecs({ "Material / stock": "E-flute or B-flute corrugated, white or kraft outer liner" }),
    faqs: [
      { q: "Are custom mailer boxes strong enough to ship on their own?", a: "Yes. Our corrugated mailers are designed to travel through standard parcel carriers without an outer shipping box. For heavy or fragile items we recommend B-flute and a custom insert." },
      { q: "Can you print on the inside of a mailer box?", a: "Yes. Inside printing is one of the most popular upgrades — a printed message, pattern or QR code turns the unboxing into a branded experience." },
      { q: "What size mailer box do I need?", a: "Measure the internal length, width and depth your product needs, then add about 1/8 inch of clearance on each side. Our team will check the dimensions and confirm the size with you before production." },
      { q: "What is the minimum order for custom mailer boxes?", a: "Mailers start from 100 units. Unit price falls significantly at 500, 1,000 and 2,500 units." },
    ],
    related: ["custom-shipping-boxes", "custom-kraft-boxes", "custom-apparel-boxes"],
  },
  {
    slug: "custom-rigid-boxes",
    name: "Rigid Boxes",
    h1: "Custom Rigid Boxes for Luxury Packaging",
    metaTitle: "Custom Rigid Boxes | Luxury Setup Boxes with Logo",
    metaDescription:
      "Premium custom rigid boxes with magnetic closure, lift-off lid or drawer style. Wrapped in printed or specialty paper with foil, emboss and custom inserts.",
    category: "style",
    shape: "rigid",
    tone: "ink",
    summary: "Thick chipboard set-up boxes for premium, keepsake presentation.",
    intro: [
      "Rigid boxes — also called set-up boxes — are built from thick 1.5 mm to 3 mm chipboard wrapped in printed or specialty paper. They don't fold flat, they feel heavy in the hand and customers keep them long after the product is gone. That is why jewelry, watch, fragrance, tech and high-end gift brands use them.",
      "Choose a magnetic closure, a two-piece lift-off lid, a sliding drawer or a book-style box. Every rigid box is assembled by hand in our factory, so we can combine foil stamping, embossing and soft-touch paper with foam, velvet or paperboard inserts that hold your product perfectly in place.",
    ],
    highlights: [
      { title: "Many closure styles", text: "Magnetic flap, lid & base, drawer, book, collapsible and shoulder-neck constructions." },
      { title: "Specialty wraps", text: "Printed art paper, textured paper, linen, leatherette or metallic stocks." },
      { title: "Precision inserts", text: "EVA foam, velvet-flocked, paperboard or molded pulp inserts cut to your product." },
      { title: "Hand-assembled", text: "Every corner is wrapped and checked by hand for a clean, seamless finish." },
    ],
    bestFor: ["Jewelry & watches", "Perfume and fragrance", "Tech accessories", "Premium gift sets", "Corporate and VIP gifting"],
    specs: baseSpecs({
      "Material / stock": "1.5–3 mm grey chipboard wrapped in art paper, specialty or textured paper",
      "Minimum order": "From 100 units",
      "Turnaround": "10–12 business days after design approval",
    }),
    faqs: [
      { q: "What is the difference between a rigid box and a folding carton?", a: "A folding carton is made from thin paperboard and ships flat. A rigid box is built from thick chipboard, holds its shape permanently and feels far more premium." },
      { q: "Can rigid boxes be shipped flat?", a: "Standard rigid boxes ship assembled. If storage space matters, ask for our collapsible magnetic rigid box, which folds flat and pops up in seconds." },
      { q: "Can you add a custom insert?", a: "Yes. We cut EVA foam, paperboard, velvet and pulp inserts to the exact shape of your product." },
    ],
    related: ["custom-cosmetic-boxes", "custom-candle-boxes", "custom-tuck-end-boxes"],
  },
  {
    slug: "custom-kraft-boxes",
    name: "Kraft Boxes",
    h1: "Custom Kraft Boxes — Eco-Friendly Packaging",
    metaTitle: "Custom Kraft Boxes with Logo | Eco-Friendly Brown Boxes",
    metaDescription:
      "Custom printed kraft boxes made from recyclable brown paperboard and corrugated. Natural look, soy-based inks, any size and style. Design support included.",
    category: "style",
    shape: "tuck",
    tone: "kraft",
    summary: "Natural brown paperboard with a rustic, sustainable feel.",
    intro: [
      "Kraft boxes give your product an honest, natural look that customers instantly associate with sustainability. The brown board is made from unbleached wood pulp, is widely recyclable in the US, and prints beautifully with one or two bold colors.",
      "We make kraft packaging in every structure — tuck end cartons, mailers, gable boxes, sleeves and shipping boxes — using kraft paperboard or kraft corrugated. Pair it with white ink, foil or a simple black logo for a clean, minimal brand look.",
    ],
    highlights: [
      { title: "Recyclable and compostable", text: "Unbleached kraft board can go straight into curbside recycling." },
      { title: "Rustic, premium look", text: "Brown board makes minimal one-color logos look intentional and crafted." },
      { title: "White ink option", text: "Opaque white ink lets you print light graphics on brown stock." },
      { title: "Any structure", text: "Tuck end, mailer, gable, pillow, sleeve and shipper styles all available in kraft." },
    ],
    bestFor: ["Natural and organic brands", "Soap and skincare", "Coffee and tea", "Bakery and food", "Handmade goods"],
    specs: baseSpecs({ "Material / stock": "Kraft paperboard (14–24 pt) or kraft corrugated (E, B flute)", Printing: "1–2 color, CMYK, or white ink on kraft" }),
    faqs: [
      { q: "Are kraft boxes really eco-friendly?", a: "Kraft board is made from unbleached pulp, contains no plastic and is accepted by most US curbside recycling programs. We can also print with soy-based inks and skip plastic lamination." },
      { q: "Can you print full color on kraft?", a: "Yes, but colors look darker and more muted on brown board. For vivid colors we print on white-lined kraft or use a white ink base underneath." },
      { q: "What styles are available in kraft?", a: "Almost any — tuck end cartons, mailer boxes, gable boxes, pillow boxes, sleeves and corrugated shipping boxes." },
    ],
    related: ["custom-soap-boxes", "custom-bakery-boxes", "custom-mailer-boxes"],
  },
  {
    slug: "custom-tuck-end-boxes",
    name: "Tuck End Boxes",
    h1: "Custom Tuck End Boxes",
    metaTitle: "Custom Tuck End Boxes | Printed Folding Cartons",
    metaDescription:
      "Custom printed tuck end boxes (reverse tuck, straight tuck and auto-bottom) for retail products. Full-color offset print, any size, from 100 units.",
    category: "style",
    shape: "tuck",
    tone: "rose",
    summary: "The classic retail folding carton — affordable and fully printable.",
    intro: [
      "Tuck end boxes are the most common retail folding carton on store shelves. A single sheet of paperboard is cut, creased and glued so the top and bottom close with tuck flaps. They are economical, light, ship flat and give you six printable panels for branding, product information and barcodes.",
      "Choose reverse tuck end for lightweight products, straight tuck end for a cleaner front panel, or a crash-lock auto-bottom for heavier items. We print them in full color on SBS board with any finishing you like, from simple aqueous coating to foil and spot UV.",
    ],
    highlights: [
      { title: "Three closure styles", text: "Reverse tuck end, straight tuck end and auto-lock bottom." },
      { title: "Retail-ready", text: "Add hang tabs, windows and UPC panels for shelf and peg display." },
      { title: "Cost-effective", text: "One-piece construction keeps unit cost low even on short runs." },
      { title: "Fast folding", text: "Ships flat and folds in seconds on your packing line." },
    ],
    bestFor: ["Cosmetics and skincare", "Supplements", "Retail electronics", "Candles", "Toys and small goods"],
    specs: baseSpecs({ "Material / stock": "SBS C1S white board 14–24 pt, kraft board, or E-flute" }),
    faqs: [
      { q: "What is the difference between reverse tuck and straight tuck?", a: "In a reverse tuck end box the top and bottom flaps tuck in opposite directions; in a straight tuck end both tuck from the same side, which leaves a cleaner front panel." },
      { q: "Can tuck end boxes hold heavy products?", a: "For products over about 1 lb we recommend an auto-lock (crash-lock) bottom or E-flute board for extra strength." },
      { q: "Can I add a window?", a: "Yes. We can die-cut a window in any shape and add a clear PET film to protect the product." },
    ],
    related: ["custom-cosmetic-boxes", "custom-display-boxes", "custom-kraft-boxes"],
  },
  {
    slug: "custom-display-boxes",
    name: "Display Boxes",
    h1: "Custom Display Boxes for Retail Counters",
    metaTitle: "Custom Display Boxes | Counter & Shelf Display Packaging",
    metaDescription:
      "Custom printed counter display boxes that sell at checkout. Tear-away lids, header cards and full-color print. Built for retail shelves and POS.",
    category: "style",
    shape: "display",
    tone: "sage",
    summary: "Counter-top displays that turn checkout space into sales.",
    intro: [
      "Display boxes sit on counters and shelves and present multiple units of your product at once. A well-designed display grabs attention at the point of sale, keeps stock tidy and makes impulse purchases easy — which is why lip balm, candy, vape, supplement and accessory brands rely on them.",
      "We build counter displays with a raised header card for your logo, a tear-away or fold-in lid so the box ships as its own carton, and optional dividers. Everything is printed in full color in our factory and delivered flat or pre-glued.",
    ],
    highlights: [
      { title: "Ships and displays in one", text: "Tear-away lids let the shipping carton become the display." },
      { title: "Header card branding", text: "A tall printed header puts your logo at eye level." },
      { title: "Dividers and trays", text: "Keep individual units upright and organized." },
      { title: "Strong E-flute option", text: "Corrugated displays hold heavier products and survive restocking." },
    ],
    bestFor: ["Lip balm and cosmetics", "Candy and snacks", "Supplements", "Phone accessories", "Retail POS promotions"],
    specs: baseSpecs({ "Material / stock": "SBS 18–24 pt or E-flute corrugated" }),
    faqs: [
      { q: "Can the display box be shipped with product inside?", a: "Yes. Most of our displays have a tear-away lid or fold-in header so the carton ships closed and opens into a display at the store." },
      { q: "How many products can a display box hold?", a: "Any number — we design the footprint and dividers around your unit size, typically 6, 12, 24 or 36 units." },
    ],
    related: ["custom-tuck-end-boxes", "custom-cosmetic-boxes", "custom-labels-and-stickers"],
  },
  {
    slug: "custom-pillow-boxes",
    name: "Pillow Boxes",
    h1: "Custom Pillow Boxes",
    metaTitle: "Custom Pillow Boxes with Logo | Printed Gift Pillow Packs",
    metaDescription:
      "Custom printed pillow boxes for jewelry, gift cards, favors and small retail items. Curved, easy-fold design in kraft or white board with full-color print.",
    category: "style",
    shape: "pillow",
    tone: "rose",
    summary: "Curved, easy-fold boxes for small gifts and favors.",
    intro: [
      "Pillow boxes get their name from their soft, curved shape. They fold from a single flat sheet in seconds, need no glue or tape, and make small items feel like a gift. They are a favorite for jewelry, hair accessories, gift cards, wedding favors and sample packs.",
      "We print pillow boxes in kraft or white board with full-color graphics, foil or a simple logo, and can add a window, a hang hole or a ribbon slot.",
    ],
    highlights: [
      { title: "Folds in seconds", text: "No glue, no tape — the curved ends simply press closed." },
      { title: "Gift-ready", text: "The shape looks special without extra wrapping." },
      { title: "Window and hang-hole options", text: "Show the product or hang it on a retail peg." },
      { title: "Low cost per unit", text: "Small footprint keeps material cost down." },
    ],
    bestFor: ["Jewelry and accessories", "Gift cards", "Wedding and party favors", "Samples", "Small cosmetics"],
    specs: baseSpecs({ "Material / stock": "SBS white or kraft board 14–18 pt" }),
    faqs: [
      { q: "What can I pack in a pillow box?", a: "Lightweight items up to roughly 8 oz — jewelry, hair ties, soap bars, gift cards, candy and samples." },
      { q: "Do pillow boxes come assembled?", a: "They ship flat and fold into shape in a few seconds without glue." },
    ],
    related: ["custom-kraft-boxes", "custom-soap-boxes", "custom-tuck-end-boxes"],
  },
  {
    slug: "custom-shipping-boxes",
    name: "Shipping Boxes",
    h1: "Custom Printed Shipping Boxes",
    metaTitle: "Custom Shipping Boxes with Logo | Printed Corrugated Boxes",
    metaDescription:
      "Custom printed corrugated shipping boxes in any size. Single and double wall, kraft or white, printed with your logo. Built to survive US parcel and freight.",
    category: "style",
    shape: "shipper",
    tone: "kraft",
    summary: "Branded corrugated cartons that protect heavier orders.",
    intro: [
      "Custom shipping boxes are regular slotted cartons (RSC) made from corrugated board and printed with your logo. They protect heavier and bulkier products in transit and turn every delivery on a customer's porch into a branded billboard.",
      "We offer single-wall and double-wall corrugated in kraft or white, with flexographic or digital print, and can size each box to your product to reduce void fill and dimensional-weight shipping charges.",
    ],
    highlights: [
      { title: "Right-sized to cut shipping cost", text: "Custom dimensions lower dimensional weight and filler." },
      { title: "Single or double wall", text: "B, C and BC flute options for light to heavy loads." },
      { title: "Branded on the doorstep", text: "Your logo is seen by the customer — and their neighbors." },
      { title: "Recyclable", text: "Corrugated is the most recycled packaging material in the US." },
    ],
    bestFor: ["E-commerce fulfillment", "Heavy or bulky products", "Wholesale and B2B", "Multi-item orders"],
    specs: baseSpecs({
      "Material / stock": "Single wall (B, C flute) or double wall (BC flute), kraft or white",
      Printing: "1–4 color flexo or full-color digital",
      Finishing: "Uncoated or aqueous coating",
    }),
    faqs: [
      { q: "What is the difference between a mailer box and a shipping box?", a: "A mailer box has a built-in folding lid and is designed for presentation. A shipping box (RSC) has four top flaps that are taped shut and is built mainly for strength and cost." },
      { q: "Which flute do I need?", a: "B-flute suits most products under 20 lb. C-flute adds cushioning, and double-wall BC is for heavy or high-value items." },
    ],
    related: ["custom-mailer-boxes", "custom-kraft-boxes", "custom-apparel-boxes"],
  },
  {
    slug: "custom-cosmetic-boxes",
    name: "Cosmetic Boxes",
    h1: "Custom Cosmetic Boxes",
    metaTitle: "Custom Cosmetic Boxes | Printed Makeup & Skincare Packaging",
    metaDescription:
      "Custom cosmetic and skincare boxes for lipstick, serum, cream, palettes and gift sets. Foil, spot UV, soft-touch finishes and inserts. From 100 units.",
    category: "industry",
    shape: "tuck",
    tone: "rose",
    summary: "Packaging for lipstick, serums, creams and beauty sets.",
    intro: [
      "In beauty, the box is often the first thing a customer touches. Custom cosmetic boxes have to look premium on a shelf, photograph well on social media and carry the ingredient and regulatory information your product needs.",
      "We make cosmetic packaging for lipsticks, lip gloss, serums and dropper bottles, creams and jars, eyeshadow palettes, nail polish and complete gift sets — as tuck end cartons, rigid magnetic boxes, sleeves and display boxes, with foil, spot UV, embossing and soft-touch lamination.",
    ],
    highlights: [
      { title: "Luxury finishes", text: "Gold or holographic foil, spot UV, emboss and velvet soft-touch." },
      { title: "Bottle and jar inserts", text: "Paperboard or foam inserts keep glass from moving in transit." },
      { title: "Room for compliance", text: "Panels sized for ingredient lists, barcodes and FDA-required details." },
      { title: "Consistent color", text: "Pantone matching keeps your brand color identical across SKUs." },
    ],
    bestFor: ["Lipstick and lip gloss", "Serums and dropper bottles", "Creams and jars", "Palettes", "Beauty gift sets"],
    specs: baseSpecs(),
    faqs: [
      { q: "Can you match my brand's Pantone color?", a: "Yes. We print Pantone (PMS) spot colors and supply a printed proof so your color stays consistent across every product line." },
      { q: "Which box style is best for skincare bottles?", a: "Tuck end cartons with a paperboard insert are the most cost-effective. For premium launches, a rigid magnetic box with a foam insert looks and feels more luxurious." },
      { q: "Do you make lip balm packaging?", a: "Yes — individual lip balm boxes and counter display boxes that hold 12, 24 or more tubes." },
    ],
    related: ["custom-rigid-boxes", "custom-display-boxes", "custom-tuck-end-boxes"],
  },
  {
    slug: "custom-candle-boxes",
    name: "Candle Boxes",
    h1: "Custom Candle Boxes",
    metaTitle: "Custom Candle Boxes with Logo | Printed Candle Packaging",
    metaDescription:
      "Custom candle boxes for jar, tin and pillar candles. Rigid, tuck end and mailer styles with inserts that protect glass. Design support, ships across the USA.",
    category: "industry",
    shape: "rigid",
    tone: "sage",
    summary: "Protective, giftable boxes for jar, tin and pillar candles.",
    intro: [
      "Candles are bought as gifts more often than almost any other home product, so the box needs to look giftable and protect glass at the same time. Custom candle boxes do both: a sturdy structure and insert that keep the vessel from moving, and a printed design that tells the scent story.",
      "We make candle packaging for single jars, tins, pillars and multi-candle gift sets — in tuck end, two-piece rigid, sleeve and mailer styles — with kraft, white or fully printed finishes.",
    ],
    highlights: [
      { title: "Glass-safe inserts", text: "Die-cut inserts hold jars securely and stop rattling." },
      { title: "Gift-set layouts", text: "Multi-cavity boxes for trios and discovery sets." },
      { title: "Scent storytelling", text: "Print notes, burn time and safety warnings on side panels." },
      { title: "Kraft or premium", text: "From natural kraft to soft-touch rigid with foil." },
    ],
    bestFor: ["Jar candles", "Tin candles", "Pillar candles", "Candle gift sets", "Wax melts"],
    specs: baseSpecs(),
    faqs: [
      { q: "How do you protect glass candle jars in shipping?", a: "We use a die-cut paperboard or corrugated insert that holds the jar by its base and shoulder, combined with E-flute walls for shipped orders." },
      { q: "Can I put warning labels on the box?", a: "Yes. We'll leave space for burn instructions and safety warnings on the side or bottom panels." },
    ],
    related: ["custom-rigid-boxes", "custom-kraft-boxes", "custom-mailer-boxes"],
  },
  {
    slug: "custom-bakery-boxes",
    name: "Bakery Boxes",
    h1: "Custom Bakery Boxes",
    metaTitle: "Custom Bakery Boxes | Printed Cake, Cookie & Cupcake Boxes",
    metaDescription:
      "Custom printed bakery boxes for cakes, cupcakes, cookies, donuts and pastries. Food-safe board, windows and inserts. Ideal for bakeries and cafes across the USA.",
    category: "industry",
    shape: "display",
    tone: "white",
    summary: "Food-safe boxes for cakes, cupcakes, cookies and pastries.",
    intro: [
      "A custom bakery box keeps baked goods fresh and intact on the way home — and puts your bakery's name on every kitchen counter it lands on. Window boxes let customers see the product, while inserts keep cupcakes and macarons from sliding.",
      "We produce bakery packaging on food-safe paperboard with food-grade inks, in auto-lock, gable, window and lock-corner styles for cakes, cupcakes, cookies, donuts, brownies and pastries.",
    ],
    highlights: [
      { title: "Food-safe materials", text: "Food-grade board and inks suitable for direct contact with baked goods." },
      { title: "Window options", text: "Clear PET or compostable PLA windows show off the product." },
      { title: "Cupcake inserts", text: "Inserts for 1, 2, 4, 6 or 12 cupcakes." },
      { title: "Grease resistance", text: "Optional coating for buttery and oily pastries." },
    ],
    bestFor: ["Cakes", "Cupcakes", "Cookies and macarons", "Donuts", "Pastries and brownies"],
    specs: baseSpecs({ "Material / stock": "Food-grade SBS or kraft paperboard, E-flute for cakes" }),
    faqs: [
      { q: "Are your bakery boxes food safe?", a: "Yes. We use food-grade paperboard and inks suitable for direct contact with baked goods." },
      { q: "Can I get cupcake boxes with inserts?", a: "Yes — inserts for 1, 2, 4, 6 and 12 cupcakes are available in white or kraft." },
    ],
    related: ["custom-kraft-boxes", "custom-pillow-boxes", "custom-labels-and-stickers"],
  },
  {
    slug: "custom-soap-boxes",
    name: "Soap Boxes",
    h1: "Custom Soap Boxes",
    metaTitle: "Custom Soap Boxes | Printed Kraft & Window Soap Packaging",
    metaDescription:
      "Custom soap boxes for handmade and bar soaps. Kraft, window, sleeve and tuck styles with eco-friendly print. Low minimums for small brands.",
    category: "industry",
    shape: "tuck",
    tone: "kraft",
    summary: "Kraft, window and sleeve boxes for handmade bar soap.",
    intro: [
      "Handmade soap sells on scent, ingredients and story, and the box has to tell that story in a small space. Custom soap boxes protect the bar, let it breathe, and show customers what's inside with die-cut windows.",
      "We print soap packaging on kraft and white board — tuck end boxes, sleeves, window boxes and pillow boxes — with natural, eco-friendly finishes that suit artisan brands.",
    ],
    highlights: [
      { title: "Die-cut windows", text: "Let customers see and smell the bar without opening the box." },
      { title: "Natural kraft look", text: "Pairs perfectly with handmade and organic positioning." },
      { title: "Ingredient panels", text: "Clear space for ingredients and weight labeling." },
      { title: "Low minimums", text: "Suitable for small-batch and growing soap brands." },
    ],
    bestFor: ["Handmade bar soap", "Shampoo bars", "Bath bombs", "Gift sets"],
    specs: baseSpecs({ "Material / stock": "Kraft or SBS board 14–18 pt" }),
    faqs: [
      { q: "Can soap breathe inside the box?", a: "Yes. A die-cut window or vent holes allow cold-process soap to keep curing and release its scent." },
      { q: "Do you offer sleeves instead of full boxes?", a: "Yes. Printed sleeves are a low-cost option that leaves the bar partly visible." },
    ],
    related: ["custom-kraft-boxes", "custom-pillow-boxes", "custom-cosmetic-boxes"],
  },
  {
    slug: "custom-apparel-boxes",
    name: "Apparel Boxes",
    h1: "Custom Apparel Boxes",
    metaTitle: "Custom Apparel Boxes | Printed Clothing & T-Shirt Boxes",
    metaDescription:
      "Custom apparel boxes for t-shirts, hoodies, shoes and accessories. Mailers, rigid and two-piece styles with tissue and stickers. Design support included.",
    category: "industry",
    shape: "mailer",
    tone: "ink",
    summary: "Mailers and rigid boxes for clothing, shoes and accessories.",
    intro: [
      "Clothing brands live and die by the unboxing video. Custom apparel boxes present folded garments neatly, protect them in transit and give your brand a signature look that customers recognize instantly.",
      "We make apparel packaging as corrugated mailers for e-commerce, two-piece rigid boxes for premium pieces, and shoe boxes — finished with your logo, interior print, branded tissue and seal stickers.",
    ],
    highlights: [
      { title: "Garment-sized", text: "Shallow formats sized for folded tees, hoodies and knitwear." },
      { title: "Interior print", text: "A pattern or message under the lid elevates the reveal." },
      { title: "Tissue and stickers", text: "Branded tissue paper and seal stickers complete the look." },
      { title: "Shoe boxes", text: "Classic two-piece and drawer shoe boxes." },
    ],
    bestFor: ["T-shirts and hoodies", "Shoes and sneakers", "Lingerie", "Accessories", "Clothing gift boxes"],
    specs: baseSpecs(),
    faqs: [
      { q: "What box is best for shipping clothing?", a: "A corrugated mailer box is the best balance of protection, presentation and cost for e-commerce apparel." },
      { q: "Do you supply branded tissue paper?", a: "Yes — custom printed tissue and seal stickers can be added to any apparel box order." },
    ],
    related: ["custom-mailer-boxes", "custom-rigid-boxes", "custom-shipping-boxes"],
  },
  {
    slug: "custom-labels-and-stickers",
    name: "Labels & Stickers",
    h1: "Custom Labels & Stickers",
    metaTitle: "Custom Labels & Stickers | Printed Product Labels with Logo",
    metaDescription:
      "Custom printed product labels and stickers on rolls or sheets. Paper, vinyl, clear and kraft materials with gloss, matte or foil finishes.",
    category: "printing",
    shape: "label",
    tone: "white",
    summary: "Roll and sheet labels for jars, bottles, bags and boxes.",
    intro: [
      "Custom labels are the fastest way to brand jars, bottles, pouches and plain boxes. We print product labels and stickers on paper, white or clear BOPP vinyl and kraft stock — on rolls for machine or hand application, or on sheets.",
      "Every label can be die-cut to any shape and finished in gloss, matte, soft-touch or foil, with waterproof and oil-resistant options for cosmetics, food and beverage.",
    ],
    highlights: [
      { title: "Any shape", text: "Circle, square, oval or fully custom die-cut." },
      { title: "Waterproof options", text: "BOPP vinyl resists water, oil and refrigeration." },
      { title: "Rolls or sheets", text: "Rolls for fast application, sheets for small runs." },
      { title: "Seal stickers", text: "Branded stickers to close mailers, tissue and bags." },
    ],
    bestFor: ["Jars and bottles", "Pouches and bags", "Candles", "Box seals", "Food and beverage"],
    specs: baseSpecs({
      Sizes: "From 1\" × 1\" to 12\" × 12\", any shape",
      "Material / stock": "Paper, white BOPP, clear BOPP, kraft, metallic",
      Finishing: "Gloss, matte, soft-touch, foil",
      "Add-ons": "Numbering, variable data, perforation",
      "Minimum order": "From 100 units",
      "Turnaround": "10–12 business days after design approval",
    }),
    faqs: [
      { q: "Are your labels waterproof?", a: "BOPP vinyl labels are waterproof and oil-resistant — ideal for bath products, beverages and refrigerated food." },
      { q: "Can I get labels on a roll?", a: "Yes. Specify core size and unwind direction if you use a labeling machine." },
    ],
    related: ["custom-mailer-boxes", "custom-candle-boxes", "custom-bakery-boxes"],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const byCategory = (c: Category) => products.filter((p) => p.category === c);
