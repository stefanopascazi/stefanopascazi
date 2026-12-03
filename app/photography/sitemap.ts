import type { MetadataRoute } from "next";
import { photos, series } from "@/lib/photos";
import { siteUrl } from "@/lib/site";

// Servita come photography.<dominio>/sitemap.xml (il proxy aggiunge il prefisso)
const base = siteUrl("photography");

// Scatto più recente: ultima modifica delle pagine elenco
const latest = photos
  .map((p) => p.exif.date)
  .filter(Boolean)
  .sort()
  .at(-1);

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: base, priority: 1, lastModified: latest },
    { url: `${base}/foto`, priority: 0.9, lastModified: latest },
    { url: `${base}/chi-sono`, priority: 0.8 },
    ...Object.keys(series).map((s) => ({ url: `${base}/serie/${s}`, priority: 0.7, lastModified: latest })),
  ];
  return [
    ...pages,
    ...photos.map((p) => ({
      url: `${base}/foto/${p.slug}`,
      priority: 0.6,
      lastModified: p.exif.date,
      images: [`${base}${p.src}`],
    })),
  ];
}
