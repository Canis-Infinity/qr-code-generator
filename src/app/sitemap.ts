import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://qr-code-generator.iistw.com/",
      lastModified: new Date("2026-08-14"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
