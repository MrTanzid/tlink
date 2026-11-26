import React from "react";
import { getAppBaseUrl } from "@/lib/utils";

interface JsonLdProps {
  url?: string;
}

/**
 * Global Organization & WebSite schema for the root layout.
 * Page-specific WebApplication and BreadcrumbList schemas are emitted per route
 * via <ToolPageJsonLd /> to avoid duplicating homepage/FAQ schema across subpages.
 */
export function GlobalJsonLd({ url }: JsonLdProps) {
  const baseUrl = (url || getAppBaseUrl()).replace(/\/+$/, "");

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: "TLink",
        alternateName: [
          "TLink URL Shortener",
          "TLink Link Management",
          "TLink Vector QR Studio",
          "TLink by TTech",
        ],
        url: baseUrl,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/logo.png`,
          width: 512,
          height: 512,
          caption: "TLink Official Logo",
        },
        image: `${baseUrl}/logo.png`,
        sameAs: [
          "https://ttech.bond",
          "https://github.com/MrTanzid/tlink",
        ],
        email: "support@tlink.bond",
        contactPoint: {
          "@type": "ContactPoint",
          email: "support@tlink.bond",
          contactType: "customer support",
          availableLanguage: ["English"],
        },
        parentOrganization: {
          "@type": "Organization",
          name: "TTech",
          url: "https://ttech.bond",
        },
        description:
          "TLink is a fast, privacy-first URL shortening and link management platform providing permanent short links, lossless vector SVG QR codes, mobile bio pages, and city-level click analytics with zero redirect tracking cookies.",
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: "TLink",
        alternateName: "TLink Free URL Shortener",
        description:
          "Free URL shortener, custom QR code generator, UTM builder, and link-in-bio platform with edge redirects.",
        publisher: {
          "@id": `${baseUrl}/#organization`,
        },
        inLanguage: "en",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}

export const JsonLd = GlobalJsonLd;

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface ToolPageJsonLdProps {
  name: string;
  description: string;
  path: string;
  applicationCategory?: string;
  applicationSubCategory?: string;
  featureList?: string[];
  breadcrumbs?: BreadcrumbItem[];
}

/**
 * Page-scoped WebApplication + BreadcrumbList structured data.
 */
export function ToolPageJsonLd({
  name,
  description,
  path,
  applicationCategory = "UtilitiesApplication, BusinessApplication",
  applicationSubCategory = "Link Management & Web Utilities",
  featureList,
  breadcrumbs,
}: ToolPageJsonLdProps) {
  const baseUrl = getAppBaseUrl().replace(/\/+$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const pageUrl = cleanPath === "/" ? baseUrl : `${baseUrl}${cleanPath}`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebApplication",
      "@id": `${pageUrl}#webapp`,
      name,
      description,
      url: pageUrl,
      applicationCategory,
      applicationSubCategory,
      operatingSystem: "All modern web browsers, iOS, Android, macOS, Windows, Linux",
      browserRequirements: "Requires JavaScript and HTML5.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
      publisher: {
        "@id": `${baseUrl}/#organization`,
      },
      ...(featureList && featureList.length > 0 ? { featureList } : {}),
    },
  ];

  if (breadcrumbs && breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.name,
        item: item.path === "/" ? baseUrl : `${baseUrl}${item.path}`,
      })),
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }}
    />
  );
}
