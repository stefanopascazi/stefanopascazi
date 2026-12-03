// robots.txt per sottodominio: ognuno indica la propria sitemap
export const robotsTxt = (base: string) =>
  new Response(`User-Agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
