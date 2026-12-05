import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { site } from "@/lib/content";
import { barberShopJsonLd, jsonLdHtml } from "@/lib/schema";
import { baseUrl, isLive } from "@/lib/env";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: site.searchTitle,
  description: site.searchDescription,
  alternates: { canonical: "/" },
  // Hidden from search engines until launch (see lib/env.ts).
  ...(isLive ? {} : { robots: { index: false, follow: false } }),
  openGraph: {
    // Share image comes from app/opengraph-image.tsx.
    type: "website", url: "/", siteName: site.name, locale: "en_CA",
  },
  twitter: { card: "summary_large_image" },
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Built per render (hourly), so time-off dates in the business data stay current.
  const jsonLd = barberShopJsonLd();
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        {/* Background: tone sweep, marble, light pools, smoke (pure CSS, see .backdrop). */}
        <div className="backdrop" aria-hidden="true">
          <div className="marble" />
          <span /><span /><span />
          <div className="smoke" /><div className="smoke smoke--b" />
        </div>
        <script type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
