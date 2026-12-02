import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import type { Photo } from "@/lib/photos";

// Griglia a colonne (masonry) che rispetta le proporzioni originali
export function PhotoGrid({ photos, priority = 0 }: { photos: Photo[]; priority?: number }) {
  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
      {photos.map((p, i) => (
        <Link key={p.slug} href={`/foto/${p.slug}`} className="group relative block break-inside-avoid overflow-hidden">
          <ViewTransition name={`photo-${p.slug}`} share="morph" default="none">
            <Image
              src={p.src}
              alt={p.alt}
              width={p.width}
              height={p.height}
              placeholder="blur"
              blurDataURL={p.blurDataURL}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              loading={i < priority ? "eager" : "lazy"}
              className="h-auto w-full transition duration-700 ease-out group-hover:scale-[1.02] group-hover:opacity-90"
            />
          </ViewTransition>
          <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/70 to-transparent p-4 pt-12 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <span className="font-serif text-xl italic">{p.title}</span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-white/70">{p.series}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
