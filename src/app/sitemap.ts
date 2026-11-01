import { MetadataRoute } from "next";
import { getAppBaseUrl } from "@/lib/utils";
import { BLOG_POSTS } from "@/lib/blog/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getAppBaseUrl();
  const currentDate = new Date().toISOString();

  const staticRoutes = [
    "",
    // Localized landing pages for international SEO ranking
    "/es",
    "/ja",
    "/fr",
    "/de",
    "/pt",
    "/ko",
    "/it",
    "/docs",
    "/blog",
    "/faq",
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
    "/llms.txt",
  ];

  const blogRoutes = BLOG_POSTS.map((post) => `/blog/${post.slug}`);

  return [...staticRoutes, ...blogRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency:
      route === "" ||
      route === "/blog" ||
      route === "/docs" ||
      ["/es", "/ja", "/fr", "/de", "/pt", "/ko", "/it"].includes(route)
        ? "daily"
        : "weekly",
    priority:
      route === "" ||
      ["/es", "/ja", "/fr", "/de", "/pt", "/ko", "/it"].includes(route)
        ? 1.0
        : route === "/docs" || route === "/blog"
        ? 0.9
        : route.startsWith("/blog/")
        ? 0.8
        : 0.7,
  }));
}
