import type { Metadata } from "next";
import { fontVars } from "@/lib/fonts";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = { title: `Pagina non trovata — ${site.name}` };

// 404 per URL senza route (con più root layout non c'è un layout comune)
export default function GlobalNotFound() {
  return (
    <html lang="it" className={`${fontVars} h-full antialiased`}>
      <body className="flex min-h-full flex-col justify-end px-5 pb-20 font-sans sm:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-muted">404</p>
        <h1 className="mt-4 font-serif text-6xl sm:text-8xl">Fuori fuoco.</h1>
        <p className="mt-6 text-muted">Questa pagina non esiste.</p>
        <a href={site.url} className="mt-8 w-fit border-b border-foreground/40 pb-1 text-sm uppercase tracking-[0.2em]">
          Torna a {site.name}
        </a>
      </body>
    </html>
  );
}
