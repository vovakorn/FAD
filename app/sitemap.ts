import type { MetadataRoute } from "next";
import { sitemapEntries } from "./articles";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries();
}
