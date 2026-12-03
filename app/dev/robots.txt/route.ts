import { robotsTxt } from "@/lib/robots";
import { siteUrl } from "@/lib/site";

// Servito come dev.<dominio>/robots.txt
export function GET() {
  return robotsTxt(siteUrl("dev"));
}
