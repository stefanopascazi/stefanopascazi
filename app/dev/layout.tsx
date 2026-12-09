import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { fontVars } from "@/lib/fonts";
import { og } from "@/lib/seo";
import { site, siteUrl } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl("dev")),
  title: { default: `${site.name} — Software engineer`, template: `%s — ${site.name} Dev` },
  description:
    "Stefano Pascazi, senior software developer: progetti, stack e metodo. Next.js, TypeScript, Node.js, Postgres, AI.",
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  openGraph: og({}, `${site.name} Dev`),
};

export const viewport: Viewport = { themeColor: "#0a0c0b" };

const nav = [
  { href: "/#progetti", label: "Progetti" },
  { href: "/#metodo", label: "Metodo" },
  { href: "/#contatti", label: "Get in touch" },
];

export default function DevLayout({ children }: LayoutProps<"/dev">) {
  return (
    <html lang="it" data-site="dev" className={`${fontVars} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <SiteHeader
          brand={
            <>
              <span className="text-accent">~/</span>stefano
            </>
          }
          brandClassName="font-mono text-lg tracking-tight"
          panelClassName="font-mono text-4xl leading-tight"
          nav={nav}
          current="dev"
        />
        <main className="flex-1">{children}</main>
        <SiteFooter current="dev" />
      </body>
    </html>
  );
}
