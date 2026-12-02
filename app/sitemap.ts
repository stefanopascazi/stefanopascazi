import type { MetadataRoute } from "next";
import { photos, series } from "@/lib/photos";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/foto", "/chi-sono", ...Object.keys(series).map((s) => `/serie/${s}`)];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...photos.map((p) => ({ url: `${site.url}/foto/${p.slug}`, images: [`${site.url}${p.src}`] })),
  ];
}
