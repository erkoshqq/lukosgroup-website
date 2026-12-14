"use client";

import { useEffect } from "react";

// Пока окно открыто, страница под ним не прокручивается (и Lenis тоже остановлен).
// Опционально закрывает окно по Escape.
export default function useScrollLock(open: boolean, onClose?: () => void) {
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    window.__lenis?.stop();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      html.style.overflow = prevOverflow;
      window.__lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);
}
