import { NextResponse, type NextRequest } from "next/server";
import { rootDomain, siteUrl, sites, type SiteKey } from "@/lib/site";

const rootHost = rootDomain.replace(/:\d+$/, "");
const bySub = new Map(Object.entries(sites).map(([key, s]) => [s.sub as string, key as SiteKey]));
// Vecchi URL del portfolio sul dominio principale
const legacy = /^\/(foto|serie|chi-sono)(\/|$)/;

const strip = (path: string, prefix: string) => path.slice(prefix.length) || "/";
const within = (path: string, prefix: string) => path === prefix || path.startsWith(`${prefix}/`);

// Smista ogni richiesta sul sito giusto in base al sottodominio
export function proxy(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").replace(/:\d+$/, "");
  const { pathname, search } = req.nextUrl;
  const key = host.endsWith(`.${rootHost}`) ? bySub.get(host.slice(0, -rootHost.length - 1)) : undefined;

  if (key) {
    const { prefix } = sites[key];
    // Il prefisso interno non si espone: /photography/foto → /foto
    if (within(pathname, prefix)) return NextResponse.redirect(siteUrl(key, strip(pathname, prefix) + search), 301);

    const url = req.nextUrl.clone();
    url.pathname = pathname === "/" ? prefix : prefix + pathname;
    return NextResponse.rewrite(url);
  }

  // Dominio principale: niente accesso diretto ai siti interni, vecchi URL verso photography
  if (host === rootHost || host === `www.${rootHost}`) {
    for (const [k, s] of Object.entries(sites) as [SiteKey, (typeof sites)[SiteKey]][]) {
      if (within(pathname, s.prefix)) return NextResponse.redirect(siteUrl(k, strip(pathname, s.prefix) + search), 301);
    }
    if (legacy.test(pathname)) return NextResponse.redirect(siteUrl("photography", pathname + search), 301);
  }
  return NextResponse.next();
}

export const config = {
  // Esclusi asset statici e icone; robots.txt e sitemap.xml passano (sono per sito)
  matcher: ["/((?!_next/|photos/|media/|favicon\\.ico|icon\\.svg|apple-icon\\.png).*)"],
};
