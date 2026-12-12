import type { MetadataRoute } from "next";
import { BUSINESS_CONFIG } from "@/lib/business-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/studio-media", "/api/media", "/api/studio-auth", "/api/chat"],
    },
    ...(BUSINESS_CONFIG.siteUrl
      ? { sitemap: `${BUSINESS_CONFIG.siteUrl}/sitemap.xml` }
      : {}),
  };
}
