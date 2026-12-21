import type { MetadataRoute } from "next";
import { publicUrl } from "@/data/metadata";
import { indexableRoutes } from "@/data/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return indexableRoutes.map((route) => ({ url: publicUrl(route) }));
}
