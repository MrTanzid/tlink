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
          "/docs",
          "/blog",
          "/blog/*",
          "/faq",
          "/bio/*",
          "/about",
          "/privacy",
          "/terms",
          "/cookies",
          "/dmca",
          "/report-abuse",
          "/features",
          "/url-shortener",
          "/qr-code-generator",
          "/safety-checker",
          "/bulk-url-shortener",
          "/utm-builder",
          "/contact",
          "/help",
          "/ads.txt",
          "/llms.txt",
          "/llms-full.txt",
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
      {
        userAgent: "Mediapartners-Google",
        allow: "/",
      },
      {
        userAgent: "AdsBot-Google",
        allow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
