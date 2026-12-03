// Dati condivisi e mappa dei sottodomini. I link social vuoti non vengono mostrati.

// Dominio radice: in sviluppo i sottodomini sono *.localhost (es. photography.localhost:3000)
export const rootDomain =
  process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? (process.env.NODE_ENV === "development" ? "localhost:3000" : "stefanopascazi.it");
const local = rootDomain.startsWith("localhost");
const proto = local ? "http" : "https";

// Sottodominio → prefisso interno della cartella app/
export const sites = {
  photography: { sub: "photography", prefix: "/photography", name: "Photography" },
  dev: { sub: "dev", prefix: "/dev", name: "Dev" },
  lab: { sub: "pressstartlab", prefix: "/lab", name: "Press Start Lab" },
} as const;
export type SiteKey = keyof typeof sites;

// URL assoluto di un sito (hub se key assente): serve per i link tra sottodomini e per la SEO
export function siteUrl(key?: SiteKey, path = "") {
  const host = key ? `${sites[key].sub}.${rootDomain}` : local ? rootDomain : `www.${rootDomain}`;
  return `${proto}://${host}${path}`;
}

export const site = {
  name: "Stefano Pascazi",
  // Hub canonico: su Vercel stefanopascazi.it reindirizza qui
  url: siteUrl(),
  tagline: "Sviluppatore, fotografo, giocatore",
  description:
    "Stefano Pascazi: senior software developer di professione, fotografo in bianco e nero per passione e appassionato di picchiaduro.",
  social: {
    instagram: "https://www.instagram.com/stefano.pascazi.photo/",
    email: "stefanopascazi@gmail.com",
    youtube: "https://www.youtube.com/@press-startlab",
    github: "https://github.com/stefanopascazi",
  },
};
