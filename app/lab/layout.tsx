import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { fontVars } from "@/lib/fonts";
import { og } from "@/lib/seo";
import { site, siteUrl } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl("lab")),
  title: { default: "Press Start Lab — Picchiaduro in live", template: "%s — Press Start Lab" },
  description:
    "Press Start Lab di Stefano Pascazi: live, short e video su Street Fighter 6, Street Fighter IV, King of Fighters, Fatal Fury e altri picchiaduro.",
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  openGraph: og({}, "Press Start Lab"),
};

export const viewport: Viewport = { themeColor: "#09080f" };

const nav = [
  { href: "/#calendario", label: "Calendario" },
  { href: "/#live", label: "Live" },
  { href: "/#short", label: "Short" },
  { href: "/#video", label: "Video" },
];

export default function LabLayout({ children }: LayoutProps<"/lab">) {
  return (
    <html lang="it" data-site="lab" className={`${fontVars} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <SiteHeader
          brand={
            <>
              Press Start <span className="text-accent">Lab</span>
            </>
          }
          brandClassName="font-display text-2xl uppercase tracking-wide"
          panelClassName="font-display text-6xl uppercase leading-none"
          nav={nav}
          current="lab"
        />
        <main className="flex-1">{children}</main>
        <SiteFooter current="lab" />
      </body>
    </html>
  );
}
