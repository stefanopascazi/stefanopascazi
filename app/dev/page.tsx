import { contactTopics, projects, skills } from "@/lib/dev";
import { JsonLd, person, website } from "@/lib/seo";
import { site } from "@/lib/site";

const mail = (subject: string) => `mailto:${site.social.email}?subject=${encodeURIComponent(subject)}`;

export default function DevHome() {
  return (
    <>
      <JsonLd data={[person, website("dev")]} />

      {/* Apertura */}
      <section className="mx-auto max-w-[1600px] px-5 pb-20 pt-32 sm:px-10 sm:pt-40">
        <p className="rise font-mono text-sm text-accent">$ whoami</p>
        <h1 className="rise mt-4 max-w-5xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
          Senior software developer. Costruisco prodotti dall&apos;idea al deploy.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/80">
          Lavoro in una grande azienda della Romagna tra architetture software, codice e problemi da risolvere. Fuori
          orario costruisco strumenti miei: quasi sempre nascono da un&apos;esigenza personale e diventano utili anche ad
          altri.
        </p>
        <div className="mt-10 flex flex-wrap gap-3 font-mono text-sm">
          <a href="#contatti" className="bg-accent px-5 py-3 font-medium text-background transition-opacity hover:opacity-85">
            Get in touch
          </a>
          <a href={site.social.github} className="border border-line px-5 py-3 transition-colors hover:border-accent">
            GitHub ↗
          </a>
        </div>
      </section>

      {/* Progetti */}
      <section id="progetti" className="mx-auto max-w-[1600px] scroll-mt-20 px-5 sm:px-10">
        <h2 className="border-t border-line pt-6 font-mono text-sm text-muted">{"// progetti"}</h2>
        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {projects.map((p) => (
            <article key={p.slug} className="flex flex-col border border-line p-6 transition-colors hover:border-accent/60">
              <h3 className="font-mono text-2xl font-semibold break-words">{p.name}</h3>
              <p className="mt-1 text-accent">{p.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-foreground/80">{p.summary}</p>
              <ul className="mt-5 space-y-2 text-sm text-foreground/75">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="text-accent-2" aria-hidden>
                      ▸
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              {p.stat && <p className="mt-5 font-mono text-xs text-muted">{p.stat}</p>}
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Stack">
                {p.stack.map((s) => (
                  <li key={s} className="border border-line px-2 py-1 font-mono text-[11px] text-foreground/70">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6 font-mono text-sm">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} className="underline decoration-line underline-offset-4 hover:decoration-accent">
                    {l.label} ↗
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Metodo e competenze */}
      <section id="metodo" className="mx-auto grid max-w-[1600px] scroll-mt-20 gap-10 px-5 py-28 sm:px-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 className="font-mono text-sm text-muted">{"// metodo"}</h2>
          <p className="mt-6 text-3xl font-semibold leading-snug tracking-tight sm:text-4xl">
            Piccoli passi, test a ogni push, deploy solo se è tutto verde.
          </p>
          <p className="mt-6 leading-relaxed text-foreground/75">
            Ambienti locali identici alla produzione, migrazioni versionate, nessuna sorpresa il venerdì. Mi piace il
            codice che si spiega da solo e i prodotti che non richiedono un manuale per essere usati.
          </p>
        </div>
        <dl className="grid gap-8 sm:grid-cols-2 md:col-span-6 md:col-start-7">
          {skills.map((s) => (
            <div key={s.area}>
              <dt className="font-mono text-xs uppercase tracking-widest text-accent">{s.area}</dt>
              <dd className="mt-3 space-y-1 text-foreground/85">
                {s.items.map((i) => (
                  <p key={i}>{i}</p>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Get in touch */}
      <section id="contatti" className="mx-auto mb-28 max-w-[1600px] scroll-mt-20 px-5 sm:px-10">
        <div className="border border-line p-6 sm:p-10">
          <h2 className="font-mono text-sm text-muted">{"// get in touch"}</h2>
          <p className="mt-6 max-w-3xl text-3xl font-semibold leading-snug tracking-tight sm:text-5xl">
            Hai un progetto, un&apos;idea o una domanda? Scrivimi.
          </p>
          <p className="mt-6 text-sm text-muted">Scegli un argomento: si apre la tua email con l&apos;oggetto già compilato.</p>
          <div className="mt-4 flex flex-wrap gap-3 font-mono text-sm">
            {contactTopics.map((t) => (
              <a key={t} href={mail(t)} className="border border-line px-4 py-2 transition-colors hover:border-accent hover:text-accent">
                {t}
              </a>
            ))}
          </div>
          <a href={`mailto:${site.social.email}`} className="mt-8 inline-block break-all font-mono text-lg text-accent sm:text-2xl">
            {site.social.email}
          </a>
        </div>
      </section>
    </>
  );
}
