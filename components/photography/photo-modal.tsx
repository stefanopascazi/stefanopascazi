"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";

type Props = {
  href: string;
  prev: string;
  next: string;
  label: string;
  counter: string;
  children: React.ReactNode;
};

// Overlay galleria: Esc/click fuori chiude, ←/→ e swipe scorrono.
// replace() tra le foto: un solo "indietro" riporta alla lista.
export function PhotoModal({ href, prev, next, label, counter, children }: Props) {
  const router = useRouter();
  // Con il rewrite dei sottodomini lo slot può restare montato dopo "indietro": si nasconde se l'URL non è più il suo
  const open = usePathname() === href;
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  const close = useCallback(() => router.back(), [router]);
  const go = useCallback((href: string) => router.replace(href, { scroll: false }), [router]);

  // Blocca lo scroll della pagina sotto e porta il focus nel dialog
  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    router.prefetch(prev);
    router.prefetch(next);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") go(prev);
      else if (e.key === "ArrowRight") go(next);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, router, prev, next, close, go]);

  const arrow = "absolute top-1/2 z-10 hidden -translate-y-1/2 p-4 text-3xl text-white/50 transition-colors hover:text-white sm:block";

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fade-in fixed inset-0 z-50 flex flex-col bg-black"
      // Click sullo sfondo (non su foto o testi) chiude
      onClick={(e) => (e.target as HTMLElement).dataset.backdrop !== undefined && close()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 60) go(dx > 0 ? prev : next);
      }}
      data-backdrop
    >
      <div className="flex items-center justify-between px-5 py-4 text-xs uppercase tracking-[0.25em] text-white/60 sm:px-8" data-backdrop>
        <span>{counter}</span>
        <button ref={closeRef} onClick={close} aria-label="Chiudi" className="-m-2 p-2 text-2xl leading-none text-white/70 hover:text-white">
          ×
        </button>
      </div>

      <button onClick={() => go(prev)} aria-label="Foto precedente" className={`${arrow} left-2`}>
        ←
      </button>
      <button onClick={() => go(next)} aria-label="Foto successiva" className={`${arrow} right-2`}>
        →
      </button>

      {children}
    </div>
  );
}
