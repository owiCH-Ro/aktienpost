import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";

import { FloatingContact } from "@/components/floating-contact";
import { MetaPixel, MetaPixelNoscript } from "@/components/meta-pixel";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://stockpost.ai"),
  title: "stockpost.ai — Nasdaq trading signals for everyday investors",
  description:
    "stockpost.ai — Algorithmic Nasdaq 100 trading signals for everyday US investors. A rules-based strategy, backtested over 10 years. +859% over a decade. Starting at $49/month.",
  keywords: [
    "stock trading signals",
    "AI trading app",
    "algorithmic trading",
    "Nasdaq 100",
    "tech stocks",
    "investment strategy",
    "retail investors",
    "US stocks",
    "momentum trading",
    "swing trading",
  ],
  authors: [{ name: "stockpost.ai" }],
  openGraph: {
    title: "stockpost.ai — Nasdaq trading signals for everyday investors",
    description:
      "A rules-based Nasdaq 100 strategy, backtested over 10 years. Just 5 minutes per signal. 30-day free trial. Starting at $49/month.",
    url: "https://stockpost.ai",
    siteName: "stockpost.ai",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "stockpost.ai — Nasdaq trading signals for everyday investors",
    description:
      "A rules-based Nasdaq 100 strategy. Starting at $49/month. 30-day free trial.",
  },
  icons: {
    icon: "/favicon.svg",
  },
  robots: { index: true, follow: true },
};

// Explicit viewport so the meta tag is always present (Next.js auto-injects
// a sensible default, but we want full control on mobile).
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-US" className={`${inter.variable} ${serif.variable}`}>
      <head>
        <MetaPixel />
      </head>
      <body>
        <MetaPixelNoscript />
        {children}
        <FloatingContact />
      </body>
    </html>
  );
}
