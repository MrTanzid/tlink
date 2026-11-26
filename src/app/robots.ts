import { MetadataRoute } from "next";
import { getAppBaseUrl } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getAppBaseUrl();

  const standardAllow = [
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
    "/bitly-alternative",
    "/link-in-bio",
    "/app-store-link-generator",
    "/contact",
    "/help",
    "/ads.txt",
    "/manifest.webmanifest",
    "/logo.png",
    "/llms.txt",
    "/llms-full.txt",
  ];

  const standardDisallow = [
    "/dashboard",
    "/dashboard/*",
    "/admin",
    "/admin/*",
    "/api/*",
    "/verify*",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: standardAllow,
        disallow: standardDisallow,
      },
      // Microsoft Bing / Bingbot Optimization
      {
        userAgent: "bingbot",
        allow: standardAllow,
        disallow: standardDisallow,
      },
      {
        userAgent: "msnbot",
        allow: standardAllow,
        disallow: standardDisallow,
      },
      // Yandex Search Engine / YandexBot Optimization
      {
        userAgent: "YandexBot",
        allow: standardAllow,
        disallow: standardDisallow,
      },
      {
        userAgent: "Yandex",
        allow: standardAllow,
        disallow: standardDisallow,
      },
      // Googlebot and Googlebot-Image Favicon Crawler Optimization
      {
        userAgent: "Googlebot",
        allow: standardAllow,
        disallow: standardDisallow,
      },
      {
        userAgent: "Googlebot-Image",
        allow: "/",
      },
      // Google AdSense & Ads Bots
      {
        userAgent: "Mediapartners-Google",
        allow: "/",
      },
      {
        userAgent: "AdsBot-Google",
        allow: "/",
      },
      // AI Search Engines & Conversational Answer Bots (GEO & AOI Optimization)
      {
        userAgent: "OAI-SearchBot",
        allow: standardAllow,
        disallow: standardDisallow,
      },
      {
        userAgent: "Claude-SearchBot",
        allow: standardAllow,
        disallow: standardDisallow,
      },
      {
        userAgent: "Claude-User",
        allow: standardAllow,
        disallow: standardDisallow,
      },
      {
        userAgent: "GPTBot",
        allow: standardAllow,
        disallow: standardDisallow,
      },
      {
        userAgent: "ChatGPT-User",
        allow: standardAllow,
        disallow: standardDisallow,
      },
      {
        userAgent: "PerplexityBot",
        allow: standardAllow,
        disallow: standardDisallow,
      },
      {
        userAgent: "ClaudeBot",
        allow: standardAllow,
        disallow: standardDisallow,
      },
      {
        userAgent: "Google-Extended",
        allow: standardAllow,
        disallow: standardDisallow,
      },
      {
        userAgent: "Google-CloudVertexBot",
        allow: standardAllow,
        disallow: standardDisallow,
      },
      {
        userAgent: "Applebot-Extended",
        allow: standardAllow,
        disallow: standardDisallow,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
