import { baseSpecs, type Product } from "./base";

// Additional industry pages. Original copy; no certifications or compliance claims are made.
export const moreIndustries: Product[] = [
  {
    slug: "custom-jewelry-boxes",
    name: "Jewelry Boxes",
    h1: "Custom Jewelry Boxes with Logo",
    metaTitle: "Custom Jewelry Boxes with Logo | Printed Jewelry Packaging",
    metaDescription:
      "Custom jewelry boxes for rings, necklaces, earrings and bracelets. Rigid, drawer and magnetic styles with inserts and foil logos. From 100 units.",
    category: "industry",
    shape: "rigid",
    tone: "ink",
    summary: "Small rigid, drawer and magnetic boxes with inserts that hold every piece.",
    intro: [
      "Jewelry packaging has one job above all: make a small object feel valuable before it is even seen. A well-made box with a crisp foil logo and a snug insert does that instantly, and it gives the customer a place to keep the piece afterwards.",
      "We make jewelry boxes as rigid lid-and-base boxes, sliding drawer boxes and magnetic closure boxes, with card, foam or velvet-feel inserts cut for rings, earrings, pendants and bracelets.",
    ],
    highlights: [
      { title: "Inserts for each piece", text: "Ring slots, earring cards, necklace pads and bracelet cushions." },
      { title: "Small-format precision", text: "Tight tolerances so lids and drawers fit perfectly at small sizes." },
      { title: "Foil and emboss", text: "Metallic foils and blind embossing suit minimal jewelry branding." },
      { title: "Matching sets", text: "Ring, earring and necklace boxes in one consistent design." },
    ],
    bestFor: ["Rings", "Earrings", "Necklaces and pendants", "Bracelets and watches", "Bridal and gift sets"],
    specs: baseSpecs({
      Sizes: "Fully custom, including small ring and earring sizes",
      "Material / stock": "Rigid chipboard wrapped in paper; paperboard for drawer and tuck styles",
      "Add-ons": "Foam, card or velvet-feel inserts, ribbon pulls, magnetic closures",
    }),
    sections: [
      {
        h: "Choosing a jewelry box style",
        body: [
          "Lid-and-base boxes are the classic choice for rings and earrings. Drawer boxes feel playful and are popular with independent brands. Magnetic boxes suit higher-value pieces and gift sets, because they open like a book and can be kept.",
          "Whatever the style, the insert matters most. Send us the piece or its dimensions, and we will plan an insert that holds it straight and centred when the box is opened.",
        ],
      },
    ],
    faqs: [
      { q: "Can you make very small boxes?", a: "Yes. Ring and earring boxes are made to your exact size." },
      { q: "Do you supply the inserts?", a: "Yes. Inserts are made to fit your pieces and the box together." },
      { q: "Can I order different sizes in one design?", a: "Yes. Many brands order ring, earring and necklace boxes in a matching design." },
    ],
    related: ["custom-magnetic-closure-boxes", "custom-sliding-drawer-boxes", "custom-two-piece-boxes"],
  },
  {
    slug: "custom-perfume-boxes",
    name: "Perfume Boxes",
    h1: "Custom Perfume Boxes",
    metaTitle: "Custom Perfume Boxes | Printed Fragrance Packaging",
    metaDescription:
      "Custom perfume and fragrance boxes with inserts that protect glass bottles. Rigid and folding carton styles with foil, emboss and spot UV.",
    category: "industry",
    shape: "rigid",
    tone: "rose",
    summary: "Fragrance boxes with snug inserts that protect glass and look luxurious.",
    intro: [
      "Perfume is sold on feeling, and the box is the first thing the customer touches. It needs to look as refined as the scent while holding a glass bottle firmly enough to survive shipping.",
      "We produce perfume packaging as folding cartons for retail shelves and rigid boxes for gift sets and premium launches. Inserts are cut to your bottle and cap so nothing moves inside.",
    ],
    highlights: [
      { title: "Bottle-fit inserts", text: "Card or foam inserts cradle the bottle and cap." },
      { title: "Luxury finishes", text: "Foil, embossing, spot UV and soft-touch lamination." },
      { title: "Retail or gift formats", text: "Folding cartons for shelves, rigid boxes for sets." },
      { title: "Room for details", text: "Panels for fragrance notes, volume and required text." },
    ],
    bestFor: ["Eau de parfum", "Body mists", "Fragrance gift sets", "Attar and oil perfumes", "Sample and discovery sets"],
    specs: baseSpecs({ "Add-ons": "Bottle inserts, neck holders, windows, magnetic closures" }),
    sections: [
      {
        h: "Protecting glass bottles",
        body: [
          "Glass bottles need to be held at the base and the neck. Send us the bottle dimensions including the cap, or a sample, and we will plan an insert that stops the bottle from moving.",
          "For e-commerce, ship the perfume box inside a corrugated mailer or shipper for an extra layer of protection.",
        ],
      },
    ],
    faqs: [
      { q: "Can you match the box to my bottle design?", a: "Yes. Share your bottle and brand files and we will align colours and finishes in the proof." },
      { q: "Do you make discovery and sample set boxes?", a: "Yes. Boxes with inserts for several small vials are a common request." },
    ],
    related: ["custom-cosmetic-boxes", "custom-rigid-boxes", "custom-magnetic-closure-boxes"],
  },
  {
    slug: "custom-coffee-and-tea-boxes",
    name: "Coffee & Tea Boxes",
    h1: "Custom Coffee & Tea Boxes",
    metaTitle: "Custom Coffee & Tea Boxes | Printed Tea Packaging",
    metaDescription:
      "Custom coffee and tea boxes for bags, pods, tins and loose leaf. Tuck end, tube and drawer styles in paperboard or kraft. From 100 units.",
    category: "industry",
    shape: "tuck",
    tone: "kraft",
    summary: "Boxes, tubes and sampler packs for tea bags, pods and loose leaf.",
    intro: [
      "Coffee and tea brands live or die on the shelf, where shoppers compare dozens of similar products. Strong packaging tells the origin story, shows the flavour notes and makes the brand easy to find again.",
      "We make tuck end boxes for tea bags and coffee pods, tubes for loose-leaf tea, drawer boxes for sampler sets and display boxes for counters. Kraft board suits natural and specialty brands; white board makes colours vivid.",
    ],
    highlights: [
      { title: "Formats for every product", text: "Tea bags, pods, ground coffee bags, tins and loose leaf." },
      { title: "Sampler sets", text: "Drawer boxes and inserts for tasting collections." },
      { title: "Story panels", text: "Space for origin, roast level, brewing guide and flavour notes." },
      { title: "Kraft or white board", text: "Choose the natural look or bright, full-colour print." },
    ],
    bestFor: ["Tea bags", "Coffee pods", "Loose-leaf tea", "Coffee gift sets", "Café retail"],
    specs: baseSpecs({ "Material / stock": "SBS or kraft paperboard; ask about food-contact grade board or liners" }),
    sections: [
      {
        h: "Keeping products fresh",
        body: [
          "Most coffee and tea is sealed in an inner bag or wrapper, and the box protects and sells it. If the product will sit loose inside the box, tell us so we can plan a suitable liner or a tube with a food-contact inner layer.",
        ],
      },
    ],
    faqs: [
      { q: "Can you make boxes for coffee pods?", a: "Yes. Send us the pod size and the number per box and we will size the carton." },
      { q: "Do you make tea sampler boxes?", a: "Yes. Drawer and tuck boxes with dividers are popular for tasting sets." },
    ],
    related: ["custom-cylinder-tube-boxes", "custom-kraft-boxes", "custom-display-boxes"],
  },
  {
    slug: "custom-chocolate-boxes",
    name: "Chocolate Boxes",
    h1: "Custom Chocolate Boxes",
    metaTitle: "Custom Chocolate Boxes | Printed Chocolate & Candy Packaging",
    metaDescription:
      "Custom chocolate and candy boxes with inserts for truffles and bars. Rigid, drawer, sleeve and window styles. Printed to your size.",
    category: "industry",
    shape: "rigid",
    tone: "rose",
    summary: "Boxes with cavity inserts for truffles, bonbons and bars.",
    intro: [
      "Chocolate is an affordable luxury, and the box decides whether it feels like a treat or a gift. Good chocolate packaging keeps each piece in place, protects it from crushing and makes the moment of opening special.",
      "We make lid-and-base rigid boxes, drawer boxes, sleeves for bars and window boxes for confectionery, with inserts that hold truffles and bonbons in neat rows.",
    ],
    highlights: [
      { title: "Cavity inserts", text: "Trays with individual cavities keep each piece separate." },
      { title: "Bar sleeves and wraps", text: "Printed sleeves for single bars and bar gift sets." },
      { title: "Seasonal editions", text: "Change a sleeve or lid design for holidays without new tooling." },
      { title: "Gift-ready finishes", text: "Foil, emboss and ribbon pulls for premium boxes." },
    ],
    bestFor: ["Truffles and bonbons", "Chocolate bars", "Holiday gift boxes", "Wedding favours", "Corporate gifting"],
    specs: baseSpecs({ "Material / stock": "Rigid chipboard or paperboard; ask about food-contact grade inserts" }),
    sections: [
      {
        h: "Planning the insert",
        body: [
          "Tell us the number of pieces and the size of each one. The insert is then laid out so the box closes without pressing on the chocolates.",
        ],
      },
    ],
    faqs: [
      { q: "Do you supply the inner tray?", a: "We can plan the box around a tray you already use or arrange a card insert. Tell us what touches the chocolate when you request a quote." },
      { q: "Can I order holiday versions?", a: "Yes. Many brands keep one box and change the lid or sleeve design for each season." },
    ],
    related: ["custom-sliding-drawer-boxes", "custom-bakery-boxes", "custom-gift-boxes"],
  },
  {
    slug: "custom-gift-boxes",
    name: "Gift Boxes",
    h1: "Custom Gift Boxes with Logo",
    metaTitle: "Custom Gift Boxes with Logo | Printed Corporate Gift Boxes",
    metaDescription:
      "Custom printed gift boxes for brands, events and corporate gifting. Rigid, magnetic, two-piece and mailer styles with inserts. From 100 units.",
    category: "industry",
    shape: "rigid",
    tone: "ink",
    summary: "Branded gift boxes for corporate gifts, events and retail gift sets.",
    intro: [
      "A gift box is packaging that is meant to be noticed. Whether it holds a corporate thank-you, an event kit or a retail gift set, it should look considered, feel solid and carry your brand without shouting.",
      "We make gift boxes in rigid, magnetic and two-piece styles for premium gifting, and in corrugated mailer styles when the gift travels by post. Inserts hold several items in a clean layout.",
    ],
    highlights: [
      { title: "Multi-item layouts", text: "Inserts that arrange several products neatly." },
      { title: "Keepsake quality", text: "Rigid and magnetic boxes that recipients keep and reuse." },
      { title: "Ships by post", text: "Printed mailers for gifts sent to remote teams and clients." },
      { title: "Personal touches", text: "Inside-lid messages, ribbon pulls and branded tissue." },
    ],
    bestFor: ["Corporate gifts", "Employee welcome kits", "Event and conference kits", "Holiday gift sets", "Retail gift sets"],
    specs: baseSpecs({ "Add-ons": "Multi-item inserts, ribbon, tissue, message cards, magnetic closures" }),
    sections: [
      {
        h: "Gift boxes that travel",
        body: [
          "If gifts are handed over in person, a rigid or magnetic box gives the best impression. If they are posted to homes or offices, a printed corrugated mailer protects the contents and still opens like a gift.",
        ],
      },
    ],
    faqs: [
      { q: "Can you pack several items in one box?", a: "We design the box and insert to hold your items. Packing and fulfilment are arranged separately." },
      { q: "Can each box have a personal message?", a: "A printed message inside the lid is the same on every box. For individual names, add a printed card." },
    ],
    related: ["custom-magnetic-closure-boxes", "custom-two-piece-boxes", "custom-mailer-boxes"],
  },
  {
    slug: "custom-subscription-boxes",
    name: "Subscription Boxes",
    h1: "Custom Subscription Boxes",
    metaTitle: "Custom Subscription Boxes | Printed Mailer Boxes for Monthly Kits",
    metaDescription:
      "Custom printed subscription boxes that ship safely and open like a gift. Corrugated mailers printed inside and out, from 100 units.",
    category: "industry",
    shape: "mailer",
    tone: "white",
    summary: "Printed mailer boxes built for monthly kits and repeat unboxings.",
    intro: [
      "A subscription box is opened every month, often on camera. The box has to survive the postal network, look good on social media and stay affordable at scale, all at once.",
      "Most subscription brands use custom corrugated mailer boxes printed outside and inside. A printed inner lid, a branded insert and a consistent design make every delivery feel like part of the brand.",
    ],
    highlights: [
      { title: "Built for shipping", text: "Corrugated mailers go through carriers without an outer box." },
      { title: "Inside print", text: "A message or pattern inside the lid makes the reveal shareable." },
      { title: "Seasonal swaps", text: "Keep the box and change a sleeve, sticker or insert card." },
      { title: "Flat storage", text: "Mailers arrive flat and fold in seconds at your packing table." },
    ],
    bestFor: ["Beauty boxes", "Snack and food boxes", "Book and hobby boxes", "Pet boxes", "Apparel and sock clubs"],
    specs: baseSpecs({ "Material / stock": "E-flute or B-flute corrugated, white or kraft liner" }),
    sections: [
      {
        h: "Planning one box for changing contents",
        body: [
          "Your products may change every month. Size the box for the largest typical shipment and use a simple insert or crinkle paper to fill space when the box carries less.",
        ],
      },
    ],
    faqs: [
      { q: "What is the best box for a subscription kit?", a: "For most brands, a printed corrugated mailer box with a tuck front." },
      { q: "Can you print inside the box?", a: "Yes. Inside print is one of the most popular options for subscription boxes." },
    ],
    related: ["custom-mailer-boxes", "custom-shipping-boxes", "custom-labels-and-stickers"],
  },
  {
    slug: "custom-supplement-boxes",
    name: "Supplement Boxes",
    h1: "Custom Supplement Boxes",
    metaTitle: "Custom Supplement Boxes | Printed Vitamin & Bottle Cartons",
    metaDescription:
      "Custom supplement and vitamin boxes for bottles, jars and sachets. Auto-lock and tuck end cartons with room for labels and barcodes.",
    category: "industry",
    shape: "tuck",
    tone: "sage",
    summary: "Clean, information-rich cartons for bottles, jars and sachets.",
    intro: [
      "Supplement packaging has to do two things at once: look trustworthy on a crowded shelf and carry a lot of information clearly. Good structure and clean typography make both possible.",
      "We make auto-lock bottom and tuck end cartons for bottles and jars, display boxes for sachets and stick packs, and labels for the containers themselves.",
    ],
    highlights: [
      { title: "Strong bottoms for bottles", text: "Auto-lock bottoms carry heavier bottles and jars." },
      { title: "Space for information", text: "Panels for ingredients, directions and barcodes." },
      { title: "Matching labels", text: "Box and bottle labels printed in one consistent design." },
      { title: "Counter displays", text: "Display boxes for sachets and single-serve packs." },
    ],
    bestFor: ["Vitamin bottles", "Protein and powder jars", "Gummies", "Sachets and stick packs", "Herbal products"],
    specs: baseSpecs({ "Material / stock": "18–24 pt SBS or kraft paperboard" }),
    sections: [
      {
        h: "Your text, your responsibility",
        body: [
          "We print the text you supply exactly as approved in the proof. Regulatory wording, health statements and ingredient lists must be checked by your own team or advisor before you approve the artwork.",
        ],
      },
    ],
    faqs: [
      { q: "Can you print barcodes?", a: "Yes. Supply the barcode in your artwork and we will check it is printed at a scannable size and contrast." },
      { q: "Do you make labels for the bottles too?", a: "Yes. See our custom labels and stickers." },
    ],
    related: ["custom-auto-lock-bottom-boxes", "custom-labels-and-stickers", "custom-display-boxes"],
  },
  {
    slug: "custom-electronics-boxes",
    name: "Electronics Boxes",
    h1: "Custom Electronics Packaging Boxes",
    metaTitle: "Custom Electronics Boxes | Printed Packaging for Devices & Accessories",
    metaDescription:
      "Custom boxes for electronics, devices and accessories. Rigid, mailer and folding carton styles with protective inserts. From 100 units.",
    category: "industry",
    shape: "mailer",
    tone: "ink",
    summary: "Protective, clean-looking boxes for devices, chargers and accessories.",
    intro: [
      "Electronics buyers expect a clean, precise unboxing. The box should hold the device perfectly still, keep cables and accessories organised and feel as well-made as the product.",
      "We produce rigid lid-and-base boxes for premium devices, corrugated mailers for direct shipping and folding cartons for accessories on retail hooks, all with inserts sized to your components.",
    ],
    highlights: [
      { title: "Fitted inserts", text: "Card, foam or moulded pulp holds devices and accessories in place." },
      { title: "Layered unboxing", text: "Device on top, accessories underneath, manual in the lid." },
      { title: "Hang tabs", text: "Euro-slot hang tabs for accessories sold on retail hooks." },
      { title: "Clean, minimal print", text: "Precise registration and finishes suited to tech brands." },
    ],
    bestFor: ["Headphones and earbuds", "Chargers and cables", "Smart home devices", "Phone accessories", "Gaming accessories"],
    specs: baseSpecs({ "Add-ons": "Foam, card or moulded pulp inserts, hang tabs, windows" }),
    sections: [
      {
        h: "Protecting devices in transit",
        body: [
          "If the box ships directly to customers, choose a corrugated mailer or place the retail box inside a shipper. Fitted inserts matter more than thick walls: a device that cannot move is far less likely to be damaged.",
        ],
      },
    ],
    faqs: [
      { q: "Can the insert hold several parts?", a: "Yes. Multi-level inserts can hold the device, cables and a manual separately." },
      { q: "Do you make plastic-free inserts?", a: "Yes. Card and moulded pulp inserts are plastic-free alternatives to foam." },
    ],
    related: ["custom-rigid-boxes", "custom-mailer-boxes", "custom-auto-lock-bottom-boxes"],
  },
  {
    slug: "custom-wine-boxes",
    name: "Wine & Bottle Boxes",
    h1: "Custom Wine & Bottle Boxes",
    metaTitle: "Custom Wine Boxes | Printed Bottle Gift Boxes & Shippers",
    metaDescription:
      "Custom wine and bottle boxes for gifting, retail and shipping. Rigid, tube, gable and corrugated styles with bottle inserts. From 100 units.",
    category: "industry",
    shape: "shipper",
    tone: "kraft",
    summary: "Gift boxes, tubes and shippers made to hold bottles securely.",
    intro: [
      "Bottles are heavy, fragile and tall, so their packaging needs a strong structure. At the same time, a bottle gift box should look elegant enough to hand over without wrapping.",
      "We make rigid and magnetic bottle gift boxes, paper tubes, carry boxes with handles and corrugated shippers with dividers for one or several bottles.",
    ],
    highlights: [
      { title: "Bottle inserts", text: "Neck and base supports stop the bottle from moving." },
      { title: "Single or multi-bottle", text: "Gift boxes for one bottle, carriers and shippers for more." },
      { title: "Tubes and carry boxes", text: "Round tubes and handled boxes for retail and events." },
      { title: "Gift-ready finishes", text: "Foil, emboss and textured papers for premium bottles." },
    ],
    bestFor: ["Wine", "Olive oil and vinegar", "Sauces and syrups", "Non-alcoholic spirits", "Gift hampers"],
    specs: baseSpecs({ "Material / stock": "Rigid chipboard, wound paper tubes or corrugated board with dividers" }),
    sections: [
      {
        h: "Gift box or shipper?",
        body: [
          "A gift box presents the bottle; a corrugated shipper with dividers protects it in the post. Many brands use both: the gift box inside a plain shipper for online orders.",
        ],
      },
    ],
    faqs: [
      { q: "Can you make boxes for unusual bottle shapes?", a: "Yes. Send the bottle dimensions or a sample and we will size the box and insert." },
      { q: "Do you make multi-bottle boxes?", a: "Yes. Two, three and six-bottle formats with dividers are common." },
    ],
    related: ["custom-cylinder-tube-boxes", "custom-shipping-boxes", "custom-magnetic-closure-boxes"],
  },
];
