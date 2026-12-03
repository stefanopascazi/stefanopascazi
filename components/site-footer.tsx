import { site, siteUrl, sites, type SiteKey } from "@/lib/site";

// Footer comune: rimandi agli altri sottodomini + social
export function SiteFooter({ current, note }: { current?: SiteKey; note?: string }) {
  const others = [
    ...(current ? [{ href: siteUrl(), label: site.name }] : []),
    ...(Object.keys(sites) as SiteKey[])
      .filter((k) => k !== current)
      .map((k) => ({ href: siteUrl(k), label: sites[k].name })),
  ];
  const social = [
    site.social.instagram && { href: site.social.instagram, label: "Instagram" },
    site.social.youtube && { href: site.social.youtube, label: "YouTube" },
    site.social.github && { href: site.social.github, label: "GitHub" },
    site.social.email && { href: `mailto:${site.social.email}`, label: "Email" },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-[1600px] gap-6 px-5 py-8 text-xs uppercase tracking-[0.18em] text-muted sm:grid-cols-[1fr_auto] sm:px-10">
        <div className="space-y-3">
          <p>
            © {site.name}
            {note && ` — ${note}`}
          </p>
          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Altri siti">
            {others.map((o) => (
              <a key={o.href} href={o.href} className="hover:text-foreground">
                {o.label} ↗
              </a>
            ))}
          </nav>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 sm:justify-end sm:self-end" aria-label="Social">
          {social.map((s) => (
            <a key={s.href} href={s.href} className="hover:text-foreground">
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
