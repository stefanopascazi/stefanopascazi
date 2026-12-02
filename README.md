<p align="center">
  <img src="public/photos/profilo.jpg" alt="Stefano Pascazi" width="160" />
</p>

<h1 align="center">Stefano Pascazi</h1>

<p align="center">
  Senior developer di giorno, fotografo in bianco e nero il resto del tempo.<br/>
  Nato a Roma nel 1980, oggi lavoro in una grande azienda della Romagna.
</p>

<p align="center">
  <a href="https://stefanopascazi.it">stefanopascazi.it</a> ·
  <a href="https://www.instagram.com/stefano.pascazi.photo/">Instagram</a> ·
  <a href="https://www.youtube.com/@press-startlab">YouTube</a>
</p>

---

Scrivo software da anni e fotografo da quando ho capito che le due cose si somigliano: in entrambe conta
guardare bene, togliere il superfluo e avere pazienza. I progetti qui sotto nascono quasi tutti da un'esigenza
mia, prima di diventare qualcosa che può servire anche ad altri.

## Progetti

### 📷 [shoots](https://github.com/stefanopascazi/shoots) — il tuo stile di sviluppo, imparato in locale

Il progetto in cui le mie due passioni si incontrano. `shoots` è una CLI che **impara come sviluppi le tue foto
dal catalogo che hai già editato** e propone un punto di partenza per ogni nuovo scatto, scritto come sidecar XMP
che l'editor apre direttamente. Lo stesso principio dei servizi di sviluppo assistito in abbonamento, con una
differenza che cambia tutto: **il modello si addestra sul tuo computer, sulle tue foto, e nulla viene mai caricato
online.**

- **Impara il tuo sviluppo** e lo affina con le correzioni che fai davvero.
- **Impara il tuo occhio**: confronti le tue foto a coppie e ottieni un profilo di valutazione che si applica anche
  a scatti mai giudicati.
- **Scarta le foto fuori fuoco** con un rilevamento della sfocatura che tiene conto della profondità di campo.
- **Assegna stelle e parole chiave** con un modello AI locale; scarica e rinomina le schede, verificando i checksum.
- Regole fisse: **nessun file originale viene mai cancellato o sovrascritto**, tutto gira in locale, la CLI resta
  gratuita. Ogni comando supporta `--json` e `--dry-run`, quindi entra in script, cron e CI.
- Supporta Lightroom Classic, Camera Raw e Bridge; RapidRAW è già funzionante, altri editor sono in coda.

**354 commit** da luglio 2026, binari standalone per macOS, Linux e Windows, e un sito di documentazione dedicato,
[shoots-ai.com](https://www.shoots-ai.com) ([sorgente](https://github.com/stefanopascazi/shoots-ai)), che si
sincronizza da solo con la documentazione del repository principale.

`TypeScript` `Node.js` `Lua` `AI locale` `XMP/EXIF`

### 💶 [MonetIO](https://github.com/stefanopascazi/monetio) — i soldi di casa, in ordine

Un'app per gestire le finanze di una famiglia, pensata per essere usata da tutti, non solo da chi ama i fogli di
calcolo. Si lavora in un **nucleo** condiviso, su invito, con conti visibili a tutti o solo a sé.

- Conti, movimenti (uscite, entrate, giroconti, bonifici, CBill), ricorrenze, quote e scadenze.
- Import degli estratti conto e sincronizzazione giornaliera, export dei dati.
- Analisi, statistiche e **proiezioni** del saldo a fine mese.
- Un **assistente basato su Claude** a cui fare domande sui propri soldi in linguaggio naturale.
- Un [manuale d'uso](https://claude.ai/artifact/BeLueZC9VQ7wwGQTq57ENa) scritto per chi non è tecnico.

Dietro la semplicità c'è un lavoro curato sul processo: **313 commit in meno di un mese**, test a ogni push su
GitHub Actions con deploy su Vercel solo se passano, migrazioni del database applicate in build, e uno stack
Docker completo (Supabase self-hosted, Postgres, auth, email di test) per sviluppare senza mai toccare la
produzione.

`Next.js 16` `React 19` `Supabase/Postgres` `Claude API` `Docker` `GitHub Actions` `Vercel`

### 🖤 [stefanopascazi.it](https://stefanopascazi.it) — questo repository

Il mio portfolio fotografico: fotografia di strada, ritratti, luoghi e silenzi, quasi tutto in bianco e nero.
Archivio filtrabile per serie, galleria in sovrimpressione che non fa cambiare pagina, una pagina indicizzabile per
ogni foto con i dati di scatto letti dagli EXIF. Le immagini web si generano dagli originali con
`npm run photos`.

`Next.js 16` `Cache Components` `Tailwind CSS 4` `sharp`

<p align="center">
  <img src="public/photos/r-j6a2363.jpg" alt="Passeggiata" width="32%" />
  <img src="public/photos/r-7519.jpg" alt="Portici" width="32%" />
  <img src="public/photos/r-5905.jpg" alt="Linea d'ombra" width="32%" />
</p>

## Attrezzatura

Canon EOS R e, prima, EOS 2000D e 5D Mark II. Obiettivi preferiti: EF 50mm f/1.8 STM, EF 20-35mm e un vecchio
**Canon FD 28mm f/2.8 S.S.C.** completamente manuale, senza contatti: non registra nulla negli EXIF.
