// Contenuti di pressstartlab.<dominio>: calendario live, video e giochi.
import { cacheLife } from "next/cache";

// ID canale YouTube (inizia con "UC..."): se impostato, video, short e live arrivano da soli dai feed RSS.
// Lo trovi in YouTube Studio → Impostazioni → Canale → Impostazioni avanzate.
export const youtubeChannelId = "UCuO830DufERsJUyreiCWKHg";
export const channelUrl = "https://www.youtube.com/@press-startlab";

export type Game = { id: string; name: string; short: string };
export const games: Game[] = [
  { id: "sf6", name: "Street Fighter 6", short: "SF6" },
  { id: "sf4", name: "Street Fighter IV", short: "SFIV" },
  { id: "kof", name: "The King of Fighters", short: "KOF" },
  { id: "ff", name: "Fatal Fury", short: "FF" },
];
type GameId = (typeof games)[number]["id"];

// Live in programma. date in ISO con fuso: "2026-12-12T21:30:00+01:00"
// Quelle programmate su YouTube arrivano da sole: qui solo eventuali aggiunte manuali.
export type Live = { date: string; title: string; game?: GameId; durationMin?: number; url?: string };
export const schedule: Live[] = [
  // { date: "2026-12-12T21:30:00+01:00", title: "Ranked SF6: verso Master", game: "sf6", durationMin: 120 },
];

// Video pubblicati. id = la parte dopo "v=" (o dopo /shorts/) nell'URL YouTube.
export type VideoKind = "live" | "short" | "video";
export type Video = { id: string; title: string; kind: VideoKind; date: string; game?: GameId };
export const videos: Video[] = [
  // { id: "dQw4w9WgXcQ", title: "Live #1 — SF6 ranked", kind: "live", date: "2026-11-20", game: "sf6" },
];

export const gameName = (id?: string) => games.find((g) => g.id === id)?.short;

// Gioco dedotto dal titolo YouTube (per le live programmate)
const titleMatch: [RegExp, GameId][] = [
  [/street fighter 6|\bsf6\b/i, "sf6"],
  [/street fighter iv|\bsf ?4\b|\bsfiv\b/i, "sf4"],
  [/king of fighters|\bkof\b/i, "kof"],
  [/fatal fury|\bgarou\b/i, "ff"],
];
const guessGame = (title: string) => titleMatch.find(([re]) => re.test(title))?.[1];
export const thumb = (v: Video) => `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;
export const watchUrl = (v: Video) =>
  v.kind === "short" ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`;

// Playlist automatiche del canale: UC… → UULF… (video), UUSH… (short), UULV… (live passate)
const playlists: Record<VideoKind, string> = { video: "UULF", short: "UUSH", live: "UULV" };

// Ultimi 15 elementi di una playlist dal feed RSS pubblico (nessuna chiave richiesta)
async function feed(kind: VideoKind): Promise<Video[]> {
  if (!youtubeChannelId) return [];
  try {
    const id = playlists[kind] + youtubeChannelId.slice(2);
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?playlist_id=${id}`);
    if (!res.ok) return [];
    const xml = await res.text();
    return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
      const pick = (re: RegExp) => e.match(re)?.[1] ?? "";
      const title = pick(/<title>([\s\S]*?)<\/title>/)
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'");
      return {
        id: pick(/<yt:videoId>(.*?)<\/yt:videoId>/),
        title,
        date: pick(/<published>(.*?)<\/published>/).slice(0, 10),
        kind,
      } satisfies Video;
    });
  } catch {
    return [];
  }
}

// Il feed RSS non distingue le live programmate: lo dice la pagina del video (isUpcoming + orario di inizio)
async function scheduledStart(id: string): Promise<string | null> {
  try {
    const res = await fetch(`https://www.youtube.com/watch?v=${id}`, { headers: { "Accept-Language": "it" } });
    if (!res.ok) return null;
    const html = await res.text();
    if (!html.includes('"isUpcoming":true')) return null;
    return html.match(/"startTimestamp":"([^"]+)"/)?.[1] ?? null;
  } catch {
    return null;
  }
}

// Dati della pagina: ricalcolati ogni ora (data corrente + feed)
export async function getLabData() {
  "use cache";
  cacheLife("hours");

  const now = Date.now();
  // I dati scritti a mano vincono su quelli del feed (es. per marcare una live)
  const manual = new Map(videos.map((v) => [v.id, v]));
  const fetched = (await Promise.all((Object.keys(playlists) as VideoKind[]).map(feed))).flat();

  // Le live programmate sono in cima al feed live: si controllano solo le ultime 5
  const recentLives = fetched.filter((v) => v.kind === "live" && v.id).slice(0, 5);
  const starts = await Promise.all(recentLives.map((v) => scheduledStart(v.id)));
  const scheduled: Live[] = recentLives.flatMap((v, i) =>
    starts[i] ? [{ date: starts[i], title: v.title, game: guessGame(v.title), url: watchUrl(v) }] : [],
  );
  const pending = new Set(recentLives.filter((_, i) => starts[i]).map((v) => v.id));

  const upcoming = [...schedule, ...scheduled]
    .filter((l) => new Date(l.date).getTime() + (l.durationMin ?? 120) * 60_000 > now)
    .sort((a, b) => a.date.localeCompare(b.date));

  // Le live non ancora andate in onda stanno solo nel calendario
  const all = [...videos, ...fetched.filter((v) => v.id && !manual.has(v.id) && !pending.has(v.id))].sort((a, b) =>
    b.date.localeCompare(a.date),
  );

  return {
    upcoming,
    lives: all.filter((v) => v.kind === "live"),
    shorts: all.filter((v) => v.kind === "short"),
    longs: all.filter((v) => v.kind === "video"),
  };
}

// Link "aggiungi a Google Calendar" per una live
export function calendarLink(l: Live) {
  const start = new Date(l.date);
  const end = new Date(start.getTime() + (l.durationMin ?? 120) * 60_000);
  const fmt = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: `Press Start Lab — ${l.title}`,
    dates: `${fmt(start)}/${fmt(end)}`,
    details: l.url ?? channelUrl,
  });
  return `https://calendar.google.com/calendar/render?${p}`;
}
