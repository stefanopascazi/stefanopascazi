import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Sitemap dell'hub; ogni sottodominio ha la sua
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url, priority: 1 }];
}
