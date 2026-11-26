"use client";

import * as React from "react";
import Link from "next/link";
import { Clock, ArrowRight, Search, BookOpen } from "lucide-react";

export interface BlogSummaryItem {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  author: { name: string; role: string };
  category: string;
  tags: string[];
  readTimeText: string;
}

export function BlogExplorer({ posts }: { posts: BlogSummaryItem[] }) {
  const [search, setSearch] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All");

  const categories = ["All", "Engineering", "Security", "Growth & Privacy", "Hardware & Print", "Marketing & Strategy"];

  const filteredPosts = React.useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        q === "" ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q)) ||
        post.author.name.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [posts, search, selectedCategory]);

  const featuredPost = posts[0];

  return (
    <div className="space-y-12">
      {/* Search & Category Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-2 rounded-2xl border border-border bg-card shadow-subtle">
        <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto" role="group" aria-label="Filter articles by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? "bg-foreground text-background font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-surface-2"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <label htmlFor="blog-search-input" className="sr-only">
            Search articles
          </label>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" aria-hidden="true" />
          <input
            id="blog-search-input"
            type="search"
            placeholder="Search guides & topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 sm:h-9 pl-9 pr-3 rounded-xl border border-input bg-surface-1 text-base sm:text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors font-mono"
          />
        </div>
      </div>

      {/* Featured Article Hero */}
      {!search && selectedCategory === "All" && featuredPost && (
        <article className="p-6 sm:p-10 rounded-2xl border border-border bg-card space-y-6 hover:border-zinc-700 transition-colors group">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-palette-lime bg-palette-lime/10 border border-palette-lime/25 px-2.5 py-1 rounded-full">
              Featured Engineering Guide
            </span>
            <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-palette-lime" aria-hidden="true" />
                {featuredPost.readTimeText}
              </span>
              <span aria-hidden="true">/</span>
              <time>{featuredPost.publishedAt}</time>
            </div>
          </div>

          <div className="space-y-3">
            <Link href={`/blog/${featuredPost.slug}`}>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground group-hover:text-palette-lime transition-colors leading-snug">
                {featuredPost.title}
              </h2>
            </Link>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-4xl leading-relaxed">
              {featuredPost.excerpt}
            </p>
          </div>

          <div className="pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-surface-2 text-foreground font-mono text-xs font-bold flex items-center justify-center border border-border">
                {featuredPost.author.name.charAt(0)}
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">{featuredPost.author.name}</p>
                <p className="text-[10px] text-muted-foreground">{featuredPost.author.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex flex-wrap gap-1.5">
                {featuredPost.tags.slice(0, 3).map((t) => (
                  <span key={t} className="text-[10px] font-mono text-muted-foreground px-2 py-0.5 rounded bg-surface-2 border border-border">
                    #{t}
                  </span>
                ))}
              </div>
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-palette-lime hover:underline shrink-0"
              >
                <span>Read Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {/* Article Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between p-6 rounded-2xl border border-border bg-card hover:border-zinc-700 transition-colors space-y-4 group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                <span className="text-palette-lime font-semibold px-2 py-0.5 rounded bg-surface-2 border border-border">
                  {post.category}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-palette-lime" />
                  {post.readTimeText}
                </span>
              </div>

              <Link href={`/blog/${post.slug}`}>
                <h3 className="font-bold text-base text-foreground group-hover:text-palette-lime transition-colors leading-snug line-clamp-2">
                  {post.title}
                </h3>
              </Link>

              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between text-xs">
              <div>
                <p className="font-semibold text-foreground text-[11px]">{post.author.name}</p>
                <time className="text-[10px] font-mono text-muted-foreground">{post.publishedAt}</time>
              </div>
              <Link
                href={`/blog/${post.slug}`}
                className="font-medium text-palette-lime hover:underline flex items-center gap-1 text-xs"
              >
                <span>Read</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="text-center py-16 space-y-3 border border-dashed border-border rounded-2xl p-8">
          <BookOpen className="w-8 h-8 text-muted-foreground mx-auto" />
          <h3 className="text-base font-bold text-foreground">No articles match your query</h3>
          <p className="text-xs text-muted-foreground">
            Try adjusting your search terms or clearing the category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedCategory("All");
            }}
            className="text-xs font-semibold text-palette-lime hover:underline pt-2"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
