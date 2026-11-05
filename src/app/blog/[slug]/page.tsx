import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { BLOG_POSTS, BlogPost } from "@/lib/blog/posts";
import {
  ArrowLeft,
  Clock,
  User,
  Share2,
  Tag,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Sparkles,
  Bookmark,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) {
    return {
      title: "Article Not Found | TLink Blog",
    };
  }

  return {
    title: `${post.title} | TLink Engineering Blog`,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

// Parses inline markdown: [link](url), **bold**, `code`, *italic*
function parseInlineMarkdown(text: string, keyPrefix: string = "inline"): React.ReactNode[] {
  if (!text) return [];

  // Match: [text](url) | **bold** | `code` | *italic*
  const regex = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`|\*([^*]+)\*)/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const fullMatch = match[0];
    const itemKey = `${keyPrefix}-${idx++}`;

    if (fullMatch.startsWith("[")) {
      const linkText = match[2];
      const linkUrl = match[3];
      const isInternal =
        linkUrl.startsWith("/") ||
        linkUrl.startsWith("https://tlink.bond") ||
        linkUrl.startsWith("https://www.tlink.bond");
      const cleanUrl = isInternal
        ? linkUrl.replace(/^https?:\/\/(www\.)?tlink\.bond/, "") || "/"
        : linkUrl;

      if (isInternal) {
        nodes.push(
          <Link
            key={itemKey}
            href={cleanUrl}
            className="text-palette-lime font-medium underline underline-offset-4 decoration-palette-lime/40 hover:decoration-palette-lime transition-colors"
          >
            {parseInlineMarkdown(linkText, `${itemKey}-link`)}
          </Link>
        );
      } else {
        nodes.push(
          <a
            key={itemKey}
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-palette-lime font-medium underline underline-offset-4 decoration-palette-lime/40 hover:decoration-palette-lime transition-colors inline-flex items-baseline gap-0.5"
          >
            <span>{parseInlineMarkdown(linkText, `${itemKey}-a`)}</span>
            <ExternalLink className="w-3 h-3 inline self-center opacity-70 ml-0.5" />
          </a>
        );
      }
    } else if (fullMatch.startsWith("**")) {
      const boldText = match[4];
      nodes.push(
        <strong key={itemKey} className="font-semibold text-foreground">
          {parseInlineMarkdown(boldText, `${itemKey}-b`)}
        </strong>
      );
    } else if (fullMatch.startsWith("`")) {
      const codeText = match[5];
      nodes.push(
        <code
          key={itemKey}
          className="px-1.5 py-0.5 rounded font-mono text-[13px] bg-surface-2 text-palette-lime border border-border/80"
        >
          {codeText}
        </code>
      );
    } else if (fullMatch.startsWith("*")) {
      const italicText = match[6];
      nodes.push(
        <em key={itemKey} className="italic text-foreground/90">
          {parseInlineMarkdown(italicText, `${itemKey}-i`)}
        </em>
      );
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  // Extract H2 headings for Table of Contents
  const tocHeadings = post.content
    .split("\n")
    .filter((l) => l.startsWith("## "))
    .map((l) => {
      const text = l.replace(/^##\s+/, "").replace(/\*\*(.*?)\*\*/g, "$1").trim();
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      return { text, id };
    });

  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `https://tlink.bond/blog/${post.slug}#article`,
        headline: post.title,
        description: post.excerpt,
        datePublished: post.publishedAt,
        author: {
          "@type": "Person",
          name: post.author.name,
          jobTitle: post.author.role,
        },
        publisher: {
          "@type": "Organization",
          name: "TLink",
          url: "https://tlink.bond",
          logo: {
            "@type": "ImageObject",
            url: "https://tlink.bond/logo.png",
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `https://tlink.bond/blog/${post.slug}`,
        },
        keywords: post.tags.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://tlink.bond/blog/${post.slug}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://tlink.bond",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Engineering & Growth Blog",
            item: "https://tlink.bond/blog",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: `https://tlink.bond/blog/${post.slug}`,
          },
        ],
      },
    ],
  };

  // Robust Markdown renderer
  const renderContent = (content: string) => {
    const lines = content.trim().split("\n");
    const elements: React.ReactNode[] = [];
    let inCodeBlock = false;
    let codeBuffer: string[] = [];
    let tableRows: string[][] = [];
    let listBuffer: { type: "ul" | "ol"; text: string; num?: string }[] = [];

    const flushTable = (keyIdx: number) => {
      if (tableRows.length > 0) {
        const headerRow = tableRows[0];
        const bodyRows = tableRows
          .slice(1)
          .filter((r) => !r.every((c) => /^[:\s-]+$/.test(c)));
        elements.push(
          <div
            key={`table-wrapper-${keyIdx}`}
            className="my-8 overflow-x-auto rounded-xl border border-border bg-card/60 shadow-sm"
          >
            <table className="w-full text-left text-sm border-collapse min-w-[500px]">
              <thead className="bg-muted/40 border-b border-border">
                <tr>
                  {headerRow.map((col, cIdx) => (
                    <th
                      key={`th-${cIdx}`}
                      className="p-3.5 sm:p-4 font-semibold text-foreground text-xs sm:text-sm tracking-tight"
                    >
                      {parseInlineMarkdown(col.trim(), `th-${keyIdx}-${cIdx}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {bodyRows.map((row, rIdx) => (
                  <tr
                    key={`tr-${rIdx}`}
                    className="hover:bg-muted/15 transition-colors"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={`td-${cIdx}`}
                        className="p-3.5 sm:p-4 text-foreground/85 text-xs sm:text-sm"
                      >
                        {parseInlineMarkdown(cell.trim(), `td-${keyIdx}-${rIdx}-${cIdx}`)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        tableRows = [];
      }
    };

    const flushList = (keyIdx: number) => {
      if (listBuffer.length === 0) return;
      const isOrdered = listBuffer[0].type === "ol";
      const items = [...listBuffer];
      listBuffer = [];

      if (isOrdered) {
        elements.push(
          <ol key={`ol-${keyIdx}`} className="my-5 space-y-2.5 pl-0 list-none">
            {items.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start text-[15px] sm:text-[16px] text-foreground/85 leading-relaxed"
              >
                <span className="font-mono text-xs font-bold text-palette-lime shrink-0 mr-3 mt-1 min-w-[1.25rem]">
                  {item.num || `${idx + 1}.`}
                </span>
                <div className="flex-1">
                  {parseInlineMarkdown(item.text, `ol-${keyIdx}-${idx}`)}
                </div>
              </li>
            ))}
          </ol>
        );
      } else {
        elements.push(
          <ul key={`ul-${keyIdx}`} className="my-5 space-y-2.5 pl-0 list-none">
            {items.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start text-[15px] sm:text-[16px] text-foreground/85 leading-relaxed"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-palette-lime shrink-0 mt-2.5 mr-3" />
                <div className="flex-1">
                  {parseInlineMarkdown(item.text, `ul-${keyIdx}-${idx}`)}
                </div>
              </li>
            ))}
          </ul>
        );
      }
    };

    lines.forEach((rawLine, idx) => {
      const line = rawLine;

      // Skip markdown image tags completely per user instructions
      if (line.trim().startsWith("![") && line.trim().endsWith(")")) {
        return;
      }

      // Code blocks
      if (line.startsWith("```")) {
        flushTable(idx);
        flushList(idx);
        if (inCodeBlock) {
          elements.push(
            <div
              key={`code-${idx}`}
              className="my-6 rounded-xl border border-border bg-surface-2/80 font-mono text-xs sm:text-sm overflow-x-auto shadow-sm"
            >
              <div className="flex items-center justify-between px-4 py-2 border-b border-border/60 bg-muted/30">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                  Terminal / Code
                </span>
              </div>
              <pre className="p-4 overflow-x-auto text-foreground/90 leading-relaxed font-mono">
                <code>{codeBuffer.join("\n")}</code>
              </pre>
            </div>
          );
          codeBuffer = [];
          inCodeBlock = false;
        } else {
          inCodeBlock = true;
        }
        return;
      }

      if (inCodeBlock) {
        codeBuffer.push(line);
        return;
      }

      // Markdown Tables
      if (line.trim().startsWith("|")) {
        flushList(idx);
        const cells = line.split("|").slice(1, -1);
        if (cells.length > 0) {
          tableRows.push(cells);
        }
        return;
      }

      // Lists
      if (line.startsWith("- ") || line.startsWith("* ")) {
        flushTable(idx);
        if (listBuffer.length > 0 && listBuffer[0].type !== "ul") {
          flushList(idx);
        }
        listBuffer.push({
          type: "ul",
          text: line.replace(/^[-*]\s+/, ""),
        });
        return;
      }

      const orderedMatch = line.match(/^(\d+\.)\s+(.*)$/);
      if (orderedMatch) {
        flushTable(idx);
        if (listBuffer.length > 0 && listBuffer[0].type !== "ol") {
          flushList(idx);
        }
        listBuffer.push({
          type: "ol",
          text: orderedMatch[2],
          num: orderedMatch[1],
        });
        return;
      }

      // If we reach non-table, non-list, flush previous buffers
      flushTable(idx);
      flushList(idx);

      // TL;DR Executive Summary Highlight Card
      if (line.startsWith("**TL;DR:**") || line.startsWith("TL;DR:")) {
        const cleanTldr = line.replace(/^\*\*TL;DR:\*\*\s*|^TL;DR:\s*/, "").trim();
        elements.push(
          <div
            key={`tldr-${idx}`}
            className="relative my-8 overflow-hidden rounded-2xl border border-palette-lime/30 bg-palette-lime/[0.04] p-6 sm:p-7 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-palette-lime/20 text-palette-lime">
                <Sparkles className="w-3.5 h-3.5" />
              </span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-palette-lime">
                Executive Summary
              </span>
            </div>
            <p className="text-[15px] sm:text-[16px] text-foreground/95 leading-relaxed font-normal">
              {parseInlineMarkdown(cleanTldr, `tldr-text-${idx}`)}
            </p>
          </div>
        );
        return;
      }

      // Headings
      if (line.startsWith("## ")) {
        const title = line.replace(/^##\s+/, "").trim();
        const headingId = title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
        elements.push(
          <h2
            key={`h2-${idx}`}
            id={headingId}
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground mt-12 mb-4 pt-6 border-t border-border/50 first:mt-6 first:border-0 first:pt-0 scroll-mt-24"
          >
            {parseInlineMarkdown(title, `h2-${idx}`)}
          </h2>
        );
      } else if (line.startsWith("### ")) {
        const title = line.replace(/^###\s+/, "").trim();
        const headingId = title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
        elements.push(
          <h3
            key={`h3-${idx}`}
            id={headingId}
            className="text-xl sm:text-2xl font-bold tracking-tight text-foreground mt-8 mb-3 scroll-mt-24"
          >
            {parseInlineMarkdown(title, `h3-${idx}`)}
          </h3>
        );
      } else if (line.startsWith("#### ")) {
        const title = line.replace(/^####\s+/, "").trim();
        elements.push(
          <h4
            key={`h4-${idx}`}
            className="text-base sm:text-lg font-bold text-foreground mt-6 mb-2"
          >
            {parseInlineMarkdown(title, `h4-${idx}`)}
          </h4>
        );
      } else if (line.startsWith("---")) {
        elements.push(<hr key={`hr-${idx}`} className="my-10 border-t border-border/50" />);
      } else if (line.startsWith("> ")) {
        elements.push(
          <blockquote
            key={`quote-${idx}`}
            className="my-6 pl-4 sm:pl-5 py-3 border-l-2 border-palette-lime bg-surface-1/40 rounded-r-xl italic text-foreground/85 text-[15px] sm:text-[16px] leading-relaxed"
          >
            {parseInlineMarkdown(line.replace(/^>\s*/, ""), `quote-${idx}`)}
          </blockquote>
        );
      } else if (line.trim() !== "") {
        elements.push(
          <p
            key={`p-${idx}`}
            className="text-[15px] sm:text-[16px] text-foreground/85 leading-[1.8] my-4 font-normal"
          >
            {parseInlineMarkdown(line.trim(), `p-${idx}`)}
          </p>
        );
      }
    });

    flushTable(lines.length);
    flushList(lines.length);

    return elements;
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors selection:bg-palette-lime/20 selection:text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Header />

      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 w-full space-y-10">
        {/* Back navigation */}
        <div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to Engineering & Growth Blog</span>
          </Link>
        </div>

        {/* Article Header */}
        <header className="space-y-5 border-b border-border/60 pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono uppercase font-semibold text-palette-lime bg-palette-lime/10 border border-palette-lime/25 px-2.5 py-0.5 rounded-full">
              {post.category}
            </span>
            <span className="text-xs font-mono text-muted-foreground flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
            <span className="text-border">•</span>
            <time className="text-xs font-mono text-muted-foreground">{post.publishedAt}</time>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold tracking-tight text-foreground leading-[1.18]">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed font-normal pt-1">
            {post.excerpt}
          </p>

          <div className="pt-3 flex items-center justify-between gap-4 border-t border-border/40">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-palette-lime/10 text-palette-lime font-mono font-bold flex items-center justify-center border border-palette-lime/30 text-sm">
                {post.author.name.charAt(0)}
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">{post.author.name}</p>
                <p className="text-[11px] text-muted-foreground">{post.author.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
              <ShieldCheck className="w-4 h-4 text-palette-lime" />
              <span className="hidden sm:inline">Zero Tracking Cookies</span>
            </div>
          </div>
        </header>

        {/* Table of Contents for deep navigation */}
        {tocHeadings.length >= 3 && (
          <nav
            aria-label="Table of contents"
            className="my-6 p-5 sm:p-6 rounded-2xl border border-border/70 bg-card/40 backdrop-blur-sm"
          >
            <div className="flex items-center gap-2 mb-3.5 text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">
              <Bookmark className="w-3.5 h-3.5 text-palette-lime" />
              <span>In this guide</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm">
              {tocHeadings.map((h, i) => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    className="text-muted-foreground hover:text-palette-lime transition-colors flex items-start gap-2.5 py-0.5 group"
                  >
                    <span className="font-mono text-[11px] text-palette-lime/70 mt-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="group-hover:underline underline-offset-4 leading-relaxed">
                      {h.text}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Article Body */}
        <article className="space-y-2">
          {renderContent(post.content)}
        </article>

        {/* Tags */}
        <div className="pt-8 border-t border-border/60 flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-muted-foreground mr-1">Related Topics:</span>
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-surface-2 text-muted-foreground border border-border"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Bottom CTA Box */}
        <div className="rounded-2xl border border-palette-lime/25 bg-gradient-to-br from-palette-lime/[0.04] to-card p-6 sm:p-8 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-6 my-10">
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono uppercase font-bold tracking-wider text-palette-lime">
              Free Link Infrastructure
            </span>
            <h4 className="font-bold text-foreground text-base sm:text-lg">
              Boost Your Next Campaign with City-Level Telemetry
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
              Generate privacy-friendly short links with real-time city routing, lossless vector SVG QR codes, and UTM analytics. 100% free forever by TTech.
            </p>
          </div>

          <Link href="/url-shortener">
            <Button size="lg" className="gap-2 rounded-xl text-xs sm:text-sm font-semibold shrink-0 bg-palette-lime text-black hover:brightness-105 glow-lime-sm">
              <span>Shorten Free Link</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Related articles */}
        {relatedPosts.length > 0 && (
          <div className="pt-8 border-t border-border/60 space-y-4">
            <h3 className="text-sm font-mono uppercase font-semibold tracking-wider text-muted-foreground">
              Continue Reading
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedPosts.map((rPost) => (
                <Link
                  key={rPost.slug}
                  href={`/blog/${rPost.slug}`}
                  className="group block p-4 rounded-xl border border-border bg-card/40 hover:bg-card hover:border-palette-lime/30 transition-all"
                >
                  <span className="text-[10px] font-mono text-palette-lime uppercase font-semibold">
                    {rPost.category}
                  </span>
                  <h4 className="text-sm font-bold text-foreground group-hover:text-palette-lime transition-colors mt-1 line-clamp-2">
                    {rPost.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {rPost.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-palette-lime mt-3 group-hover:translate-x-1 transition-transform">
                    <span>Read article</span>
                    <ChevronRight className="w-3 h-3" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
