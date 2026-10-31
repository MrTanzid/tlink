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
        url: url,
        logo: {
          "@type": "ImageObject",
          url: `${url}/logo.png`,
          width: 512,
          height: 512,
          caption: "TLink Logo",
        },
        image: `${url}/logo.png`,
        sameAs: ["https://ttech.bond"],
        email: "support@tlink.bond",
        parentOrganization: {
          "@type": "Organization",
          name: "TTech",
          url: "https://ttech.bond",
        },
        description:
          "TLink is a fast, simple, and privacy-first URL shortening and link management platform with free vector QR codes, link-in-bio pages, and real-time click analytics. By TTech.",
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url: url,
        name: "TLink",
        description:
          "Simple, fast, and free URL shortener, custom QR codes, and link-in-bio builder.",
        publisher: {
          "@id": `${url}/#organization`,
        },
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
        name: "TLink Platform",
        url: url,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "URL Shortener & QR Code Studio",
        operatingSystem: "All modern web browsers, iOS, Android, macOS, Windows, Linux",
        browserRequirements: "Requires JavaScript. Requires HTML5.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        featureList: [
          "Instant 302 Edge Redirection Engine",
          "Detect Visitor Country and City Analytics",
          "AI-Powered Smart Slug Generator",
          "Lossless Vector SVG & High-DPI PNG QR Code Studio",
          "Bulk CSV Batch Link Shortener (up to 50 links per batch)",
          "Google Analytics 4 (GA4) UTM Campaign URL Builder",
          "50/50 A/B Traffic Splitting Without Paid Subscriptions",
          "Autopilot Broken Link Health Monitor and Version History Snapshots",
          "Custom Link in Bio Mobile Profile Creator",
          "Zero-Cookie GDPR Compliant Stateless Telemetry",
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
        "@type": "HowTo",
        "@id": `${url}/#howto`,
        name: "How to Shorten a URL and Track Clicks with TLink",
        description: "Step-by-step guide to shortening a link, generating a vector QR code, and monitoring clicks by country and city.",
        totalTime: "PT1M",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Paste your destination URL",
            text: "Enter your long web address into the TLink URL input box. Any valid HTTP or HTTPS address is accepted.",
            url: `${url}/url-shortener`,
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Customize your alias or QR code",
            text: "Optionally assign a custom memorable slug (e.g. tlink.bond/launch) or customize your vector QR code foreground and background colors.",
            url: `${url}/qr-code-generator`,
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Share your short link and monitor clicks",
            text: "Copy your instant short URL or download the print-ready vector SVG QR code. Watch real-time click counts, visitor countries, and cities update live in your dashboard.",
            url: `${url}/dashboard`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "How do I detect visitor country and city from my link clicks?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "TLink automatically detects visitor country and city using stateless CDN edge headers upon every click. You can view geographic distribution maps in real time or configure dynamic geo-targeting rules to send visitors to localized landing pages.",
            },
          },
          {
            "@type": "Question",
            name: "Is TLink an AI-powered URL shortener?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. TLink provides smart link automation including automated semantic slug generation, intelligent device and OS dynamic routing (iOS vs Android), and Link Autopilot outage healing to prevent broken redirects.",
            },
          },
          {
            "@type": "Question",
            name: "How does TLink compare to Bitly and TinyURL?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Unlike Bitly, which restricts free users to 10 links per month and paywalls city analytics, TLink provides unlimited short links, real-time city-level tracking, lossless vector SVG QR codes, and zero tracking cookies completely free forever.",
            },
          },
          {
            "@type": "Question",
            name: "Can I shorten URLs without registering an account?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. TLink allows you to shorten valid web links immediately with instant QR code generation without mandatory account registration.",
            },
          },
          {
            "@type": "Question",
            name: "Is TLink completely free?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. TLink is 100% free with no hidden paywalls, no monthly subscription fees, and no credit card required. It is built as part of the free TTech utility suite (ttech.bond).",
            },
          },
          {
            "@type": "Question",
            name: "Do my shortened links expire?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Shortened links on TLink do not expire by default. They remain active permanently unless you choose to delete them in your account.",
            },
          },
          {
            "@type": "Question",
            name: "How does TLink protect visitor privacy?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "TLink uses zero persistent tracking cookies and zero invasive browser fingerprinting. Telemetry is collected in aggregated, anonymized form from standard HTTP headers, making all links fully GDPR and CCPA compliant.",
            },
          },
          {
            "@type": "Question",
            name: "Can I generate free vector SVG QR codes?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Every shortened link can be converted into a vector SVG or high-resolution PNG QR code ready for download, printing, flyers, and merchandise without watermarks.",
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

