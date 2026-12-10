import { baseSpecs, type Product } from "./base";

// Additional box styles. Copy is original; claims are limited to what the owner has confirmed
// (own factory, MOQ 100, 10–12 business days after design approval).
export const moreStyles: Product[] = [
  {
    slug: "custom-two-piece-boxes",
    name: "Two-Piece Boxes",
    h1: "Custom Two-Piece Boxes (Lid & Base)",
    metaTitle: "Custom Two-Piece Boxes with Lid | Printed Lid & Base Boxes",
    metaDescription:
      "Custom two-piece lid and base boxes in rigid or paperboard. Wrapped, printed and finished to your size — from 100 units, made in our own factory.",
    category: "style",
    shape: "rigid",
    tone: "ink",
    summary: "A separate lid and base that lifts off slowly — the classic premium gift box.",
    intro: [
      "A two-piece box is exactly what it sounds like: a base tray and a lid that slides down over it. It is the oldest premium packaging format there is, and still one of the most effective, because lifting a lid creates a small pause before the customer sees what is inside.",
      "We build two-piece boxes as rigid set-up boxes for luxury products, or from folding paperboard when you need a lighter, flat-shipping option. Both can be wrapped in printed paper, specialty stock or textured papers, and finished with foil, embossing or soft-touch lamination.",
    ],
    highlights: [
      { title: "Lid depth you choose", text: "Full-telescope lids cover the whole base; shallow lids show a band of contrasting base colour." },
      { title: "Rigid or folding", text: "Rigid chipboard for weight and presence, or paperboard that ships flat and saves freight." },
      { title: "Wrap in any paper", text: "Printed art paper, uncoated textured stock, kraft or coloured specialty papers." },
      { title: "Inserts built in", text: "Foam, card or moulded pulp inserts hold bottles, jars and devices in place." },
    ],
    bestFor: ["Apparel and shoes", "Gift sets", "Jewelry and watches", "Corporate gifts", "Luxury cosmetics"],
    specs: baseSpecs({
      "Material / stock": "Rigid chipboard (1.5–3 mm) wrapped in printed paper, or 18–24 pt paperboard",
      "Add-ons": "Ribbon pulls, foam or card inserts, thumb notch, base window, tissue",
    }),
    sections: [
      {
        h: "Full-telescope or shoulder lid?",
        body: [
          "A full-telescope lid is as deep as the base, so the closed box looks like one solid block. It is the strongest option and the one most people picture when they think of a shoe or apparel box.",
          "A shallow lid, or a shoulder box with a raised inner neck, shows part of the base when the box is closed. It lets you use two colours or two papers, and it gives the lid a precise, snug fit that feels expensive in the hand.",
        ],
      },
      {
        h: "How to size a two-piece box",
        body: [
          "Measure the product, or the product inside its insert, and add a small allowance on each side so it drops in without force. The lid is then made slightly larger than the base so it slides on smoothly without being loose.",
          "If you are unsure, send us the product dimensions and weight. We will recommend inside dimensions and the right board thickness before we prepare the proof.",
        ],
      },
    ],
    faqs: [
      { q: "Is a two-piece box the same as a rigid box?", a: "Not always. Two-piece describes the structure (lid plus base). It can be made from rigid chipboard or from folding paperboard, depending on your budget and how the box will be shipped." },
      { q: "Can the lid and base be different colours?", a: "Yes. Each part is wrapped separately, so you can use a printed lid with a plain base, or two contrasting papers." },
      { q: "Do two-piece boxes ship flat?", a: "Paperboard versions can ship flat. Rigid two-piece boxes are set up in the factory and ship assembled and nested where possible." },
      { q: "Can I add a ribbon to lift the lid?", a: "Yes. A ribbon pull or a thumb notch in the base makes the lid easier to remove, which is useful for snug-fitting lids." },
    ],
    related: ["custom-rigid-boxes", "custom-magnetic-closure-boxes", "custom-gift-boxes"],
  },
  {
    slug: "custom-magnetic-closure-boxes",
    name: "Magnetic Closure Boxes",
    h1: "Custom Magnetic Closure Boxes",
    metaTitle: "Custom Magnetic Closure Boxes | Printed Magnetic Gift Boxes",
    metaDescription:
      "Custom magnetic closure boxes with a hidden magnet flap. Rigid, wrapped and printed to your size with foil, emboss and inserts. From 100 units.",
    category: "style",
    shape: "rigid",
    tone: "ink",
    summary: "A hinged rigid box with a hidden magnet that closes with a soft click.",
    intro: [
      "Magnetic closure boxes are rigid boxes with a hinged lid that wraps over the front and closes on a hidden magnet. They open like a book, close with a quiet click and can be reopened again and again, which is why customers often keep them long after the product is gone.",
      "Each box is built by hand from rigid chipboard, wrapped in printed or specialty paper, and fitted with magnets concealed under the wrap. Collapsible versions fold flat for shipping and pop into shape in seconds, saving storage space for e-commerce brands.",
    ],
    highlights: [
      { title: "Reusable by design", text: "A box customers keep on a shelf keeps your logo in sight long after unboxing." },
      { title: "Collapsible option", text: "Fold-flat magnetic boxes cut storage and freight volume compared with fixed rigid boxes." },
      { title: "Inside print", text: "Print a message or pattern inside the lid so the reveal continues after opening." },
      { title: "Premium finishes", text: "Foil stamping, embossing, spot UV and soft-touch all work well on wrapped rigid board." },
    ],
    bestFor: ["Luxury cosmetics and skincare", "Watches and jewelry", "Premium spirits accessories", "PR and influencer kits", "Corporate gift sets"],
    specs: baseSpecs({
      "Material / stock": "1.5–3 mm rigid chipboard wrapped in printed art paper or specialty stock",
      "Add-ons": "Concealed magnets, ribbon pull, foam or card inserts, collapsible construction",
    }),
    sections: [
      {
        h: "Fixed or collapsible magnetic boxes",
        body: [
          "A fixed magnetic box is glued into its final shape in our factory. It is the most rigid option and ships assembled, so it takes up more space in transit.",
          "A collapsible magnetic box uses the same materials but folds flat. Your team opens it and it locks into shape using the magnets and a few strips of double-sided tape. For brands shipping large quantities, the saving in storage and freight is significant.",
        ],
      },
      {
        h: "Planning the inside of the box",
        body: [
          "Most magnetic boxes hold an insert: a card platform, a foam tray or a moulded pulp cradle. Tell us what the box needs to hold and we will plan the insert with the box so that products sit level and the lid closes cleanly.",
        ],
        list: ["Card inserts are recyclable and print-friendly", "Foam inserts protect fragile glass and electronics", "Moulded pulp is a plastic-free alternative to foam"],
      },
    ],
    faqs: [
      { q: "How strong are the magnets?", a: "Strong enough to keep the lid closed in normal handling, but easy to open with one hand. We size the magnets to the box and lid." },
      { q: "Can magnetic boxes go through the post?", a: "They are presentation boxes, so for shipping we recommend placing them inside a corrugated mailer or shipping box." },
      { q: "Can I print inside the lid?", a: "Yes. The inside paper can be printed with a message, pattern or brand colour." },
      { q: "Are collapsible magnetic boxes as strong as fixed ones?", a: "Once assembled they feel very similar. Fixed boxes are slightly stiffer, collapsible boxes are far easier to store and ship." },
    ],
    related: ["custom-rigid-boxes", "custom-two-piece-boxes", "custom-jewelry-boxes"],
  },
  {
    slug: "custom-sliding-drawer-boxes",
    name: "Drawer Boxes",
    h1: "Custom Sliding Drawer Boxes",
    metaTitle: "Custom Sliding Drawer Boxes | Printed Sleeve & Tray Boxes",
    metaDescription:
      "Custom sliding drawer boxes with a printed sleeve and pull-out tray. Rigid or paperboard, any size, ribbon pulls and inserts. From 100 units.",
    category: "style",
    shape: "rigid",
    tone: "rose",
    summary: "A tray that slides out of a printed sleeve, matchbox style.",
    intro: [
      "A drawer box is a tray that slides out of an outer sleeve, like a matchbox. The sliding movement is satisfying, it keeps small items secure, and it gives you two surfaces to design: the sleeve your customer sees first and the tray they discover inside.",
      "We make drawer boxes in rigid chipboard for jewelry, watches and luxury gifts, and in folding paperboard for lighter products such as soaps, tea and candy. A ribbon or a die-cut thumb notch makes the tray easy to pull.",
    ],
    highlights: [
      { title: "Two-stage reveal", text: "Customers slide the tray out to find the product, which turns opening into an experience." },
      { title: "Secure for small items", text: "The sleeve holds the tray closed, so small products cannot fall out." },
      { title: "Two design surfaces", text: "Print the sleeve with your brand and give the tray a contrasting colour or pattern." },
      { title: "Easy pull options", text: "Ribbon pulls, thumb notches or a die-cut finger hole." },
    ],
    bestFor: ["Jewelry", "Chocolate and candy", "Tea and coffee samplers", "Soaps", "Stationery and accessories"],
    specs: baseSpecs({
      "Material / stock": "Rigid chipboard wrapped in paper, or 16–24 pt SBS / kraft paperboard",
      "Add-ons": "Ribbon or thumb-notch pull, inserts with cut-outs, window in sleeve",
    }),
    sections: [
      {
        h: "Rigid or paperboard drawer?",
        body: [
          "Rigid drawer boxes are heavier and keep their shape after many openings, which suits jewelry and premium gifts that customers will keep.",
          "Paperboard drawer boxes are lighter, cost less per unit and ship flat. They are a strong choice for consumables like soap, candy and tea, where the box is part of the product experience but is not kept forever.",
        ],
      },
    ],
    faqs: [
      { q: "Can the sleeve have a window?", a: "Yes. A die-cut window in the sleeve shows the tray colour or the product inside." },
      { q: "Will the tray slide out by itself?", a: "We size the sleeve so the tray slides smoothly but stays in place when the box is tilted." },
      { q: "Can I add dividers to the tray?", a: "Yes. Card or foam dividers can hold several items, which is popular for sample sets." },
    ],
    related: ["custom-jewelry-boxes", "custom-sleeve-boxes", "custom-chocolate-boxes"],
  },
  {
    slug: "custom-sleeve-boxes",
    name: "Sleeve Boxes",
    h1: "Custom Printed Sleeve Boxes",
    metaTitle: "Custom Sleeve Boxes & Packaging Sleeves with Logo",
    metaDescription:
      "Custom printed packaging sleeves and sleeve boxes. Wrap a tray, box or product in a branded sleeve. Paperboard or kraft, from 100 units.",
    category: "style",
    shape: "tuck",
    tone: "sage",
    summary: "A printed band that slides over a tray or box to brand it at low cost.",
    intro: [
      "A packaging sleeve is a printed band that slides over a tray, box or product. It is one of the most cost-effective ways to brand packaging, because the sleeve carries all the design while the box underneath can stay plain.",
      "Sleeves are also the easiest way to run seasonal or limited editions: keep one standard box and change only the sleeve. We print sleeves on SBS paperboard, kraft board or specialty papers, with any finish you need.",
    ],
    highlights: [
      { title: "Lower print cost", text: "Print a sleeve instead of a full box and keep the inner box plain or single-colour." },
      { title: "Easy to update", text: "Change the sleeve for a new flavour, season or promotion without changing the box." },
      { title: "Works with many products", text: "Sleeves can wrap trays, rigid boxes, soap bars, food containers and more." },
      { title: "Room for information", text: "Use the sleeve for ingredients, barcodes and regulatory text." },
    ],
    bestFor: ["Soap bars", "Food trays and bakery", "Subscription box upgrades", "Seasonal editions", "Apparel and socks"],
    specs: baseSpecs({
      Sizes: "Made to fit your box, tray or product",
      "Material / stock": "14–24 pt SBS or kraft paperboard, specialty papers",
      "Add-ons": "Die-cut windows, tear-off tabs, belly bands",
    }),
    sections: [
      {
        h: "Sleeve, belly band or full box?",
        body: [
          "A full sleeve wraps around four sides and is open at both ends. A belly band is a narrower strip that wraps around the middle of a product. A full box encloses the product completely.",
          "If your product already has a box or tray, a sleeve gives you strong branding for a fraction of the cost. If the product needs protection on all sides, choose a tuck end or mailer box instead.",
        ],
      },
    ],
    faqs: [
      { q: "Can you make sleeves for boxes I already have?", a: "Yes. Send us the outside dimensions of your box or tray, or a sample, and we will size the sleeve to fit." },
      { q: "Do sleeves come flat?", a: "Yes. Sleeves are glued on one seam and delivered flat, ready to slide on." },
      { q: "Can a sleeve hold a product without a box?", a: "For flat products like soap bars or socks, yes. Heavier items usually need a tray or box inside the sleeve." },
    ],
    related: ["custom-soap-boxes", "custom-sliding-drawer-boxes", "custom-tuck-end-boxes"],
  },
  {
    slug: "custom-gable-boxes",
    name: "Gable Boxes",
    h1: "Custom Gable Boxes with Handle",
    metaTitle: "Custom Gable Boxes with Handle | Printed Carry Boxes",
    metaDescription:
      "Custom printed gable boxes with built-in carry handles for food, gifts and retail. Paperboard or kraft, any size, from 100 units.",
    category: "style",
    shape: "display",
    tone: "kraft",
    summary: "A carry box with a built-in handle, ideal for food, gifts and events.",
    intro: [
      "Gable boxes have a peaked top that folds into a built-in handle, so the box carries like a small bag. They are easy to assemble, stand up well on counters and give you a large, flat front panel for your logo.",
      "They are a favourite for bakery treats, takeaway meals, party favours and retail gifts. We print gable boxes on SBS or kraft paperboard, with an optional window so customers can see the contents.",
    ],
    highlights: [
      { title: "Built-in handle", text: "No separate bag needed, which saves cost at the counter." },
      { title: "Quick to assemble", text: "Auto-lock or tuck bottoms let staff set boxes up in seconds." },
      { title: "Large print panels", text: "Front and back panels are ideal for logos, menus and messages." },
      { title: "Window option", text: "A die-cut window shows off cupcakes, cookies or gifts." },
    ],
    bestFor: ["Bakery and cupcakes", "Takeaway food", "Party favours", "Retail gifts", "Event kits"],
    specs: baseSpecs({
      "Material / stock": "16–24 pt SBS or kraft paperboard; ask about food-contact grade board",
      "Add-ons": "Window with or without film, inserts, auto-lock bottom",
    }),
    sections: [
      {
        h: "Gable boxes for food",
        body: [
          "If the box will touch food directly, tell us when you request a quote so we can plan the right board and coating. For greasy or moist foods, a coated inner surface or a liner keeps the box clean and strong.",
        ],
      },
    ],
    faqs: [
      { q: "How much weight can a gable box carry?", a: "It depends on the size and board thickness. Tell us what goes inside and we will recommend a board that carries it safely." },
      { q: "Can I get gable boxes with a window?", a: "Yes, with or without a clear film over the window." },
      { q: "Do gable boxes ship flat?", a: "Yes. They are delivered flat and fold up quickly at your store or kitchen." },
    ],
    related: ["custom-bakery-boxes", "custom-kraft-boxes", "custom-window-boxes"],
  },
  {
    slug: "custom-hexagon-boxes",
    name: "Hexagon Boxes",
    h1: "Custom Hexagon Boxes",
    metaTitle: "Custom Hexagon Boxes | Printed Six-Sided Gift Boxes",
    metaDescription:
      "Custom hexagon boxes for candles, gifts, tea and cosmetics. Rigid or paperboard six-sided boxes, printed and finished to your size.",
    category: "style",
    shape: "tuck",
    tone: "rose",
    summary: "A six-sided box that stands out on any shelf.",
    intro: [
      "Hexagon boxes have six sides instead of four. That simple change makes them stand out on a shelf full of ordinary rectangles, and the shape suits round products such as candles, jars and tins.",
      "We produce hexagon boxes as rigid lid-and-base boxes for gifts and candles, or as folding paperboard boxes with tuck tops for lighter retail products.",
    ],
    highlights: [
      { title: "Instant shelf impact", text: "An unusual shape catches the eye before the design is even read." },
      { title: "Fits round products", text: "Candles, jars and tins sit naturally inside a six-sided box." },
      { title: "Six print panels", text: "Tell a story around the box, panel by panel." },
      { title: "Rigid or folding", text: "Choose rigid for gifting or folding paperboard for retail." },
    ],
    bestFor: ["Candles", "Tea and coffee", "Cosmetics jars", "Gift sets", "Confectionery"],
    specs: baseSpecs({ "Material / stock": "Rigid chipboard wrapped in paper, or 18–24 pt paperboard" }),
    sections: [
      {
        h: "Designing for six panels",
        body: [
          "On a hexagon box, a customer usually sees two or three panels at once. Put the logo on one main panel, product name on the next, and keep detailed text on the back panels. We will send the dieline so your designer can place artwork accurately.",
        ],
      },
    ],
    faqs: [
      { q: "Are hexagon boxes more expensive than square boxes?", a: "Usually a little, because the shape takes more cutting and gluing. The difference is smaller on folding paperboard than on rigid boxes." },
      { q: "Can hexagon boxes have inserts?", a: "Yes. Card or foam inserts can hold jars or candles in the centre." },
    ],
    related: ["custom-candle-boxes", "custom-gift-boxes", "custom-cylinder-tube-boxes"],
  },
  {
    slug: "custom-cylinder-tube-boxes",
    name: "Tube Boxes",
    h1: "Custom Cylinder & Tube Boxes",
    metaTitle: "Custom Paper Tube Packaging | Printed Cylinder Boxes",
    metaDescription:
      "Custom paper tube and cylinder boxes for tea, cosmetics, candles, apparel and bottles. Printed wraps, metallic finishes, from 100 units.",
    category: "style",
    shape: "rigid",
    tone: "sage",
    summary: "Round paper tubes with a lid — premium, sturdy and largely plastic-free.",
    intro: [
      "Tube boxes are round paper canisters with a lid, made by winding layers of paperboard into a strong cylinder and wrapping it in printed paper. They feel premium, protect their contents well and are a popular plastic-free alternative for many products.",
      "Tubes work for loose tea, coffee, cosmetics, candles, rolled apparel, posters and bottles. Choose a lift-off lid, a lid with a rolled edge or a shoulder neck for a tight, satisfying fit.",
    ],
    highlights: [
      { title: "Strong round walls", text: "Wound paperboard resists crushing better than many folding boxes." },
      { title: "360° design", text: "A continuous wrap lets your artwork flow all the way around." },
      { title: "Lid options", text: "Simple lift-off lid, shoulder neck or a rolled edge." },
      { title: "Mostly paper", text: "Paper tubes reduce plastic, especially with paper or card closures." },
    ],
    bestFor: ["Tea and coffee", "Cosmetics and skincare", "Candles", "Wine and spirits", "Posters and prints"],
    specs: baseSpecs({
      Sizes: "Custom diameter and height",
      "Material / stock": "Spiral or convolute wound paperboard wrapped in printed paper",
      "Add-ons": "Shoulder neck, metal or paper ends, inner liners, inserts",
    }),
    sections: [
      {
        h: "Measuring for a tube",
        body: [
          "For a tube, give us the inside diameter and the inside height your product needs. If the product is a bottle or jar, measure its widest point and its full height including the cap.",
        ],
      },
    ],
    faqs: [
      { q: "Are paper tubes food safe?", a: "Tubes can be made with a food-contact liner for loose tea, coffee and dry foods. Tell us the product when you request a quote." },
      { q: "Can the lid be a different colour?", a: "Yes. The lid and body can be wrapped in different papers or printed separately." },
    ],
    related: ["custom-coffee-and-tea-boxes", "custom-candle-boxes", "custom-wine-boxes"],
  },
  {
    slug: "custom-window-boxes",
    name: "Window Boxes",
    h1: "Custom Window Boxes",
    metaTitle: "Custom Window Boxes | Printed Boxes with Display Window",
    metaDescription:
      "Custom window boxes with a die-cut window to show your product. Tuck end, gable, bakery and rigid styles. With or without film, from 100 units.",
    category: "style",
    shape: "tuck",
    tone: "white",
    summary: "Let customers see the product through a die-cut window.",
    intro: [
      "Window boxes have a die-cut opening that shows the product inside. When the product itself is attractive, a window sells it better than any photo, and it helps customers choose a colour or flavour at a glance.",
      "Windows can be added to tuck end boxes, bakery boxes, gable boxes and rigid boxes. Leave the window open, or cover it with a clear film to keep dust out and protect food.",
    ],
    highlights: [
      { title: "Show the real product", text: "Customers trust what they can see." },
      { title: "Any window shape", text: "Circles, arches, rectangles or a shape that echoes your logo." },
      { title: "Film or open", text: "Clear film protects food and fragile items; open windows are fully plastic-free." },
      { title: "Works on many styles", text: "Tuck end, gable, bakery, sleeve and rigid boxes." },
    ],
    bestFor: ["Bakery and confectionery", "Soap and bath products", "Toys", "Cosmetics", "Apparel accessories"],
    specs: baseSpecs({ "Add-ons": "Window with clear film or open window, inserts to hold the product in view" }),
    sections: [
      {
        h: "Where to place the window",
        body: [
          "The window should frame the best part of the product, while leaving enough solid board around it for the box to stay strong. We check the window position on the dieline before printing.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need film on the window?", a: "For food, dust-sensitive products or small items that could fall out, yes. For larger products an open window works well and avoids plastic." },
      { q: "Will a window weaken the box?", a: "Slightly. We size the window and choose the board so the box stays strong." },
    ],
    related: ["custom-bakery-boxes", "custom-tuck-end-boxes", "custom-gable-boxes"],
  },
  {
    slug: "custom-auto-lock-bottom-boxes",
    name: "Auto-Lock Bottom Boxes",
    h1: "Custom Auto-Lock Bottom Boxes",
    metaTitle: "Custom Auto-Lock Bottom Boxes | Crash-Lock Folding Cartons",
    metaDescription:
      "Custom auto-lock (crash-lock) bottom boxes that pop open in one motion and carry heavier products. Printed paperboard, from 100 units.",
    category: "style",
    shape: "tuck",
    tone: "ink",
    summary: "A folding carton whose bottom locks itself in one motion.",
    intro: [
      "An auto-lock bottom box, also called a crash-lock box, is a folding carton with a pre-glued bottom. When you open the flat box, the bottom panels lock together automatically, so the box is ready to fill in a single motion.",
      "The locked bottom is stronger than a standard tuck end, which makes this style a good choice for heavier products such as bottles, jars, supplements and electronics, and for brands packing large volumes by hand.",
    ],
    highlights: [
      { title: "One-motion setup", text: "Pop the box open and the bottom locks; no folding or tape." },
      { title: "Stronger base", text: "A glued, locked bottom carries more weight than a tuck end." },
      { title: "Faster packing", text: "Saves time on every unit when you pack by hand." },
      { title: "Retail-ready", text: "Printed on all sides like any folding carton." },
    ],
    bestFor: ["Bottles and jars", "Supplements", "Electronics accessories", "Cosmetics", "Food products"],
    specs: baseSpecs({ "Material / stock": "18–24 pt SBS or kraft paperboard; light E-flute for heavier items" }),
    compare: {
      title: "Auto-lock bottom vs. tuck end",
      cols: ["", "Auto-lock bottom", "Reverse / straight tuck end"],
      rows: [
        ["Setup speed", "One motion", "Fold and tuck by hand"],
        ["Weight it carries", "Heavier products", "Light to medium products"],
        ["Unit price", "Slightly higher (extra gluing)", "Lower"],
        ["Best for", "Bottles, jars, supplements", "Cosmetics, small retail items"],
      ],
    },
    faqs: [
      { q: "Is auto-lock the same as crash-lock?", a: "Yes. Both names describe a box with a pre-glued bottom that locks when the box is opened." },
      { q: "Is the top also automatic?", a: "No. The top usually closes with a tuck flap so customers can open it easily." },
    ],
    related: ["custom-tuck-end-boxes", "custom-supplement-boxes", "custom-cosmetic-boxes"],
  },
];
