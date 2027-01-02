"use client";

import { useState } from "react";
import { Lightbox } from "velune-ui";
import { gradientFor, initials } from "@/lib/format";
import type { Project } from "@/data/projects";

// Cover plus a Velune Lightbox grid of screenshots; missing files are dropped instead of showing broken images.
export default function ProjectGallery({ project }: { project: Project }) {
  const [coverFailed, setCoverFailed] = useState(false);
  const [failed, setFailed] = useState<Set<string>>(new Set());

  const shots = project.screenshots.filter((s) => !failed.has(s.src));
  const images = [...(coverFailed ? [] : [{ src: project.thumbnail, alt: `${project.title} cover` }]), ...shots.map(({ src, alt }) => ({ src, alt }))];

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface-2 lg:aspect-[16/9]" style={coverFailed ? { background: gradientFor(project.slug) } : undefined}>
        {coverFailed ? (
          <span aria-hidden="true" className="absolute bottom-5 left-6 font-mono text-7xl font-semibold text-white/80">
            {initials(project.slug)}
          </span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.thumbnail} alt={`${project.title} cover`} onError={() => setCoverFailed(true)} className="h-full w-full object-cover object-top" />
        )}
      </div>

      {/* Probe screenshots once so a missing file never reaches the lightbox grid. */}
      {project.screenshots.map((s) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={s.src} src={s.src} alt="" hidden onError={() => setFailed((f) => new Set(f).add(s.src))} />
      ))}

      {shots.length > 0 && <Lightbox images={images} />}
    </div>
  );
}
