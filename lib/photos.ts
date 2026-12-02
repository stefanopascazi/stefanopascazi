// Catalogo foto: unisce i dati tecnici generati (photos.data.json) con i testi editoriali scritti a mano.
// Per rigenerare i dati tecnici: `npm run photos`.
import data from "./photos.data.json";

type Raw = {
  file: string;
  slug: string;
  src: string;
  width: number;
  height: number;
  blurDataURL: string;
  mono: boolean;
  exif: Partial<Record<"camera" | "lens" | "focal" | "aperture" | "shutter" | "iso" | "date", string>>;
};

const raw = data as Raw[];

export type SeriesId = "strada" | "volti" | "luoghi" | "silenzi";

export const series: Record<SeriesId, { title: string; intro: string }> = {
  strada: {
    title: "Strada",
    intro:
      "Luce dura, ombre nette, persone di passaggio. La città come palcoscenico involontario.",
  },
  volti: {
    title: "Volti",
    intro: "Ritratti in penombra: lo sguardo, le mani, ciò che resta quando la luce si ritira.",
  },
  luoghi: {
    title: "Luoghi",
    intro: "Portici, facciate, viali. Architetture lette attraverso la geometria della luce.",
  },
  silenzi: {
    title: "Silenzi",
    intro: "Mare, cielo, animali, campi. Fotografie fatte soprattutto di spazio vuoto.",
  },
};

type Editorial = { title: string; alt: string; series: SeriesId };

