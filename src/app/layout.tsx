import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ToastProvider } from "@/components/ui/toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "TTech Link - Modern URL Shortener & Link Management",
    template: "%s | TTech Link",
  },
  description:
    "Shorten links, track clicks, generate customizable QR codes, and manage your marketing campaigns with privacy-friendly analytics.",
  keywords: [
    "URL shortener",
    "link management",
    "QR code generator",
    "click analytics",
    "custom short links",
    "UTM builder",
    "bulk link shortener",
  ],
  authors: [{ name: "TTech Link Team" }],
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  openGraph: {
    title: "TTech Link - Modern URL Shortener & Link Management",
    description: "Create short links in seconds, track clicks, and generate QR codes.",
    url: "/",
    siteName: "TTech Link",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ToastProvider>{children}</ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

