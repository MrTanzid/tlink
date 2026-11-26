import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ToastProvider } from "@/components/ui/toast";
import { ScrollToTopButton } from "@/components/ui/scroll-to-top";
import { GlobalJsonLd } from "@/components/seo/json-ld";
import { getAppBaseUrl } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", variable: "--font-display" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-mono" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0b0d10" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d10" },
  ],
};

const gaId = process.env.NEXT_PUBLIC_GA_ID || "G-13E7Y01PTS";
const baseUrl = getAppBaseUrl();

export const metadata: Metadata = {
  title: {
    default: "TLink | Free Link Management Platform: Short Links, Vector QR & Bio Pages",
    template: "%s | TLink",
  },
  description:
    "All-in-one free link management platform: permanent short URLs, lossless vector SVG QR codes, UTM builder, link safety scanner, and cookie-free redirect telemetry. By TTech.",
  keywords: [
    "TLink",
    "link management platform",
    "free URL shortener",
    "custom short link",
    "vector QR code generator SVG",
    "link in bio builder",
    "city level click analytics",
    "privacy friendly shortener",
    "geo targeted links",
    "bulk url shortener csv",
    "utm campaign builder GA4",
    "bitly free alternative",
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
    title: "TLink | Free Link Management Platform: Short Links, Vector QR & Bio Pages",
    description:
      "Fast, privacy-first link management. Shorten URLs, generate free vector SVG QR codes, build bio pages, and inspect click analytics without redirect cookies. By TTech.",
    url: baseUrl,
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
    title: "TLink | Free Link Management Platform & Vector QR Studio",
    description:
      "Permanent short links, lossless vector SVG QR codes, UTM builder, and real-time city click analytics with zero redirect cookies. By TTech.",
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
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
      : undefined,
  },
  other: {
    "google-adsense-account": "ca-pub-5610631594838389",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      style={{ colorScheme: "dark" }}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="dark" />
        <GlobalJsonLd url={baseUrl} />
        <link rel="icon" type="image/svg+xml" href="/icon.svg" />
        <link rel="icon" type="image/png" sizes="48x48" href="/icon-48x48.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/icon-96x96.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192x192.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
      </head>
      <body className="font-sans">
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
        {/* Google AdSense loaded lazily after page interactivity to preserve LCP/INP */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5610631594838389"
          crossOrigin="anonymous"
          strategy="lazyOnload"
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
