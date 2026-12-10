import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "products/", "box-styles/", "industries/", "guides/", "tools/", "tools/box-size-calculator/", "tools/box-finder/", "get-a-quote/", "about-us/", "contact-us/", "privacy-policy/", "terms-and-conditions/"];
  return [
    ...pages.map((p) => ({
      url: `${site.url}/${p}`,
      lastModified: now,
      priority: p === "" ? 1 : ["products/", "box-styles/", "industries/", "get-a-quote/"].includes(p) ? 0.8 : p.startsWith("tools") || p === "guides/" ? 0.7 : 0.4,
    })),
    ...products.map((p) => ({ url: `${site.url}/${p.slug}/`, lastModified: now, priority: 0.9 })),
    ...guides.map((g) => ({ url: `${site.url}/guides/${g.slug}/`, lastModified: new Date(g.updated), priority: 0.6 })),
  ];
}
