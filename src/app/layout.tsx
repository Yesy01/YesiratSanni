import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { siteUrl } from "../../site.config.mjs";
import "./globals.css";

const metadataBase = new URL(siteUrl);

const sora = localFont({
  src: [
    {
      path: "../../public/fonts/sora-latin.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-sora",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const ibmPlexMono = localFont({
  src: [
    {
      path: "../../public/fonts/ibm-plex-mono-400-latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/ibm-plex-mono-500-latin.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/ibm-plex-mono-600-latin.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/ibm-plex-mono-700-latin.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-ibm-plex-mono",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "monospace"],
});

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: "Yesirat Sanni",
    template: "%s | Yesirat Sanni",
  },
  description:
    "Engineering with intent. Practical systems, fast learning, and clearly documented reasoning.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Yesirat Sanni",
    description:
      "Engineering with intent through practical systems, applied security, research, and product thinking.",
    url: siteUrl,
    siteName: "Yesirat Sanni",
    type: "website",
    images: [
      {
        url: "/og-default.png",
        width: 1200,
        height: 630,
        alt: "Yesirat Sanni",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yesirat Sanni",
    description:
      "Building real systems with proof, restraint, and clear documentation.",
    images: ["/og-default.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
  themeColor: "#000000",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${sora.variable} ${ibmPlexMono.variable}`}
    >
      <head />
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" className="site-main">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
