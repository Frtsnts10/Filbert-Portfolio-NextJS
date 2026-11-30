"use client";

import { useCallback, useState } from "react";
import { Maximize2 } from "lucide-react";
import ImageLightbox, { type LightboxImage } from "@/components/ui/ImageLightbox";
import { gradientFor, initials } from "@/lib/format";
import type { Project } from "@/data/projects";

// Hero cover + thumbnail grid. Every image opens the lightbox; missing files fall back gracefully.
export default function ProjectGallery({ project }: { project: Project }) {
  const [coverFailed, setCoverFailed] = useState(false);
  const [failed, setFailed] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  const shots = project.screenshots.filter((s) => !failed.has(s.src));
  const images: LightboxImage[] = [
    ...(coverFailed ? [] : [{ src: project.thumbnail, alt: `${project.title} cover`, caption: "Cover" }]),
    ...shots,
  ];
  const offset = coverFailed ? 0 : 1;

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface-2 lg:aspect-[16/9]" style={coverFailed ? { background: gradientFor(project.slug) } : undefined}>
        {coverFailed ? (
          <span aria-hidden="true" className="absolute bottom-5 left-6 font-mono text-7xl font-semibold text-white/80">
            {initials(project.slug)}
          </span>
        ) : (
          <button type="button" onClick={() => setOpen(0)} aria-label="Enlarge cover screenshot" className="group absolute inset-0 block h-full w-full cursor-zoom-in">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.thumbnail} alt={`${project.title} cover`} onError={() => setCoverFailed(true)} className="h-full w-full object-cover object-top" />
            <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-lg bg-black/60 px-2.5 py-1 font-mono text-[11px] text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <Maximize2 size={12} aria-hidden="true" /> Enlarge
            </span>
          </button>
        )}
      </div>

      {shots.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4" aria-label="Project screenshots">
          {shots.map((s, i) => (
            <li key={s.src}>
              <button
                type="button"
                onClick={() => setOpen(offset + i)}
                aria-label={`Enlarge screenshot ${i + 1}: ${s.alt}`}
                className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-xl border border-line bg-surface-2 transition-colors hover:border-line-hover"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={s.alt} loading="lazy" onError={() => setFailed((f) => new Set(f).add(s.src))} className="h-full w-full object-cover object-top transition-transform group-hover:scale-[1.03]" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {open !== null && images.length > 0 && (
        <ImageLightbox images={images} index={Math.min(open, images.length - 1)} onIndexChange={setOpen} onClose={close} />
      )}
    </div>
  );
}
