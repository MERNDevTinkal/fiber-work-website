import type { MetadataRoute } from "next";
import { BUSINESS_CONFIG } from "@/lib/business-config";

export default function sitemap(): MetadataRoute.Sitemap {
  // Set NEXT_PUBLIC_SITE_URL in .env.local to your live domain before deploying
  const baseUrl = BUSINESS_CONFIG.siteUrl || "https://example.com";

  return [
    {
      url: `${baseUrl}/`,
      lastModified: "2026-12-03",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
