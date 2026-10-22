import { MetadataRoute } from "next";
import { getAppBaseUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getAppBaseUrl();
  const currentDate = new Date().toISOString();

  const publicRoutes = [
    "",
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
  ];

  return publicRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : route.includes("shortener") ? 0.9 : 0.7,
  }));
}

