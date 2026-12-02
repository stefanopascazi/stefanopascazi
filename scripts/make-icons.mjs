// Genera le icone del sito: cerchio metà luce / metà ombra su fondo scuro.
// Uso: node scripts/make-icons.mjs  → app/icon.svg, app/apple-icon.png, app/favicon.ico
import sharp from "sharp";
import { writeFile } from "node:fs/promises";
import path from "node:path";

const APP = path.resolve(import.meta.dirname, "..", "app");
const BG = "#0c0c0b";
const FG = "#ecebe6";

// radius: arrotondamento del quadrato (0 per apple-icon, iOS arrotonda da sé)
const svg = (radius) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="${radius}" fill="${BG}"/>
  <g transform="rotate(-35 32 32)">
    <path d="M32 12a20 20 0 0 0 0 40z" fill="${FG}"/>
    <circle cx="32" cy="32" r="19.25" fill="none" stroke="${FG}" stroke-width="1.5"/>
  </g>
</svg>`;

const png = (size, radius) => sharp(Buffer.from(svg(radius))).resize(size, size).png().toBuffer();

// ICO con immagini PNG incorporate (formato supportato da tutti i browser moderni)
function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const e = 6 + i * 16;
    header.writeUInt8(size >= 256 ? 0 : size, e);
    header.writeUInt8(size >= 256 ? 0 : size, e + 1);
    header.writeUInt16LE(1, e + 4); // planes
    header.writeUInt16LE(32, e + 6); // bpp
    header.writeUInt32LE(data.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map((i) => i.data)]);
}

await writeFile(path.join(APP, "icon.svg"), svg(14));
await writeFile(path.join(APP, "apple-icon.png"), await png(180, 0));
const sizes = [16, 32, 48];
await writeFile(
  path.join(APP, "favicon.ico"),
  ico(await Promise.all(sizes.map(async (size) => ({ size, data: await png(size, 14) })))),
);
console.log("✓ app/icon.svg, app/apple-icon.png, app/favicon.ico");
