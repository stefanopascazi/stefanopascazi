import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { fontVars } from "@/lib/fonts";
import { og } from "@/lib/seo";
import { site, siteUrl } from "@/lib/site";
import "../globals.css";

const url = siteUrl("photography");

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: `${site.name} — Fotografia in bianco e nero`, template: `%s — ${site.name} Photography` },
  description:
    "Fotografia di strada, ritratti, luoghi e silenzi in bianco e nero di Stefano Pascazi.",
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  openGraph: og({ images: [{ url: "/photos/senza-titolo-5296.jpg", width: 2560, height: 1440 }] }, `${site.name} Photography`),
  twitter: { card: "summary_large_image" },
  // Anteprime grandi in Google Immagini/Discover
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = { themeColor: "#0c0c0b" };

// Percorsi pubblici (il proxy aggiunge il prefisso interno /photography)
const nav = [
  { href: "/foto", label: "Archivio" },
  { href: "/serie/strada", label: "Serie", match: "/serie" },
  { href: "/chi-sono", label: "Chi sono" },
] as const;

export default function PhotographyLayout({ children, modal }: LayoutProps<"/photography">) {
  return (
    <html lang="it" data-site="photography" className={`${fontVars} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        {/* Velo quasi trasparente + blur leggero: nome e menu restano leggibili sopra le foto */}
        <SiteHeader brand="Photography" nav={nav} current="photography" />
        <main className="flex-1">{children}</main>
        {modal}
        <SiteFooter current="photography" note="tutte le fotografie sono opere originali" />
      </body>
    </html>
  );
}
