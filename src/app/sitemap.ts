import type { MetadataRoute } from "next";
import { COMPANY } from "@/data/company";
import { CAPABILITIES, INDUSTRIES } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/products", "/products/zezo-os", "/products/zezo-local",
    "/industries", ...INDUSTRIES.map((i) => `/industries/${i.slug}`),
    "/capabilities", ...CAPABILITIES.map((c) => `/capabilities/${c.slug}`),
    "/about", "/approach", "/trust", "/careers", "/contact", "/legal/privacy", "/legal/terms",
  ];
  return paths.map((p) => ({ url: `${COMPANY.url}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}
