import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "products/", "get-a-quote/", "about-us/", "contact-us/", "privacy-policy/", "terms-and-conditions/"];
  return [
    ...pages.map((p) => ({
      url: `${site.url}/${p}`,
      lastModified: now,
      priority: p === "" ? 1 : p === "products/" || p === "get-a-quote/" ? 0.8 : 0.4,
    })),
    ...products.map((p) => ({ url: `${site.url}/${p.slug}/`, lastModified: now, priority: 0.9 })),
  ];
}
