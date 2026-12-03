import type { Metadata } from "next";
import { PhotoGrid } from "@/components/photography/photo-grid";
import { SeriesNav } from "@/components/photography/series-nav";
import { photos } from "@/lib/photos";
import { og } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Archivio",
  description: "Tutte le fotografie di Stefano Pascazi: strada, volti, luoghi e silenzi in bianco e nero.",
  alternates: { canonical: "/foto" },
  openGraph: og({ url: "/foto", images: [{ url: "/photos/r-j6a2363.jpg", width: 1707, height: 2560 }] }),
};

export default function ArchivePage() {
  return (
    <div className="mx-auto max-w-[1600px] px-5 pb-28 pt-32 sm:px-10">
      <header className="rise mb-12 grid gap-8 md:grid-cols-12">
        <h1 className="font-serif text-6xl tracking-tight sm:text-8xl md:col-span-7">Archivio</h1>
        <p className="self-end text-muted md:col-span-5">
          {photos.length} fotografie scattate tra il 2023 e oggi, quasi tutte in bianco e nero. Clicca su una foto per
          vederla a schermo pieno con i dati di scatto.
        </p>
      </header>
      <div className="mb-10">
        <SeriesNav />
      </div>
      <PhotoGrid photos={photos} priority={3} />
    </div>
  );
}
