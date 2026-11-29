// Central business details. Everything marked TODO must be replaced with real,
// accurate information before launch — Google and customers both check this.
export const site = {
  name: "Printer Plus Packaging",
  shortName: "PrinterPlus",
  url: "https://printerpluspackaging.com",
  email: "sales@printerpluspackaging.com",
  phone: "+1 (000) 000-0000", // TODO: real US number (OpenPhone / Google Voice)
  phoneHref: "tel:+10000000000", // TODO
  whatsapp: "", // TODO: e.g. "https://wa.me/1XXXXXXXXXX"
  address: "", // TODO: real business address (leave empty until you have one)
  hours: "Mon–Fri, 9am–6pm EST",
  tagline: "Custom printed packaging, made in our own factory and shipped across the USA.",
  // Only keep promises you can honour on every order.
  usps: [
    { title: "Own Factory", text: "We print and convert in-house, so we control quality and lead times." },
    { title: "Design Support", text: "We help size the box to your product and check your artwork before printing." },
    { title: "Low Minimums", text: "Custom boxes from 100 units, so you can start small and reorder as you grow." },
    { title: "10–12 Day Production", text: "Business days after your design is approved, then shipped across the USA." },
  ],
  minOrder: "100 units", // confirmed by owner 2026-11-26
  turnaround: "10–12 business days", // after design approval — confirmed by owner 2026-11-26
};

export type Site = typeof site;