// Ordine = ordine di visualizzazione nell'archivio.
const editorial: Record<string, Editorial> = {
  "r-j6a2363": { title: "Passeggiata", series: "strada", alt: "Un uomo e un piccolo cane camminano su una rampa tagliata in diagonale da luce e ombra" },
  "r-5905": { title: "Linea d'ombra", series: "strada", alt: "Un uomo con occhiali da sole cammina sul confine tra un muro in ombra e uno illuminato" },
  "2000d-4985": { title: "Occhi chiusi", series: "volti", alt: "Ritratto di una ragazza con occhiali e occhi chiusi che emerge da uno sfondo nero" },
  "r-7519": { title: "Portici", series: "luoghi", alt: "Un lungo porticato ad archi attraversato da lame di luce sul pavimento" },
  "j6a3330": { title: "Partenze", series: "silenzi", alt: "Uccelli su un filo e in volo in un cielo bianco quasi vuoto" },
  "r-j6a2414": { title: "Taglio di luce", series: "strada", alt: "Una figura in camicia attraversa una diagonale di luce su fondo nero" },
  "r-4393": { title: "Crepe", series: "strada", alt: "Una persona fotografata attraverso un vetro frantumato a raggiera" },
  "r-7950": { title: "Fiori per lei", series: "volti", alt: "Ritratto di un'anziana signora che tiene in grembo un mazzo di fiori" },
  "mg-2272": { title: "Scia", series: "silenzi", alt: "Una barca lontana traccia una scia sottile su un mare scuro e calmo" },
  "r-j6a2623": { title: "Fontana", series: "strada", alt: "Un bambino sorride sotto gli spruzzi controluce di una fontana, accanto ad adulti" },
  "r-5902": { title: "Colonnato", series: "luoghi", alt: "Un colonnato scuro inquadra una piazza luminosa con una colonna monumentale" },
  "img-4312-modifica": { title: "Conversazione", series: "silenzi", alt: "Due corvi su un tetto di coppi contro un cielo bianco" },
  "r-j6a3504": { title: "Penombra", series: "volti", alt: "Una donna a occhi chiusi, il volto toccato da una striscia di luce nel buio" },
  "r-5937": { title: "Siamo aperti", series: "strada", alt: "Vetrina di un locale con la scritta dipinta Siamo aperti, cosa aspetti? Entra!" },
  "r-7791": { title: "Mulini", series: "luoghi", alt: "Una fila di mulini a vento bianchi con pale di legno su una collina sabbiosa" },
  "r-j6a2335": { title: "Di corsa", series: "strada", alt: "Un uomo in canottiera passa di corsa, mosso, in un sottopasso pieno di contrasti" },
  "5d-7181": { title: "Girasole", series: "silenzi", alt: "Un girasole in piena luce su fondo scuro" },
  "r-j6a3655-2": { title: "Capovolta", series: "volti", alt: "Ritratto capovolto di una ragazza sdraiata che guarda in camera sorridendo" },
  "r-7533": { title: "Facciata", series: "luoghi", alt: "Facciata rinascimentale illuminata di taglio, con due persone piccole alla base" },
  "r-j6a2367": { title: "Metà", series: "strada", alt: "Un uomo diviso a metà dal bordo nero di una vetrina che lo riflette" },
  "senza-titolo-5296": { title: "Surfisti d'inverno", series: "silenzi", alt: "Un gruppo di surfisti con le tavole cammina su una spiaggia sotto un cielo di nuvole" },
  "r-j6a2705": { title: "Cappello", series: "strada", alt: "Silhouette di una persona con cappello a tesa larga che emerge dal buio" },
  "r-fd-28-5173": { title: "Famiglia", series: "volti", alt: "Due uomini sorridenti e una bambina con un berretto a orecchie in un pub" },
  "img-4864": { title: "Alveare", series: "luoghi", alt: "Facciata di un condominio con balconi ripetuti a griglia" },
  "r-5951": { title: "In diretta", series: "strada", alt: "Uno spettatore di spalle filma un concerto col telefono, tra fumo e luci di scena" },
  "r-5345": { title: "Acqua ferma", series: "silenzi", alt: "Un'oca nuota su un lago calmo accanto a rami spogli" },
  "2000d-1644": { title: "Luce di schermo", series: "volti", alt: "Un uomo con occhiali illuminato solo dalla luce del telefono nel buio" },
  "r-j6a3066": { title: "Bagno 90", series: "strada", alt: "Gambe di due persone su lettini in spiaggia viste dall'alto, all'ombra di un ombrellone" },
  "mg-3262": { title: "Il viale", series: "luoghi", alt: "Un viale alberato che si perde in fondo, con chiazze di luce sull'asfalto" },
  "r-5836-2": { title: "Davanti al mare", series: "volti", alt: "Due uomini in camicia e occhiali da sole in piedi su una spiaggia di ciottoli" },
  "r-4205": { title: "Geometrie di luce", series: "strada", alt: "Fasci laser a ventaglio sopra la folla di un concerto all'aperto" },
  "2000d-6161": { title: "Il grano", series: "silenzi", alt: "Una mano sfiora le spighe in un campo di grano" },
  "r-j6a3621-2": { title: "Silenzio", series: "volti", alt: "Ritratto in penombra di una donna dai lunghi capelli scuri" },
  "r-5917": { title: "Riflesso", series: "strada", alt: "Un uomo fotografa il proprio riflesso in una vetrina sovrapposto alla piazza" },
  "img-4757": { title: "Vedetta", series: "silenzi", alt: "Un gabbiano posato su un lampione tondo contro il cielo grigio" },
  "img-1859": { title: "La panchina", series: "strada", alt: "Una coppia di anziani di spalle seduta su una panchina davanti a un laghetto con fontana" },
  "r-0656-esportazione-jpg-massima-2": { title: "Raccolto", series: "strada", alt: "Mani a coppa piene di olive appena raccolte sopra un cappello" },
};

export type Photo = Raw & Editorial & { index: number };

const bySlug = new Map(raw.map((p) => [p.slug, p]));

// Foto dell'archivio, nell'ordine editoriale
export const photos: Photo[] = Object.entries(editorial).flatMap(([slug, ed], index) => {
  const r = bySlug.get(slug);
  return r ? [{ ...r, ...ed, index }] : [];
});

// Foto di Stefano, usate solo nella pagina "Chi sono"
export const portrait = bySlug.get("profilo")!;
export const colorPortrait = bySlug.get("r-7715")!;

export const getPhoto = (slug: string) => photos.find((p) => p.slug === slug);

export const getSeries = (id: SeriesId) => photos.filter((p) => p.series === id);

export const isSeriesId = (s: string): s is SeriesId => s in series;

// Prev/next circolari
export function neighbours(p: Photo) {
  const n = photos.length;
  return { prev: photos[(p.index - 1 + n) % n], next: photos[(p.index + 1) % n] };
}

// Riga EXIF compatta: "50mm · f/8 · 1/320s · ISO 800"
export const exifLine = (p: Raw) =>
  [p.exif.focal, p.exif.aperture, p.exif.shutter, p.exif.iso].filter(Boolean).join(" · ");
