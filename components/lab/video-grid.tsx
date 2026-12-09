import Image from "next/image";
import { gameName, thumb, watchUrl, type Video } from "@/lib/lab";
import { VideoLink } from "./video-link";

// Griglia video YouTube: miniatura + titolo, apre il player in modale. Gli short sono verticali.
export function VideoGrid({ items, empty }: { items: Video[]; empty: string }) {
  if (!items.length) return <p className="border border-dashed border-line p-6 text-sm text-muted">{empty}</p>;
  const vertical = items[0].kind === "short";
  return (
    <ul className={`grid gap-4 ${vertical ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
      {items.map((v) => (
        <li key={v.id}>
          <VideoLink id={v.id} href={watchUrl(v)} title={v.title} vertical={vertical} className="group block">
            <div className={`relative overflow-hidden border border-line ${vertical ? "aspect-[9/16]" : "aspect-video"}`}>
              <Image
                src={thumb(v)}
                alt=""
                fill
                sizes={vertical ? "(min-width: 1024px) 20vw, 50vw" : "(min-width: 1024px) 33vw, 100vw"}
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 grid place-items-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="bg-accent px-3 py-1 font-display text-lg uppercase text-background">Play</span>
              </span>
            </div>
            <p className="mt-3 line-clamp-2 font-medium leading-snug group-hover:text-accent">{v.title}</p>
            <p className="mt-1 font-mono text-xs text-muted">
              {new Date(v.date).toLocaleDateString("it-IT", { day: "numeric", month: "short", year: "numeric" })}
              {gameName(v.game) && ` · ${gameName(v.game)}`}
            </p>
          </VideoLink>
        </li>
      ))}
    </ul>
  );
}
