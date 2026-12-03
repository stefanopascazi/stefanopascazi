import { robotsTxt } from "@/lib/robots";
import { siteUrl } from "@/lib/site";

// Servito come photography.<dominio>/robots.txt
export function GET() {
  return robotsTxt(siteUrl("photography"));
}
