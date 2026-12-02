// Utility SEO: Open Graph comune e dati strutturati (JSON-LD, schema.org).
import type { Metadata } from "next";
import { portrait, type Photo } from "./photos";
import { site } from "./site";

const abs = (path: string) => new URL(path, site.url).toString();

// Next unisce openGraph in modo superficiale: ogni pagina riparte da qui
export const og = (extra: NonNullable<Metadata["openGraph"]> = {}): Metadata["openGraph"] => ({
  type: "website",
  locale: "it_IT",
  siteName: site.name,
  ...extra,
});

export const person = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  url: site.url,
  image: abs(portrait.src),
  jobTitle: "Senior Software Developer",
  description: site.description,
  knowsAbout: ["Fotografia", "Fotografia di strada", "Ritratto", "Fotografia in bianco e nero", "Sviluppo software"],
  sameAs: [site.social.instagram, site.social.youtube, site.social.github].filter(Boolean),
};

export const website = {
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  inLanguage: "it-IT",
  publisher: { "@id": person["@id"] },
};

// Metadati immagine usati da Google Immagini (autore, crediti, copyright)
export const imageObject = (p: Photo) => ({
  "@type": "ImageObject",
  contentUrl: abs(p.src),
  url: abs(`/foto/${p.slug}`),
  name: p.title,
  description: p.alt,
  width: p.width,
  height: p.height,
  encodingFormat: "image/jpeg",
  ...(p.exif.date && { dateCreated: p.exif.date }),
  creator: { "@type": "Person", "@id": person["@id"], name: site.name },
  creditText: site.name,
  copyrightNotice: `© ${site.name}`,
  copyrightHolder: { "@id": person["@id"] },
});

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const graph = { "@context": "https://schema.org", "@graph": Array.isArray(data) ? data : [data] };
  return (
    <script
      type="application/ld+json"
      // "<" escapato per evitare chiusure premature dello script
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
