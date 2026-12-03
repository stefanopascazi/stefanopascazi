import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PhotoModal } from "@/components/photography/photo-modal";
import { exifLine, getPhoto, neighbours, photos, series } from "@/lib/photos";

// Foto aperta dalla lista: overlay sopra la pagina corrente.
// Su accesso diretto/refresh vale invece app/foto/[slug]/page.tsx.
export function generateStaticParams() {
  return photos.map((p) => ({ slug: p.slug }));
}

// params letti dentro <Suspense>: la navigazione mostra subito il fondo dell'overlay
export default function PhotoModalPage({ params }: PageProps<"/photography/foto/[slug]">) {
  return (
    <Suspense fallback={<div className="fixed inset-0 z-50 bg-black" />}>
      <PhotoModalContent params={params} />
    </Suspense>
  );
}

async function PhotoModalContent({ params }: Pick<PageProps<"/photography/foto/[slug]">, "params">) {
  const { slug } = await params;
  const p = getPhoto(slug);
  if (!p) notFound();
  const { prev, next } = neighbours(p);

  return (
    <PhotoModal
      href={`/foto/${p.slug}`}
      prev={`/foto/${prev.slug}`}
      next={`/foto/${next.slug}`}
      label={p.title}
      counter={`${String(p.index + 1).padStart(2, "0")} / ${photos.length} · ${series[p.series].title}`}
    >
      <div className="flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" data-backdrop>
        <Image
          key={p.slug}
          src={p.src}
          alt={p.alt}
          width={p.width}
          height={p.height}
          quality={90}
          loading="eager"
          placeholder="blur"
          blurDataURL={p.blurDataURL}
          sizes="100vw"
          className="fade-in h-auto max-h-[calc(100svh-9.5rem)] w-auto max-w-full object-contain"
        />
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-5 py-5 sm:px-8" data-backdrop>
        <h2 className="font-serif text-3xl text-white">{p.title}</h2>
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1 font-mono text-xs text-white/50">
          {exifLine(p) && <span>{exifLine(p)}</span>}
          {/* <a> e non <Link>: apre la pagina dedicata senza essere intercettato */}
          <a href={`/foto/${p.slug}`} className="uppercase tracking-[0.2em] hover:text-white">
            Pagina della foto ↗
          </a>
        </div>
      </div>
    </PhotoModal>
  );
}
