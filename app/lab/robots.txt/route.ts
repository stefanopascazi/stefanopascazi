import { robotsTxt } from "@/lib/robots";
import { siteUrl } from "@/lib/site";

// Servito come lab.<dominio>/robots.txt
export function GET() {
  return robotsTxt(siteUrl("lab"));
}
