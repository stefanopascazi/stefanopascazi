import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Servita come pressstartlab.<dominio>/sitemap.xml
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl("lab"), priority: 1 }];
}
