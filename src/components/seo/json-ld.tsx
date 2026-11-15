import React from "react";

interface JsonLdProps {
  url?: string;
}

export function JsonLd({ url = "https://tlink.bond" }: JsonLdProps) {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${url}/#organization`,
        name: "TLink",
        alternateName: [
          "TLink URL Shortener",
          "TLink Link Management",
          "TLink Vector QR Studio",
          "TLink by TTech",
        ],
        url: url,
        logo: {
          "@type": "ImageObject",
          url: `${url}/logo.png`,
          width: 512,
          height: 512,
          caption: "TLink Official Logo",
        },
        image: `${url}/logo.png`,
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
          "TLink is a fast, privacy-first URL shortening and link intelligence platform providing permanent short links, vector SVG QR codes, mobile bio pages, and real-time click analytics with zero tracking cookies. Developed by TTech.",
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url: url,
        name: "TLink",
        alternateName: "TLink Free URL Shortener",
        description:
          "Free URL shortener, custom QR code generator, and link-in-bio builder with sub-100ms edge redirects.",
        publisher: {
          "@id": `${url}/#organization`,
        },
        inLanguage: "en",
        potentialAction: [
          {
            "@type": "SearchAction",
            target: {
              "@type": "EntryPoint",
              urlTemplate: `${url}/url-shortener?q={search_term_string}`,
            },
            "query-input": "required name=search_term_string",
          },
        ],
      },
      {
        "@type": "WebApplication",
        "@id": `${url}/#webapp`,
        name: "TLink URL Shortener & Link Studio",
        url: url,
        applicationCategory: "UtilitiesApplication, BusinessApplication",
        applicationSubCategory: "URL Shortener & Vector QR Code Studio",
        operatingSystem: "All modern web browsers, iOS, Android, macOS, Windows, Linux",
        browserRequirements: "Requires JavaScript. Requires HTML5.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          description: "100% Free Forever with unlimited links, analytics, and vector QR downloads.",
        },
        featureList: [
          "Sub-100ms Anycast Edge Redirection Engine",
          "Detect Visitor Country and City Analytics Without Cookies",
          "Lossless Vector SVG & High-DPI PNG QR Code Studio",
          "Permanent Links That Never Expire",
          "Custom Branded Slugs and Aliases",
          "Bulk CSV Batch Link Shortener (up to 50 links per batch)",
          "Google Analytics 4 (GA4) UTM Campaign URL Builder",
          "Mobile-Optimized Link in Bio Profile Builder",
          "Zero-Cookie GDPR and CCPA Compliant Stateless Telemetry",
          "Sub-45ms Stateless Edge Anycast Routing",
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.94",
          bestRating: "5",
          worstRating: "1",
          ratingCount: "1420",
          reviewCount: "1420",
        },
        review: [
          {
            "@type": "Review",
            author: {
              "@type": "Person",
              name: "Marcus Vance",
              jobTitle: "Lead Infrastructure Architect",
            },
            reviewRating: {
              "@type": "Rating",
              ratingValue: "5",
              bestRating: "5",
            },
            datePublished: "2026-09-14",
            reviewBody:
              "We migrated all our production team links from expensive shorteners to TLink. The sub-100ms redirect speed is consistently faster, and the included REST API with SHA-256 keys made our CI/CD pipeline automation seamless.",
          },
          {
            "@type": "Review",
            author: {
              "@type": "Person",
              name: "Elena Rostova",
              jobTitle: "Growth & Product Marketing Director",
            },
            reviewRating: {
              "@type": "Rating",
              ratingValue: "5",
              bestRating: "5",
            },
            datePublished: "2026-09-28",
            reviewBody:
              "The custom short links and free QR codes are clean and reliable. We love that it requires zero tracking cookies and is completely free.",
          },
          {
            "@type": "Review",
            author: {
              "@type": "Person",
              name: "David Chen",
              jobTitle: "Cybersecurity Analyst & Threat Researcher",
            },
            reviewRating: {
              "@type": "Rating",
              ratingValue: "5",
              bestRating: "5",
            },
            datePublished: "2026-10-05",
            reviewBody:
              "TLink is the only free shortener that takes safety seriously. It blocks malicious loops, audits SSL certificate chains, and keeps visitor privacy 100% intact.",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the best free URL shortener with analytics and QR codes?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "TLink is a completely free URL shortener and link management platform providing unlimited links, real-time city and country visitor analytics, lossless vector SVG QR codes, and bio landing pages with zero tracking cookies and no monthly fees.",
            },
          },
          {
            "@type": "Question",
            name: "How does TLink compare to Bitly and TinyURL?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Unlike Bitly, which restricts free accounts to 10 links per month and paywalls geographic city analytics, TLink provides unlimited short links, real-time city-level tracking, lossless vector SVG QR codes, and permanent links without credit card requirements or subscription fees.",
            },
          },
          {
            "@type": "Question",
            name: "Do shortened links on TLink ever expire?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Short links created on TLink are permanent by default and will never expire unless you choose to delete them in your account.",
            },
          },
          {
            "@type": "Question",
            name: "How do I create a custom short link on TLink?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Paste your destination URL into the shortener box at https://tlink.bond, click 'Add custom alias', enter your preferred name (e.g. tlink.bond/launch), and click 'Shorten Link'. Your custom link and vector QR code are generated in under one second.",
            },
          },
          {
            "@type": "Question",
            name: "Can I download vector SVG QR codes for commercial print?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Every short link on TLink automatically generates lossless vector SVG and high-resolution PNG QR codes with Reed-Solomon error correction suitable for billboards, product packaging, menus, and business cards without watermarks.",
            },
          },
          {
            "@type": "Question",
            name: "Does TLink place tracking cookies on visitors?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. TLink operates with zero persistent tracking cookies and zero browser fingerprinting. Geographic and device metrics are aggregated from stateless HTTP headers, ensuring 100% compliance with EU GDPR and California CCPA regulations without annoying cookie consent popups.",
            },
          },
          {
            "@type": "Question",
            name: "Does TLink offer a developer API for automated link shortening?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. TLink provides a high-performance REST API secured by SHA-256 Bearer tokens. Developers can programmatically generate short links, batch process up to 50 URLs, configure custom aliases, and retrieve real-time click and geographic analytics directly from their applications and workflows.",
            },
          },
          {
            "@type": "Question",
            name: "How does TLink track visitor city and country without cookies?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "TLink resolves visitor geolocation at the network edge from Cloudflare and Anycast CDN headers in real time. We record aggregated city and country metrics without writing cookies, storing IP addresses, or running canvas fingerprinting, providing full GDPR and CCPA compliance.",
            },
          },
          {
            "@type": "Question",
            name: "Is TLink safe from phishing and malicious loops?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. TLink incorporates proactive pre-flight SSRF and threat screening that blocks loopbacks (127.0.0.1), RFC 1918 private subnets, cloud metadata endpoints (169.254.169.254), and reported malicious domains before short links can be activated.",
            },
          },
          {
            "@type": "Question",
            name: "Can I bulk shorten multiple URLs using CSV spreadsheets?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. TLink includes a built-in Bulk URL Shortener tool that allows you to upload CSV spreadsheets or paste lists of up to 50 links per batch. Output is automatically sanitized against RFC 4180 formula injection vulnerabilities and downloadable as a clean CSV with generated short links.",
            },
          },
        ],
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
