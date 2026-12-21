import type { Metadata } from "next";
import { siteUrl } from "../../site.config.mjs";
import { identity } from "./identity";

type PageMetadata = {
  path: string;
  title?: string;
  description: string;
  canonicalPath?: string | null;
  noIndex?: boolean;
  article?: { author: string; publishedAt?: string };
};

export const publicUrl = (path: string) => `${siteUrl.replace(/\/+$/, "")}${path}`;

export function pageMetadata({ path, title, description, canonicalPath = path, noIndex, article }: PageMetadata): Metadata {
  const shareTitle = title ? `${title} | ${identity.compactName}` : identity.compactName;
  const url = publicUrl(canonicalPath ?? path);
  const image = { url: publicUrl("/og-default.png"), width: 1200, height: 630, alt: identity.compactName };

  return {
    title: title ?? { absolute: identity.compactName },
    description,
    authors: article ? [{ name: article.author }] : undefined,
    alternates: canonicalPath === null ? undefined : { canonical: url },
    robots: noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      title: shareTitle,
      description,
      url,
      siteName: identity.compactName,
      locale: "en_GB",
      images: [image],
      ...(article
        ? { type: "article", authors: [publicUrl("/about/")], publishedTime: article.publishedAt }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [image] },
  };
}
