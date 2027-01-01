import type { MetadataRoute } from "next";
import { pages } from "@/content/site";
import { url } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(pages).map((path) => ({ url: url(path) }));
}
