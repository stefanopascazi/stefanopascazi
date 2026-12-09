"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site, siteUrl, sites, type SiteKey } from "@/lib/site";

// match: prefisso che rende attiva la voce (default href)
type NavItem = { href: string; label: string; match?: string };

// Header fisso: menu in linea da sm in su, pannello a tutto schermo su mobile.
// current: sottodominio attuale; mostra "Stefano Pascazi /" verso l'hub e gli altri siti nel pannello.
export function SiteHeader({
  brand,
  nav,
  current,
  brandClassName = "font-serif text-2xl tracking-tight",
  panelClassName = "font-serif text-5xl leading-tight",
}: {
  brand: React.ReactNode;
  nav: readonly NavItem[];
  current?: SiteKey;
  brandClassName?: string;
  panelClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Chiude il menu a ogni cambio pagina
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Blocca lo scroll sotto il pannello; Esc chiude
  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (n: NavItem) => {
    const m = n.match ?? n.href;
    return pathname === m || pathname.startsWith(`${m}/`);
  };

  return (
    <>
    <header className="fixed inset-x-0 top-0 z-40 bg-background/5 text-foreground backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 py-4 sm:px-10 sm:py-5">
        <div className="relative z-10 flex min-w-0 items-center gap-2.5">
          {current && (
            <>
              <a
                href={siteUrl()}
                title={`${site.name} — home`}
                className="shrink-0 font-sans text-[11px] uppercase tracking-[0.18em] opacity-60 transition-opacity hover:opacity-100"
              >
                <span className="sm:hidden">SP</span>
                <span className="hidden sm:inline">{site.name}</span>
              </a>
              <span aria-hidden className="font-sans text-sm opacity-40">
                /
              </span>
            </>
          )}
          <Link href="/" className={`shrink-0 leading-none ${brandClassName}`}>
            {brand}
          </Link>
        </div>

        <nav className="hidden gap-8 text-[13px] uppercase tracking-[0.18em] sm:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n) ? "page" : undefined}
              className="opacity-80 transition-opacity hover:opacity-100 aria-[current=page]:opacity-100"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Chiudi menu" : "Apri menu"}
          className="relative z-10 -mr-2 flex h-10 w-10 flex-col items-center justify-center gap-1.5 sm:hidden"
        >
          <span className={`h-px w-6 bg-current transition-transform duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`h-px w-6 bg-current transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </div>
    </header>

      {/* Pannello mobile: fuori dall'header (backdrop-filter farebbe da contenitore ai fixed) */}
      {open && (
        <nav
          id="mobile-menu"
          className="fade-in fixed inset-0 z-30 flex h-[100svh] flex-col justify-end gap-2 bg-background px-5 pb-16 sm:hidden"
        >
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(n) ? "page" : undefined}
              className={`${panelClassName} text-foreground/70 aria-[current=page]:text-foreground`}
            >
              {n.label}
            </Link>
          ))}
          {current && (
            <div className="mt-10 border-t border-line pt-5 font-sans text-xs uppercase tracking-[0.18em] text-muted">
              <p className="mb-3">Altri lati</p>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {others(current).map((o) => (
                  <a key={o.href} href={o.href} className="text-foreground/80 hover:text-foreground">
                    {o.label} ↗
                  </a>
                ))}
              </div>
            </div>
          )}
        </nav>
      )}
    </>
  );
}

// Hub + sottodomini diversi da quello attuale
const others = (current: SiteKey) => [
  { href: siteUrl(), label: site.name },
  ...(Object.keys(sites) as SiteKey[]).filter((k) => k !== current).map((k) => ({ href: siteUrl(k), label: sites[k].name })),
];
