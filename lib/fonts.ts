// Font condivisi: ogni root layout applica fontVars su <html>
import { Anton, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
// Display condensato per Press Start Lab
const display = Anton({ variable: "--font-display", subsets: ["latin"], weight: "400" });

export const fontVars = `${sans.variable} ${mono.variable} ${serif.variable} ${display.variable}`;
