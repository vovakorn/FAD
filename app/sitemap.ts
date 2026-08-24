import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://zero-inbox.ru/", changeFrequency: "monthly", priority: 1 }];
}
