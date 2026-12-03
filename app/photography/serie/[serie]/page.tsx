import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PhotoGrid } from "@/components/photography/photo-grid";
import { SeriesNav } from "@/components/photography/series-nav";
import { getSeries, isSeriesId, series } from "@/lib/photos";
import { og } from "@/lib/seo";

export function generateStaticParams() {
  return Object.keys(series).map((serie) => ({ serie }));
}

export async function generateMetadata({ params }: PageProps<"/photography/serie/[serie]">): Promise<Metadata> {
  const { serie } = await params;
  if (!isSeriesId(serie)) return {};
  const cover = getSeries(serie)[0];
  return {
    title: `${series[serie].title} — serie fotografica`,
    description: `${series[serie].intro} Fotografie in bianco e nero di Stefano Pascazi.`,
    alternates: { canonical: `/serie/${serie}` },
    openGraph: og({
      url: `/serie/${serie}`,
      images: [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.alt }],
    }),
  };
}

// params letti dentro <Suspense> (validazione instant navigation)
export default function SeriesPage({ params }: PageProps<"/photography/serie/[serie]">) {
  return (
    <Suspense fallback={<div className="min-h-[100svh]" />}>
      <SeriesContent params={params} />
    </Suspense>
  );
}

async function SeriesContent({ params }: Pick<PageProps<"/photography/serie/[serie]">, "params">) {
  const { serie } = await params;
  if (!isSeriesId(serie)) notFound();
  const items = getSeries(serie);

  return (
    <div className="mx-auto max-w-[1600px] px-5 pb-28 pt-32 sm:px-10">
      <header className="rise mb-12 grid gap-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted">Serie · {items.length} foto</p>
          <h1 className="font-serif text-6xl tracking-tight sm:text-8xl">{series[serie].title}</h1>
        </div>
        <p className="self-end font-serif text-2xl leading-snug text-foreground/80 md:col-span-5">
          {series[serie].intro}
        </p>
      </header>
      <div className="mb-10">
        <SeriesNav active={serie} />
      </div>
      <PhotoGrid photos={items} priority={3} />
    </div>
  );
}
