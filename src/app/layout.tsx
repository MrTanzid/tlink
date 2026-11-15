import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ToastProvider } from "@/components/ui/toast";
import { ScrollToTopButton } from "@/components/ui/scroll-to-top";
import { JsonLd } from "@/components/seo/json-ld";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#000000" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

const gaId = process.env.NEXT_PUBLIC_GA_ID || "G-13E7Y01PTS";
const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://tlink.bond";

export const metadata: Metadata = {
  title: {
    default: "TLink | Free URL Shortener, Custom QR Codes & Bio Pages",
    template: "%s | TLink",
  },
  description:
    "Fast, privacy-first URL shortener with free vector QR codes, bio pages, and real-time city click analytics with zero tracking cookies. By TTech.",
  keywords: [
    "TLink",
    "URL shortener",
    "detect visitor country",
    "free link shortener",
    "custom short link",
    "ai url shortener",
    "smart link generator",
    "free QR code generator",
    "vector QR code SVG",
    "link in bio builder",
    "click analytics",
    "privacy friendly shortener",
    "geo targeted links",
    "bulk url shortener csv",
    "utm campaign builder GA4",
    "bitly alternative free",
    "link safety checker",
    "TTech",
  ],
  authors: [{ name: "TLink by TTech", url: "https://ttech.bond" }],
  creator: "TLink",
  publisher: "TTech (ttech.bond)",
  metadataBase: new URL(baseUrl),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/icon-96x96.png"],
  },
  openGraph: {
    title: "TLink | Free URL Shortener, Custom QR Codes & Bio Pages",
    description:
      "Fast, simple, and privacy-first link management. Shorten URLs, generate free vector QR codes, and track real-time click analytics. By TTech.",
    url: "/",
    siteName: "TLink",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${baseUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "TLink - Modern URL Shortener & QR Studio",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TLink | Free URL Shortener & Link Management",
    description:
      "Simple, fast, and privacy-first URL shortener with free vector QR codes and real-time click stats. By TTech.",
    creator: "@tlinkbond",
    images: [`${baseUrl}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
  verification: {
    yandex: "76b3bfe36cccf0fe",
    other: {
      "yandex-verification": "76b3bfe36cccf0fe",
      ...(process.env.NEXT_PUBLIC_BING_VERIFICATION
        ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
        : {}),
    },
  },
  other: {
    "google-adsense-account": "ca-pub-5610631594838389",
    "yandex-verification": "76b3bfe36cccf0fe",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark" />
        <JsonLd url={baseUrl} />
        <meta name="yandex-verification" content="76b3bfe36cccf0fe" />
        {/* Resource Hints for High-Performance Critical Path */}
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        {/* Favicons explicitly declared for Googlebot-Favicons & Search Engines */}
        <link rel="icon" type="image/svg+xml" href="/icon.svg" />
        <link rel="icon" type="image/png" sizes="48x48" href="/icon-48x48.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/icon-96x96.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192x192.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <ToastProvider>
            {children}
            <ScrollToTopButton />
          </ToastProvider>
        </ThemeProvider>
        {/* Google AdSense */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5610631594838389"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        {/* Google tag (gtag.js) */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gaId}');
          `}
        </Script>
      </body>
    </html>
  );
}
