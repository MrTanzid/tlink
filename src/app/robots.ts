import { MetadataRoute } from "next";
import { getAppBaseUrl } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getAppBaseUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/url-shortener",
          "/qr-code-generator",
          "/bulk-url-shortener",
          "/utm-builder",
          "/features",
          "/about",
          "/contact",
          "/help",
          "/privacy",
          "/terms",
          "/report-abuse",
        ],
        disallow: [
          "/dashboard",
          "/dashboard/*",
          "/admin",
          "/admin/*",
          "/api/*",
          "/verify*",
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

