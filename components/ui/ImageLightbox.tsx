"use client";

import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useModalBehavior } from "@/lib/useModal";

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

// Modal lightbox for enlarging screenshots. Esc closes, Left/Right arrows move between images.
export default function ImageLightbox({
  images,
  index,
  onIndexChange,
  onClose,
}: {
  images: LightboxImage[];
  index: number;
  onIndexChange: (next: number) => void;
  onClose: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const count = images.length;
  // onClose must be referentially stable (the caller wraps it in useCallback).
  useModalBehavior(panel, closeBtn, onClose);

  const prev = useCallback(() => onIndexChange((index - 1 + count) % count), [index, count, onIndexChange]);
  const next = useCallback(() => onIndexChange((index + 1) % count), [index, count, onIndexChange]);

  useEffect(() => {
    if (count < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [count, prev, next]);

  const image = images[index];
  if (!image) return null;

  const navBtn = "absolute top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-line-hover bg-surface/90 text-fg transition-colors hover:bg-surface-2";

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div ref={panel} role="dialog" aria-modal="true" aria-label="Screenshot viewer" className="relative flex max-h-full w-full max-w-6xl flex-col items-center gap-3">
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Close viewer"
          className="absolute -top-1 right-0 z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-line-hover bg-surface/90 text-fg hover:bg-surface-2 sm:-top-2 sm:-right-2"
        >
          <X size={18} aria-hidden="true" />
        </button>

        {/* Plain <img>: sources are local files with their own fallbacks. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image.src} alt={image.alt} className="max-h-[78vh] w-auto max-w-full rounded-xl border border-line-hover object-contain shadow-2xl" />

        <p className="text-center font-mono text-xs text-white/80" aria-live="polite">
          {image.caption ? `${image.caption} · ` : ""}
          {index + 1} / {count}
        </p>

        {count > 1 && (
          <>
            <button type="button" onClick={prev} aria-label="Previous screenshot" className={`${navBtn} left-0 sm:-left-4`}>
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <button type="button" onClick={next} aria-label="Next screenshot" className={`${navBtn} right-0 sm:-right-4`}>
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
