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

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) notFound();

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

  // Markdown renderer for headers, bold, code blocks, lists, and tables
  const renderContent = (content: string) => {
    const lines = content.trim().split("\n");
    const elements: React.ReactNode[] = [];
    let inCodeBlock = false;
    let codeBuffer: string[] = [];
    let tableRows: string[][] = [];

    const flushTable = (keyIdx: number) => {
      if (tableRows.length > 0) {
        const headerRow = tableRows[0];
        const bodyRows = tableRows.slice(1).filter((r) => !r.every((c) => /^[:\s-]+$/.test(c)));
        elements.push(
          <div key={`table-wrapper-${keyIdx}`} className="my-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  {headerRow.map((col, cIdx) => (
                    <th key={`th-${cIdx}`} className="p-3 font-semibold text-foreground">
                      {col.trim()}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {bodyRows.map((row, rIdx) => (
                  <tr key={`tr-${rIdx}`} className="hover:bg-muted/20 transition-colors">
                    {row.map((cell, cIdx) => (
                      <td key={`td-${cIdx}`} className="p-3 text-muted-foreground whitespace-nowrap">
                        {cell.trim().replace(/\*\*(.*?)\*\*/g, "$1")}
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

    lines.forEach((line, idx) => {
      if (line.startsWith("```")) {
        flushTable(idx);
        if (inCodeBlock) {
          elements.push(
            <div
              key={`code-${idx}`}
              className="my-5 p-4 rounded-xl border border-border bg-surface-2/60 font-mono text-xs overflow-x-auto text-foreground"
            >
              <pre>{codeBuffer.join("\n")}</pre>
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

      if (line.trim().startsWith("|")) {
        const cells = line.split("|").slice(1, -1);
        if (cells.length > 0) {
          tableRows.push(cells);
        }
        return;
      }

      flushTable(idx);

      if (line.startsWith("### ")) {
        elements.push(
          <h3 key={idx} className="text-xl sm:text-2xl font-bold text-foreground mt-8 mb-3 tracking-tight">
            {line.replace("### ", "")}
          </h3>
        );
      } else if (line.startsWith("#### ")) {
        elements.push(
          <h4 key={idx} className="text-base sm:text-lg font-bold text-foreground mt-6 mb-2">
            {line.replace("#### ", "")}
          </h4>
        );
      } else if (line.startsWith("---")) {
        elements.push(<hr key={idx} className="my-8 border-border" />);
      } else if (line.startsWith("> ")) {
        elements.push(
          <blockquote key={idx} className="my-4 pl-4 border-l-2 border-palette-lime text-xs sm:text-sm text-foreground/80 italic font-mono">
            {line.replace("> ", "")}
          </blockquote>
        );
      } else if (line.startsWith("- ") || line.startsWith("* ")) {
        elements.push(
          <li key={idx} className="text-xs sm:text-sm text-muted-foreground ml-5 list-disc leading-relaxed my-1">
            {line.replace(/^[-*]\s/, "")}
          </li>
        );
      } else if (/^\d+\.\s/.test(line)) {
        elements.push(
          <li key={idx} className="text-xs sm:text-sm text-muted-foreground ml-5 list-decimal leading-relaxed my-1">
            {line.replace(/^\d+\.\s/, "")}
          </li>
        );
      } else if (line.trim() !== "") {
        elements.push(
          <p key={idx} className="text-xs sm:text-sm text-muted-foreground leading-relaxed my-3 font-normal">
            {line}
          </p>
        );
      }
    });

    flushTable(lines.length);

    return elements;
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 w-full space-y-10">
        {/* Back navigation */}
        <div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Engineering Blog</span>
          </Link>
        </div>

        {/* Article Header */}
        <header className="space-y-4 border-b border-border pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono uppercase font-semibold text-palette-lime bg-palette-lime/10 border border-palette-lime/25 px-2.5 py-0.5 rounded-full">
              {post.category}
            </span>
            <span className="text-xs font-mono text-muted-foreground flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
            <span className="text-border">•</span>
            <time className="text-xs font-mono text-muted-foreground">{post.publishedAt}</time>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-[1.15]">
            {post.title}
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
            {post.excerpt}
          </p>

          <div className="pt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-surface-2 text-foreground font-mono font-bold flex items-center justify-center border border-border">
              {post.author.name.charAt(0)}
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">{post.author.name}</p>
              <p className="text-[11px] text-muted-foreground">{post.author.role}</p>
            </div>
          </div>
        </header>

        {/* Article Body */}
        <article className="prose dark:prose-invert max-w-none space-y-2">
          {renderContent(post.content)}
        </article>

        {/* Tags */}
        <div className="pt-6 border-t border-border flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-muted-foreground">Tags:</span>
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
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="font-bold text-foreground text-sm sm:text-base">
              Try TLink Free Today
            </h4>
            <p className="text-xs text-muted-foreground">
              Sub-100ms redirects, 50/50 A/B split routing, and lossless vector QR codes. 100% free forever.
            </p>
          </div>

          <Link href="/url-shortener">
            <Button size="sm" className="gap-2 rounded-xl text-xs font-semibold shrink-0 bg-palette-lime text-black hover:brightness-105 glow-lime-sm">
              <span>Shorten a Link</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}

