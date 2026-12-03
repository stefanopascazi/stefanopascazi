import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { KeyNav } from "@/components/photography/key-nav";
import { exifLine, getPhoto, neighbours, photos, series } from "@/lib/photos";
import { imageObject, JsonLd, og } from "@/lib/seo";

export function generateStaticParams() {
  return photos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/photography/foto/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPhoto(slug);
  if (!p) return {};
  return {
    title: `${p.title} — ${series[p.series].title}`,
    description: `${p.alt}. Fotografia in bianco e nero di Stefano Pascazi, serie ${series[p.series].title}.`,
    alternates: { canonical: `/foto/${p.slug}` },
    openGraph: og({
      type: "article",
      url: `/foto/${p.slug}`,
      images: [{ url: p.src, width: p.width, height: p.height, alt: p.alt }],
    }),
  };
}

const fmtDate = (d?: string) =>
  d ? new Date(d).toLocaleDateString("it-IT", { month: "long", year: "numeric" }) : undefined;

// params letti dentro <Suspense> (validazione instant navigation)
export default function PhotoPage({ params }: PageProps<"/photography/foto/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[100svh]" />}>
      <PhotoContent params={params} />
    </Suspense>
  );
}

async function PhotoContent({ params }: Pick<PageProps<"/photography/foto/[slug]">, "params">) {
  const { slug } = await params;
  const p = getPhoto(slug);
  if (!p) notFound();
  const { prev, next } = neighbours(p);
  const portraitOrientation = p.height > p.width;

  return (
    <article className="mx-auto max-w-[1600px] px-5 pb-20 pt-24 sm:px-10">
      <JsonLd data={imageObject(p)} />
      <KeyNav prev={`/foto/${prev.slug}`} next={`/foto/${next.slug}`} back="/foto" />

      {/* Foto: occupa l'altezza disponibile senza tagli */}
      <div className="flex min-w-0 justify-center">
        <Image
          src={p.src}
          alt={p.alt}
          width={p.width}
          height={p.height}
          quality={90}
          preload
          placeholder="blur"
          blurDataURL={p.blurDataURL}
          sizes={portraitOrientation ? "(min-width: 768px) 60vh, 100vw" : "(min-width: 1600px) 1520px, 100vw"}
          className="h-auto max-h-[calc(100svh-9rem)] w-auto min-w-0 max-w-full object-contain"
        />
      </div>

      {/* Didascalia + navigazione */}
      <div className="mt-8 grid gap-6 border-t border-line pt-6 md:grid-cols-12">
        <div className="md:col-span-6">
          <Link
            href={`/serie/${p.series}`}
            className="text-xs uppercase tracking-[0.3em] text-muted hover:text-foreground"
          >
            {series[p.series].title} · {String(p.index + 1).padStart(2, "0")}/{photos.length}
          </Link>
          <h1 className="mt-2 font-serif text-5xl tracking-tight break-words sm:text-6xl">{p.title}</h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">{p.alt}.</p>
        </div>

        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 self-start font-mono text-xs text-muted md:col-span-4">
          {p.exif.camera && (
            <>
              <dt className="uppercase tracking-widest">Fotocamera</dt>
              <dd className="text-foreground/85">{p.exif.camera}</dd>
            </>
          )}
          {p.exif.lens && (
            <>
              <dt className="uppercase tracking-widest">Obiettivo</dt>
              <dd className="text-foreground/85">{p.exif.lens}</dd>
            </>
          )}
          {exifLine(p) && (
            <>
              <dt className="uppercase tracking-widest">Scatto</dt>
              <dd className="text-foreground/85">{exifLine(p)}</dd>
            </>
          )}
          {p.exif.date && (
            <>
              <dt className="uppercase tracking-widest">Data</dt>
              <dd className="capitalize text-foreground/85">{fmtDate(p.exif.date)}</dd>
            </>
          )}
        </dl>

        <nav className="flex min-w-0 items-start justify-between gap-4 text-sm uppercase tracking-[0.2em] md:col-span-2 md:flex-col md:items-end">
          <Link href={`/foto/${prev.slug}`} scroll={false} className="min-w-0 truncate text-muted hover:text-foreground">
            ← {prev.title}
          </Link>
          <Link href={`/foto/${next.slug}`} scroll={false} className="min-w-0 truncate text-right text-muted hover:text-foreground">
            {next.title} →
          </Link>
        </nav>
      </div>
    </article>
  );
}
