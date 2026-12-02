import Link from "next/link";
import { photos, series, type SeriesId } from "@/lib/photos";

// Filtro per serie: "Tutte" + una voce per ogni serie
export function SeriesNav({ active }: { active?: SeriesId }) {
  const item = (href: string, label: string, count: number, on: boolean) => (
    <Link
      key={href}
      href={href}
      aria-current={on ? "page" : undefined}
      className={`whitespace-nowrap border-b pb-1 transition-colors ${
        on ? "border-foreground text-foreground" : "border-transparent text-muted hover:text-foreground"
      }`}
    >
      {label} <sup className="text-[10px]">{count}</sup>
    </Link>
  );

  return (
    <nav className="flex gap-6 overflow-x-auto text-sm uppercase tracking-[0.18em]">
      {item("/foto", "Tutte", photos.length, !active)}
      {(Object.keys(series) as SeriesId[]).map((id) =>
        item(`/serie/${id}`, series[id].title, photos.filter((p) => p.series === id).length, active === id),
      )}
    </nav>
  );
}
