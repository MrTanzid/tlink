import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { BLOG_POSTS } from "@/lib/blog/posts";
import { calculateReadingTime } from "@/lib/blog/reading-time";
import { BlogExplorer, BlogSummaryItem } from "@/components/blog/blog-explorer";

export default function BlogIndexPage() {
  const summaries: BlogSummaryItem[] = BLOG_POSTS.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    publishedAt: p.publishedAt,
    author: p.author,
    category: p.category,
    tags: p.tags,
    readTimeText: calculateReadingTime(p.content).text,
  }));

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <Header />

      <main id="main-content" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 w-full space-y-14">
        {/* Blog Hero Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-surface-2 text-foreground border border-border">
            <span className="w-1.5 h-1.5 rounded-full bg-palette-lime" aria-hidden="true" />
            <span>TLink Engineering &amp; Architecture Blog</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            Technical Insights for Modern Web Builders.
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            In-depth guides on high-concurrency edge routing, SSRF defense, zero-cookie redirect telemetry, and physical QR print physics. Written by developers, for developers.
          </p>
        </div>

        <BlogExplorer posts={summaries} />

        {/* Quick Tool Links */}
        <div className="pt-4 border-t border-border/60 flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground">
          <span>Explore Tools:</span>
          <Link href="/url-shortener" className="text-palette-lime hover:underline font-medium">URL Shortener</Link>
          <span>•</span>
          <Link href="/qr-code-generator" className="text-palette-lime hover:underline font-medium">Vector QR Studio</Link>
          <span>•</span>
          <Link href="/utm-builder" className="text-palette-lime hover:underline font-medium">GA4 UTM Builder</Link>
          <span>•</span>
          <Link href="/safety-checker" className="text-palette-lime hover:underline font-medium">Link Safety &amp; Expander</Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
