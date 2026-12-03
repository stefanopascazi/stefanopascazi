// Contenuti di dev.<dominio>: progetti e competenze. Aggiungi qui i nuovi progetti.
export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  highlights: string[];
  stack: string[];
  links: { label: string; href: string }[];
  stat?: string;
};

export const projects: Project[] = [
  {
    slug: "shoots",
    name: "shoots",
    tagline: "Il tuo stile di sviluppo fotografico, imparato in locale",
    summary:
      "CLI che impara come sviluppi le foto dal catalogo che hai già editato e propone un punto di partenza per ogni nuovo scatto, scritto come sidecar XMP. Il modello si addestra sul tuo computer: nulla viene caricato online.",
    highlights: [
      "Apprende lo sviluppo e il gusto personale (confronti a coppie)",
      "Scarta le foto fuori fuoco tenendo conto della profondità di campo",
      "Stelle e parole chiave con un modello AI locale",
      "Ogni comando supporta --json e --dry-run: entra in script, cron e CI",
      "Lightroom Classic, Camera Raw, Bridge, RapidRAW",
    ],
    stack: ["TypeScript", "Node.js", "Lua", "AI locale", "XMP/EXIF"],
    links: [
      { label: "GitHub", href: "https://github.com/stefanopascazi/shoots" },
      { label: "shoots-ai.com", href: "https://www.shoots-ai.com" },
    ],
    stat: "354 commit · binari per macOS, Linux, Windows",
  },
  {
    slug: "monetio",
    name: "MonetIO",
    tagline: "I soldi di casa, in ordine",
    summary:
      "App per le finanze di famiglia, pensata per chi non ama i fogli di calcolo. Nucleo condiviso su invito, conti pubblici o privati, import degli estratti conto e un assistente basato su Claude a cui fare domande in linguaggio naturale.",
    highlights: [
      "Conti, movimenti, ricorrenze, quote e scadenze",
      "Analisi e proiezioni del saldo a fine mese",
      "Test a ogni push, deploy su Vercel solo se passano",
      "Stack Docker completo per sviluppare senza toccare la produzione",
    ],
    stack: ["Next.js 16", "React 19", "Supabase/Postgres", "Claude API", "Docker", "GitHub Actions"],
    links: [{ label: "GitHub", href: "https://github.com/stefanopascazi/monetio" }],
    stat: "313 commit in meno di un mese",
  },
  {
    slug: "stefanopascazi-it",
    name: "stefanopascazi.it",
    tagline: "Questo sito: tre sottodomini, un'unica app",
    summary:
      "Portfolio multi-sito su un solo progetto Next.js: un proxy smista i sottodomini, ogni sito ha il proprio layout e tema. Galleria fotografica con overlay, pagine indicizzabili con dati EXIF, immagini generate dagli originali.",
    highlights: [
      "Multi-tenant con proxy e root layout separati",
      "Cache Components e navigazione istantanea",
      "SEO per sottodominio: sitemap, robots, JSON-LD",
    ],
    stack: ["Next.js 16", "Cache Components", "Tailwind CSS 4", "sharp"],
    links: [{ label: "GitHub", href: "https://github.com/stefanopascazi/stefanopascazi" }],
  },
];

export const skills = [
  { area: "Frontend", items: ["TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { area: "Backend e dati", items: ["Node.js", "PostgreSQL", "Supabase", "API REST"] },
  { area: "Delivery", items: ["Docker", "GitHub Actions", "Vercel", "Test automatici"] },
  { area: "AI", items: ["Claude API", "Modelli locali", "Automazione"] },
];

// Motivi precompilati per il "get in touch"
export const contactTopics = ["Collaborazione", "Consulenza", "Informazioni su un progetto", "Due chiacchiere"];
