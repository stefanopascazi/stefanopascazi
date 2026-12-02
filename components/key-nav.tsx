"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Frecce ←/→ per scorrere le foto, Esc per tornare all'archivio
export function KeyNav({ prev, next, back }: { prev: string; next: string; back: string }) {
  const router = useRouter();

  useEffect(() => {
    router.prefetch(prev);
    router.prefetch(next);
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowLeft") router.push(prev, { scroll: false });
      else if (e.key === "ArrowRight") router.push(next, { scroll: false });
      else if (e.key === "Escape") router.push(back);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router, prev, next, back]);

  return null;
}
