import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Link from "next/link";
import { og } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s — ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  openGraph: og({ images: [{ url: "/photos/senza-titolo-5296.jpg", width: 2560, height: 1440 }] }),
  twitter: { card: "summary_large_image" },
  // Anteprime grandi in Google Immagini/Discover
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  // Codici di verifica (Vercel → Environment Variables); se assenti nessun tag
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

export const viewport: Viewport = { themeColor: "#0c0c0b" };

const nav = [
  { href: "/foto", label: "Archivio" },
  { href: "/serie/strada", label: "Serie" },
  { href: "/chi-sono", label: "Chi sono" },
] as const;

export default function RootLayout({ children, modal }: LayoutProps<"/">) {
  return (
    <html
      lang="it"
      className={`${geistSans.variable} ${geistMono.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {/* Velo quasi trasparente + blur leggero: nome e menu restano leggibili sopra le foto */}
        <header className="fixed inset-x-0 top-0 z-40 bg-background/5 text-foreground backdrop-blur-sm">
          <div className="mx-auto flex max-w-[1600px] items-baseline justify-between px-5 py-5 sm:px-10">
            <Link href="/" className="font-serif text-2xl leading-none tracking-tight">
              Stefano Pascazi
            </Link>
            <nav className="flex gap-5 text-[13px] uppercase tracking-[0.18em] sm:gap-8">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="opacity-80 transition-opacity hover:opacity-100">
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>
        {modal}

        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-[1600px] flex-col gap-2 px-5 py-8 text-xs uppercase tracking-[0.18em] text-muted sm:flex-row sm:justify-between sm:px-10">
            <span>© {site.name} — tutte le fotografie sono opere originali</span>
            <span className="flex gap-6">
              {site.social.instagram && <a href={site.social.instagram} className="hover:text-foreground">Instagram</a>}
              {site.social.youtube && <a href={site.social.youtube} className="hover:text-foreground">YouTube</a>}
              {site.social.github && <a href={site.social.github} className="hover:text-foreground">GitHub</a>}
              {site.social.email && <a href={`mailto:${site.social.email}`} className="hover:text-foreground">Email</a>}
              <span>stefanopascazi.it</span>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
