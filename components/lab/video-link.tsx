"use client";

import { useEffect, useRef, useState } from "react";

type Props = { id: string; href: string; title: string; vertical: boolean; className?: string; children: React.ReactNode };

// Link al video che si apre in un <dialog> con il player embed.
// Senza JS, o con Ctrl/Cmd/click centrale, resta un normale link a YouTube.
export function VideoLink({ id, href, title, vertical, className, children }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    // Blocca lo scroll della pagina sotto finché il player è aperto
    const overflow = document.body.style.overflow;
    if (open) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [open]);

  return (
    <>
      <a
        href={href}
        className={className}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
          e.preventDefault();
          setOpen(true);
        }}
      >
        {children}
      </a>
      <dialog
        ref={ref}
        aria-label={title}
        // Esc nativo o click sullo sfondo chiudono; l'iframe si smonta e il video si ferma
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
        className="fade-in m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/90"
      >
        {open && (
          <div className={vertical ? "w-[min(90vw,calc(85vh*9/16))]" : "w-[min(92vw,calc(80vh*16/9))]"}>
            <div className="mb-3 flex items-start justify-between gap-4 text-white">
              <p className="line-clamp-2 font-medium leading-snug">{title}</p>
              <button
                onClick={() => ref.current?.close()}
                aria-label="Chiudi"
                className="-m-2 p-2 text-2xl leading-none text-white/70 hover:text-white"
              >
                ×
              </button>
            </div>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
              title={title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className={`w-full border-0 bg-black ${vertical ? "aspect-[9/16]" : "aspect-video"}`}
            />
          </div>
        )}
      </dialog>
    </>
  );
}
