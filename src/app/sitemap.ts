import { MetadataRoute } from "next";
import { getAppBaseUrl } from "@/lib/utils";
import { BLOG_POSTS } from "@/lib/blog/posts";

const STATIC_PAGE_LASTMOD = "2026-11-26T00:00:00.000Z";

function parsePostDate(dateStr: string): string {
  const parsed = new Date(dateStr);
  return Number.isNaN(parsed.getTime()) ? STATIC_PAGE_LASTMOD : parsed.toISOString();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getAppBaseUrl();

  const staticRoutes: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }[] = [
    { path: "", priority: 1.0, changeFrequency: "daily" },
    { path: "/url-shortener", priority: 0.95, changeFrequency: "weekly" },
    { path: "/qr-code-generator", priority: 0.95, changeFrequency: "weekly" },
    { path: "/utm-builder", priority: 0.9, changeFrequency: "weekly" },
    { path: "/bulk-url-shortener", priority: 0.9, changeFrequency: "weekly" },
    { path: "/safety-checker", priority: 0.9, changeFrequency: "weekly" },
    { path: "/bitly-alternative", priority: 0.9, changeFrequency: "weekly" },
    { path: "/link-in-bio", priority: 0.85, changeFrequency: "weekly" },
    { path: "/app-store-link-generator", priority: 0.85, changeFrequency: "weekly" },
    { path: "/features", priority: 0.85, changeFrequency: "weekly" },
    { path: "/docs", priority: 0.85, changeFrequency: "weekly" },
    { path: "/blog", priority: 0.9, changeFrequency: "daily" },
    { path: "/faq", priority: 0.75, changeFrequency: "weekly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/help", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.6, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.5, changeFrequency: "monthly" },
    { path: "/terms", priority: 0.5, changeFrequency: "monthly" },
    { path: "/cookies", priority: 0.5, changeFrequency: "monthly" },
    { path: "/dmca", priority: 0.4, changeFrequency: "monthly" },
    { path: "/report-abuse", priority: 0.5, changeFrequency: "monthly" },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: STATIC_PAGE_LASTMOD,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: parsePostDate(post.updatedAt || post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticEntries, ...blogEntries];
}
