import Image from "next/image";
import Link from "next/link";
import { PhotoGrid } from "@/components/photography/photo-grid";
import { JsonLd, person, website } from "@/lib/seo";
import { getPhoto, getSeries, photos, portrait, series, type SeriesId } from "@/lib/photos";

const hero = getPhoto("senza-titolo-5296")!;

export default function Home() {
  const selected = photos.filter((p) => p.slug !== hero.slug).slice(0, 12);

  return (
    <>
      <JsonLd data={[person, website("photography")]} />
      {/* Hero a tutto schermo */}
      <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          preload
          quality={90}
          placeholder="blur"
          blurDataURL={hero.blurDataURL}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-black/30" />
        <div className="rise absolute inset-x-0 bottom-0 mx-auto max-w-[1600px] px-5 pb-14 sm:px-10 sm:pb-20">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/70">Stefano Pascazi · Fotografia in bianco e nero</p>
          <h1 className="max-w-4xl font-serif text-5xl leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            Guardare la luce,
            <br />
            <em className="text-white/75">aspettare l&apos;ombra.</em>
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto grid max-w-[1600px] gap-10 px-5 py-24 sm:px-10 md:grid-cols-12">
        <p className="text-xs uppercase tracking-[0.3em] text-muted md:col-span-3">Introduzione</p>
        <div className="md:col-span-8">
          <p className="font-serif text-3xl leading-snug sm:text-4xl">
            Sono Stefano. Di giorno scrivo codice, il resto del tempo cammino con una macchina fotografica al
            collo. Cerco momenti piccoli: un taglio di luce su un marciapiede, uno sguardo, una scia sul mare.
          </p>
          <Link
            href="/chi-sono"
            className="mt-8 inline-block border-b border-foreground/40 pb-1 text-sm uppercase tracking-[0.2em] transition-colors hover:border-foreground"
          >
            La mia storia
          </Link>
        </div>
      </section>

      {/* Selezione */}
      <section className="mx-auto max-w-[1600px] px-5 sm:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-t border-line pt-6">
          <h2 className="font-serif text-4xl sm:text-5xl">Selezione</h2>
          <Link href="/foto" className="text-sm uppercase tracking-[0.2em] text-muted hover:text-foreground">
            Archivio completo ({photos.length}) →
          </Link>
        </div>
        <PhotoGrid photos={selected} priority={3} />
      </section>

      {/* Serie */}
      <section className="mx-auto max-w-[1600px] px-5 py-28 sm:px-10">
        <h2 className="mb-10 border-t border-line pt-6 font-serif text-4xl sm:text-5xl">Serie</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {(Object.keys(series) as SeriesId[]).map((id) => {
            const items = getSeries(id);
            const cover = items[0];
            return (
              <Link key={id} href={`/serie/${id}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    fill
                    placeholder="blur"
                    blurDataURL={cover.blurDataURL}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between">
                  <h3 className="font-serif text-3xl">{series[id].title}</h3>
                  <span className="text-xs text-muted">{items.length} foto</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{series[id].intro}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Teaser chi sono */}
      <section className="mx-auto mb-28 grid max-w-[1600px] items-center gap-10 px-5 sm:px-10 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden md:max-w-md">
          <Image
            src={portrait.src}
            alt="Ritratto di Stefano Pascazi"
            fill
            placeholder="blur"
            blurDataURL={portrait.blurDataURL}
            sizes="(min-width: 768px) 30vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted">Dietro l&apos;obiettivo</p>
          <p className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">
            Nato a Roma nel 1980, oggi al lavoro in Romagna. Sviluppatore per mestiere, fotografo per necessità.
          </p>
          <Link
            href="/chi-sono"
            className="mt-8 inline-block border-b border-foreground/40 pb-1 text-sm uppercase tracking-[0.2em] hover:border-foreground"
          >
            Chi sono
          </Link>
        </div>
      </section>
    </>
  );
}
