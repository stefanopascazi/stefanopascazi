// Converte images/*.jpg in versioni web (public/photos) + genera lib/photos.data.json con dimensioni, blur ed EXIF.
// Uso: node scripts/process-photos.mjs
import sharp from "sharp";
import { readdir, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "images");
const OUT = path.join(ROOT, "public", "photos");
const DATA = path.join(ROOT, "lib", "photos.data.json");
const MAX = 2560;

// Slug leggibile dal nome file
const slugify = (f) =>
  path.parse(f).name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Parser EXIF minimale (TIFF): legge IFD0 + ExifIFD, solo i tag che servono
function parseExif(buf) {
  if (!buf) return {};
  let o = buf.indexOf("Exif\0\0") === 0 ? 6 : 0;
  const le = buf.toString("ascii", o, o + 2) === "II";
  const u16 = (p) => (le ? buf.readUInt16LE(o + p) : buf.readUInt16BE(o + p));
  const u32 = (p) => (le ? buf.readUInt32LE(o + p) : buf.readUInt32BE(o + p));
  const s32 = (p) => (le ? buf.readInt32LE(o + p) : buf.readInt32BE(o + p));
  const SIZES = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };
  const readIfd = (off) => {
    const tags = {};
    const n = u16(off);
    for (let i = 0; i < n; i++) {
      const e = off + 2 + i * 12;
      const tag = u16(e), type = u16(e + 2), count = u32(e + 4);
      const size = (SIZES[type] ?? 1) * count;
      const vp = size > 4 ? u32(e + 8) : e + 8;
      let v;
      if (type === 2) v = buf.toString("utf8", o + vp, o + vp + count).replace(/\0+$/, "").trim();
      else if (type === 3) v = u16(vp);
      else if (type === 4) v = u32(vp);
      else if (type === 5) v = u32(vp) / u32(vp + 4);
      else if (type === 10) v = s32(vp) / s32(vp + 4);
      tags[tag] = v;
    }
    return tags;
  };
  try {
    const ifd0 = readIfd(u32(4));
    const ex = ifd0[0x8769] ? readIfd(ifd0[0x8769]) : {};
    return {
      make: ifd0[0x010f], model: ifd0[0x0110],
      date: ex[0x9003], exposure: ex[0x829a], fNumber: ex[0x829d],
      iso: ex[0x8827], focal: ex[0x920a], lens: ex[0xa434],
    };
  } catch {
    return {};
  }
}

// Obiettivo manuale senza contatti: non scrive EXIF, quindi niente obiettivo né diaframma.
// Se mancano entrambi, lo scatto è stato fatto con questo.
const MANUAL_LENS = { lens: "Canon FD 28mm f/2.8 S.S.C.", focal: 28 };

const fmtShutter = (t) => (!t ? undefined : t >= 1 ? `${+t.toFixed(1)}s` : `1/${Math.round(1 / t)}s`);

await mkdir(OUT, { recursive: true });
await mkdir(path.dirname(DATA), { recursive: true });

const files = (await readdir(SRC)).filter((f) => /\.jpe?g$/i.test(f)).sort();
const result = [];

for (const file of files) {
  const slug = slugify(file);
  const img = sharp(path.join(SRC, file)).rotate();
  const meta = await sharp(path.join(SRC, file)).metadata();
  const exif = parseExif(meta.exif);
  if (!exif.lens && !exif.fNumber) Object.assign(exif, MANUAL_LENS);

  const info = await img
    .clone()
    .resize(MAX, MAX, { fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 84, mozjpeg: true })
    .withMetadata({ exif: {} })
    .toFile(path.join(OUT, `${slug}.jpg`));

  const blur = await img.clone().resize(16, 16, { fit: "inside" }).jpeg({ quality: 50 }).toBuffer();
  const stats = await img.clone().stats();

  result.push({
    file,
    slug,
    src: `/photos/${slug}.jpg`,
    width: info.width,
    height: info.height,
    blurDataURL: `data:image/jpeg;base64,${blur.toString("base64")}`,
    // Grayscale se i canali RGB coincidono (quasi)
    mono: stats.channels.length < 3 ||
      Math.abs(stats.channels[0].mean - stats.channels[2].mean) < 1.5,
    exif: {
      camera: [exif.make, exif.model].filter(Boolean).join(" ").replace(/^(\w+) \1/i, "$1") || undefined,
      lens: exif.lens || undefined,
      focal: exif.focal ? `${Math.round(exif.focal)}mm` : undefined,
      aperture: exif.fNumber ? `f/${+exif.fNumber.toFixed(1)}` : undefined,
      shutter: fmtShutter(exif.exposure),
      iso: exif.iso ? `ISO ${exif.iso}` : undefined,
      date: exif.date ? exif.date.slice(0, 10).replace(/:/g, "-") : undefined,
    },
  });
  console.log(`✓ ${file} → ${slug}.jpg (${info.width}×${info.height}, ${(info.size / 1e6).toFixed(1)}MB)`);
}

await writeFile(DATA, JSON.stringify(result, null, 2));
console.log(`\n${result.length} foto → ${path.relative(ROOT, DATA)}`);
