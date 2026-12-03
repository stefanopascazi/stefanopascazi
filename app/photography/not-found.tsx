import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70svh] max-w-[1600px] flex-col justify-end px-5 pb-20 pt-32 sm:px-10">
      <p className="text-xs uppercase tracking-[0.3em] text-muted">404</p>
      <h1 className="mt-4 font-serif text-6xl sm:text-8xl">Fuori fuoco.</h1>
      <p className="mt-6 text-muted">Questa pagina non esiste, o forse non l&apos;ho ancora scattata.</p>
      <Link href="/foto" className="mt-8 w-fit border-b border-foreground/40 pb-1 text-sm uppercase tracking-[0.2em]">
        Torna all&apos;archivio
      </Link>
    </div>
  );
}
