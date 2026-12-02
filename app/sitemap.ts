import type { MetadataRoute } from "next";
import { photos, series } from "@/lib/photos";
import { site } from "@/lib/site";

// Scatto più recente: ultima modifica delle pagine elenco
const latest = photos
  .map((p) => p.exif.date)
  .filter(Boolean)
  .sort()
  .at(-1);

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: site.url, priority: 1, lastModified: latest },
    { url: `${site.url}/foto`, priority: 0.9, lastModified: latest },
    { url: `${site.url}/chi-sono`, priority: 0.8 },
    ...Object.keys(series).map((s) => ({ url: `${site.url}/serie/${s}`, priority: 0.7, lastModified: latest })),
  ];
  return [
    ...pages,
    ...photos.map((p) => ({
      url: `${site.url}/foto/${p.slug}`,
      priority: 0.6,
      lastModified: p.exif.date,
      images: [`${site.url}${p.src}`],
    })),
  ];
}
