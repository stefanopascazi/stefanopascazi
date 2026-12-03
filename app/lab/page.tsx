import { VideoGrid } from "@/components/lab/video-grid";
import { calendarLink, channelUrl, gameName, games, getLabData } from "@/lib/lab";
import { JsonLd, person, website } from "@/lib/seo";

const day = (d: string) =>
  new Intl.DateTimeFormat("it-IT", { timeZone: "Europe/Rome", weekday: "short", day: "2-digit", month: "short" }).format(new Date(d));
const time = (d: string) =>
  new Intl.DateTimeFormat("it-IT", { timeZone: "Europe/Rome", hour: "2-digit", minute: "2-digit" }).format(new Date(d));

function Heading({ id, kicker, children }: { id: string; kicker: string; children: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-t border-line pt-6">
      <h2 id={id} className="font-display text-5xl uppercase leading-none sm:text-6xl">
        {children}
      </h2>
      <span className="font-mono text-xs uppercase tracking-widest text-muted">{kicker}</span>
    </div>
  );
}

export default async function LabHome() {
  const { upcoming, lives, shorts, longs } = await getLabData();
  const next = upcoming[0];

  return (
    <>
      <JsonLd data={[person, website("lab")]} />

      {/* Apertura */}
      <section className="relative overflow-hidden">
        {/* Griglia "arena" decorativa */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.15] [background-image:linear-gradient(var(--accent)_1px,transparent_1px),linear-gradient(90deg,var(--accent)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,transparent,black_40%,transparent)]"
        />
        <div className="relative mx-auto max-w-[1600px] px-5 pb-20 pt-32 sm:px-10 sm:pt-40">
          <p className="rise font-mono text-xs uppercase tracking-[0.3em] text-accent-2">Player 1 · Ready</p>
          <h1 className="rise mt-4 font-display text-[clamp(4rem,17vw,13rem)] uppercase leading-[0.85]">
            Press
            <br />
            Start <span className="text-accent">Lab</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/80">
            Il mio lato nerd: picchiaduro, frame data e tanta pratica. Live, short e video su Street Fighter, King of
            Fighters, Fatal Fury e dintorni.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={channelUrl}
              className="bg-accent px-6 py-3 font-display text-xl uppercase tracking-wide text-background transition-transform hover:-translate-y-0.5"
            >
              Iscriviti al canale
            </a>
            {next ? (
              <a href="#calendario" className="border border-line px-6 py-3 font-mono text-sm hover:border-accent-2">
                Prossima live: {day(next.date)} · {time(next.date)}
              </a>
            ) : (
              <span className="font-mono text-sm text-muted">Nuove live in arrivo</span>
            )}
          </div>
          <ul className="mt-12 flex flex-wrap gap-2" aria-label="Giochi">
            {games.map((g) => (
              <li key={g.id} className="border border-line px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-foreground/80">
                {g.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto max-w-[1600px] space-y-24 px-5 pb-28 sm:px-10">
        {/* Calendario */}
        <section aria-labelledby="calendario" className="scroll-mt-20">
          <Heading id="calendario" kicker="Orari in ora italiana">
            Calendario
          </Heading>
          {upcoming.length ? (
            <ol className="divide-y divide-line border-y border-line">
              {upcoming.map((l) => (
                <li key={l.date} className="grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-3 py-5 sm:grid-cols-[9rem_1fr_auto]">
                  <div className="font-display text-2xl uppercase leading-none text-accent-2 sm:text-3xl">
                    {day(l.date)}
                    <span className="mt-1 block font-mono text-sm text-muted">{time(l.date)}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-widest text-accent">{gameName(l.game)}</p>
                    <p className="mt-1 text-xl font-medium">{l.title}</p>
                  </div>
                  <div className="col-span-2 flex flex-wrap gap-2 font-mono text-xs sm:col-span-1 sm:justify-end">
                    <a href={calendarLink(l)} className="border border-line px-3 py-2 hover:border-accent-2">
                      + Calendario
                    </a>
                    <a href={l.url ?? channelUrl} className="border border-line px-3 py-2 hover:border-accent">
                      Guarda ↗
                    </a>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p className="border border-dashed border-line p-6 text-sm text-muted">
              Nessuna live in programma in questo momento.{" "}
              <a href={channelUrl} className="text-foreground underline underline-offset-4">
                Iscriviti al canale
              </a>{" "}
              per non perdere la prossima.
            </p>
          )}
        </section>

        <section aria-labelledby="live" className="scroll-mt-20">
          <Heading id="live" kicker={`${lives.length} live`}>
            Live passate
          </Heading>
          <VideoGrid items={lives} empty="Le registrazioni delle live arriveranno qui." />
        </section>

        <section aria-labelledby="short" className="scroll-mt-20">
          <Heading id="short" kicker={`${shorts.length} short`}>
            Short
          </Heading>
          <VideoGrid items={shorts} empty="Combo, punish e momenti da un minuto: presto qui." />
        </section>

        <section aria-labelledby="video" className="scroll-mt-20">
          <Heading id="video" kicker={`${longs.length} video`}>
            Video
          </Heading>
          <VideoGrid items={longs} empty="Guide, analisi e approfondimenti in lavorazione." />
        </section>
      </div>
    </>
  );
}
