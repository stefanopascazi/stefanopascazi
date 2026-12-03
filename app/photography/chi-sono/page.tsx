import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { colorPortrait, photos, portrait } from "@/lib/photos";
import { JsonLd, og, person } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chi sono",
  description:
    "Stefano Pascazi: nato a Roma nel 1980, sviluppatore senior in Romagna e fotografo per passione.",
  alternates: { canonical: "/chi-sono" },
  openGraph: og({
    type: "profile",
    url: "/chi-sono",
    images: [{ url: portrait.src, width: portrait.width, height: portrait.height }],
  }),
};

// Attrezzatura ricavata dagli EXIF, ordinata per numero di scatti
const tally = (key: "camera" | "lens") =>
  Object.entries(
    photos.reduce<Record<string, number>>((acc, p) => {
      const v = p.exif[key]
        ?.replace(/^Canon /, "")
        .replace(/^(EF(?:-S)?) /, "$1")
        .replace(/^100-400mm.*Contemporary.*/, "Sigma 100-400mm F5-6.3 DG OS HSM C");
      if (v) acc[v] = (acc[v] ?? 0) + 1;
      return acc;
    }, {}),
  )
    .sort((a, b) => b[1] - a[1])
    .map(([name]) => name);

export default function AboutPage() {
  const cameras = tally("camera");
  const lenses = tally("lens");

  return (
    <div className="mx-auto max-w-[1600px] px-5 pb-28 pt-32 sm:px-10">
      <JsonLd data={{ "@type": "ProfilePage", mainEntity: person }} />
      {/* Apertura */}
      <section className="rise grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="relative aspect-[2/3] overflow-hidden">
            <Image
              src={portrait.src}
              alt="Ritratto in bianco e nero di Stefano Pascazi"
              fill
              preload
              quality={90}
              placeholder="blur"
              blurDataURL={portrait.blurDataURL}
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="flex flex-col justify-end md:col-span-7 md:pl-8">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted">Chi sono</p>
          <h1 className="font-serif text-6xl leading-[0.95] tracking-tight sm:text-8xl">
            Stefano
            <br />
            Pascazi
          </h1>
          <div className="mt-10 max-w-xl space-y-5 text-lg leading-relaxed text-foreground/85">
            <p>
              Sono nato a Roma nel 1980. Di mestiere sono uno sviluppatore senior: lavoro per una grande azienda della
              Romagna, dove passo le giornate tra architetture software, codice e problemi da risolvere.
            </p>
            <p>
              La fotografia è l&apos;altra metà. È il modo in cui stacco dallo schermo e torno a guardare: le strade, la
              luce che taglia un muro, le persone che ci passano dentro senza accorgersene.
            </p>
          </div>
        </div>
      </section>

      {/* Il bianco e nero */}
      <section className="grid gap-10 py-28 md:grid-cols-12">
        <p className="text-xs uppercase tracking-[0.3em] text-muted md:col-span-3">Perché il bianco e nero</p>
        <blockquote className="font-serif text-3xl leading-snug sm:text-5xl md:col-span-9">
          Togliere il colore mi costringe a vedere quello che conta davvero: luce, forma, contrasto. Quello che resta è
          la storia.
        </blockquote>
      </section>

      {/* L'unica foto a colori */}
      <section className="grid items-end gap-10 md:grid-cols-12">
        <figure className="md:col-span-8">
          <Image
            src={colorPortrait.src}
            alt="Stefano Pascazi a braccia aperte sul ponte di una nave di notte"
            width={colorPortrait.width}
            height={colorPortrait.height}
            placeholder="blur"
            blurDataURL={colorPortrait.blurDataURL}
            sizes="(min-width: 768px) 66vw, 100vw"
            className="h-auto w-full"
          />
        </figure>
        <div className="md:col-span-4">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">L&apos;eccezione</p>
          <p className="mt-4 font-serif text-3xl leading-snug">
            L&apos;unica a colori, e ci sono io. Una notte in mare, trenta secondi di esposizione, braccia aperte.
          </p>
        </div>
      </section>

      {/* Attrezzatura + contatti */}
      <section className="mt-28 grid gap-10 border-t border-line pt-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">Attrezzatura</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 md:col-span-6">
          <div>
            <h2 className="mb-3 font-serif text-2xl">Corpi</h2>
            <ul className="space-y-1 break-words font-mono text-sm text-foreground/80">
              {cameras.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-3 font-serif text-2xl">Obiettivi</h2>
            <ul className="space-y-1 break-words font-mono text-sm text-foreground/80">
              {lenses.map((l) => (
                <li key={l}>
                  {l}
                  {/* L'FD è manuale: nessun dato EXIF */}
                  {l.startsWith("FD ") && <span className="text-muted"> · manuale</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="md:col-span-3">
          {site.social.email && <p className="text-xs uppercase tracking-[0.3em] text-muted">Contatti</p>}
          {site.social.email && (
            <p className="mt-3 text-foreground/80">
              Per collaborazioni o due chiacchiere sulla fotografia scrivimi a{" "}
              <a href={`mailto:${site.social.email}`} className="border-b border-foreground/40">
                {site.social.email}
              </a>
              .
            </p>
          )}
          <Link
            href="/foto"
            className="mt-6 inline-block border-b border-foreground/40 pb-1 text-sm uppercase tracking-[0.2em] hover:border-foreground"
          >
            Vedi l&apos;archivio
          </Link>
        </div>
      </section>
    </div>
  );
}
