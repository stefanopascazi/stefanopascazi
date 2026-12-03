import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { fontVars } from "@/lib/fonts";
import { og } from "@/lib/seo";
import { site, siteUrl } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s — ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  openGraph: og({ images: [{ url: "/photos/profilo.jpg" }] }),
  twitter: { card: "summary_large_image" },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = { themeColor: "#0c0c0b" };

const nav = [
  { href: siteUrl("photography"), label: "Photography" },
  { href: siteUrl("dev"), label: "Dev" },
  { href: siteUrl("lab"), label: "Press Start Lab" },
  { href: "/#contatti", label: "Contatti" },
];

export default function HubLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" data-site="hub" className={`${fontVars} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <SiteHeader brand={site.name} nav={nav} />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
