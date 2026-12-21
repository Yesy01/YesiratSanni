import type { MetadataRoute } from "next";
import { publicUrl } from "@/data/metadata";
import { basePath } from "../../site.config.mjs";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: `${basePath}/` },
    sitemap: publicUrl("/sitemap.xml"),
  };
}
