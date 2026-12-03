import Image from "next/image";
import { getPhoto, portrait } from "@/lib/photos";
import { JsonLd, person, website } from "@/lib/seo";
import { site, siteUrl } from "@/lib/site";

const photoCover = getPhoto("r-5905")!;

// Le tre anime: solo un assaggio, l'approfondimento è nei sottodomini
const souls = [
  {
    href: siteUrl("photography"),
    kicker: "01 · Photography",
    title: "Guardo la luce",
    text: "Strada, volti, luoghi e silenzi in bianco e nero. Il modo in cui stacco dallo schermo.",
    tone: "font-serif",
  },
  {
    href: siteUrl("dev"),
    kicker: "02 · Dev",
    title: "Costruisco software",
    text: "Senior developer: architetture, prodotti e strumenti che nascono da un'esigenza vera.",
    tone: "font-mono tracking-tight",
  },
  {
    href: siteUrl("lab"),
    kicker: "03 · Press Start Lab",
    title: "Premo start",
    text: "Street Fighter, KOF, Fatal Fury e compagnia: live, short e video sui picchiaduro.",
    tone: "font-display uppercase tracking-wide",
  },
];

export default function Hub() {
  return (
    <>
      <JsonLd data={[person, website()]} />

      {/* Presentazione */}
      <section className="mx-auto grid max-w-[1600px] gap-10 px-5 pb-20 pt-32 sm:px-10 sm:pt-40 md:grid-cols-12 md:items-end">
        <div className="rise md:col-span-8">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-muted">Roma 1980 · oggi in Romagna</p>
          <h1 className="font-serif text-6xl leading-[0.95] tracking-tight sm:text-8xl lg:text-9xl">
            Stefano
            <br />
            Pascazi
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/85 sm:text-xl">
            Scrivo software per mestiere, fotografo in bianco e nero per necessità e, quando posso, gioco ai
            picchiaduro in diretta. Tre cose diverse, una stessa abitudine: guardare bene, togliere il superfluo, avere
            pazienza.
          </p>
        </div>
        <div className="relative aspect-[4/5] w-40 overflow-hidden sm:w-56 md:col-span-4 md:ml-auto md:w-full md:max-w-xs">
          <Image
            src={portrait.src}
            alt="Ritratto in bianco e nero di Stefano Pascazi"
            fill
            preload
            placeholder="blur"
            blurDataURL={portrait.blurDataURL}
            sizes="(min-width: 768px) 20rem, 14rem"
            className="object-cover"
          />
        </div>
      </section>

      {/* Cosa faccio */}
      <section className="mx-auto max-w-[1600px] px-5 sm:px-10" aria-labelledby="cosa-faccio">
        <h2 id="cosa-faccio" className="border-t border-line pt-6 text-xs uppercase tracking-[0.3em] text-muted">
          Cosa faccio
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {souls.map((s, i) => (
            <a
              key={s.href}
              href={s.href}
              className="group relative flex min-h-80 flex-col justify-end overflow-hidden border border-line p-6 transition-colors hover:border-foreground/40"
            >
              {/* Prima card con foto di sfondo, le altre su tinta */}
              {i === 0 && (
                <Image
                  src={photoCover.src}
                  alt=""
                  fill
                  placeholder="blur"
                  blurDataURL={photoCover.blurDataURL}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover opacity-45 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-60"
                />
              )}
              {i === 1 && (
                <pre
                  aria-hidden
                  className="relative mb-auto overflow-hidden pb-6 font-mono text-xs leading-relaxed text-[#5eead4]/50"
                >{`$ git log --oneline\nfc917a6 feat: site icons\n4b13918 docs: projects\na12f439 fix: route params\n$ npm run build\n✓ Compiled`}</pre>
              )}
              {i === 2 && (
                <span
                  aria-hidden
                  className="absolute -right-4 -top-6 select-none font-display text-[9rem] leading-none text-[#ff2e63]/25 transition-transform duration-700 group-hover:-translate-x-2"
                >
                  VS
                </span>
              )}
              <span className="relative text-xs uppercase tracking-[0.25em] text-foreground/70">{s.kicker}</span>
              <span className={`relative mt-3 text-4xl ${s.tone}`}>{s.title}</span>
              <span className="relative mt-3 text-sm leading-relaxed text-foreground/75">{s.text}</span>
              <span className="relative mt-6 text-xs uppercase tracking-[0.25em]">
                Entra <span className="inline-block transition-transform group-hover:translate-x-1">↗</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Perché */}
      <section className="mx-auto grid max-w-[1600px] gap-10 px-5 py-28 sm:px-10 md:grid-cols-12">
        <p className="text-xs uppercase tracking-[0.3em] text-muted md:col-span-3">Perché</p>
        <p className="font-serif text-3xl leading-snug sm:text-4xl md:col-span-9">
          Il codice mi insegna la precisione, la fotografia l&apos;attesa, i picchiaduro a leggere l&apos;avversario un
          frame prima. Qui trovi un po&apos; di tutto, ognuno nel suo spazio.
        </p>
      </section>

      {/* Contatti */}
      <section id="contatti" className="mx-auto mb-28 max-w-[1600px] scroll-mt-24 px-5 sm:px-10">
        <div className="grid gap-10 border-t border-line pt-10 md:grid-cols-12">
          <p className="text-xs uppercase tracking-[0.3em] text-muted md:col-span-3">Contatti</p>
          <div className="md:col-span-9">
            <a
              href={`mailto:${site.social.email}`}
              className="break-all font-serif text-3xl underline decoration-foreground/30 underline-offset-8 hover:decoration-foreground sm:text-5xl"
            >
              {site.social.email}
            </a>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm uppercase tracking-[0.2em] text-muted">
              <li><a href={site.social.github} className="hover:text-foreground">GitHub</a></li>
              <li><a href={site.social.instagram} className="hover:text-foreground">Instagram</a></li>
              <li><a href={site.social.youtube} className="hover:text-foreground">YouTube</a></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
