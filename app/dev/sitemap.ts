import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Servita come dev.<dominio>/sitemap.xml
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl("dev"), priority: 1 }];
}
