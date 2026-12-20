import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { basePath, siteUrl } from "../../site.config.mjs";
import { identity } from "@/data/identity";
import { instrumentSerif, spaceGrotesk, yesiratEditorial } from "@/styles/fonts";
import "./globals.css";
import "../styles/editorial.css";
import "../styles/interior.css";

const metadataBase = new URL(siteUrl);

const ibmPlexMono = localFont({
  src: "../../public/fonts/ibm-plex-mono-400-latin.woff2",
  weight: "400",
  variable: "--font-ibm-plex-mono",
  display: "swap",
  preload: false,
  fallback: ["ui-monospace", "SFMono-Regular", "monospace"],
});

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: identity.compactName,
    template: `%s | ${identity.compactName}`,
  },
  icons: {
    icon: { url: `${basePath}/favicon.svg`, type: "image/svg+xml", sizes: "any" },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F8F4EB",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-GB"
      className={`${ibmPlexMono.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable} ${yesiratEditorial.variable}`}
    >
      <head />
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" className="site-main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
