"use client";

import { useState } from "react";
import { gradientFor, initials } from "@/lib/format";

// Cover screenshot with a gradient + monogram fallback while the asset is missing or fails to load.
export default function ProjectCover({
  src,
  title,
  seed,
  className = "",
  monogramClass = "text-5xl",
}: {
  src: string;
  title: string;
  seed: string;
  className?: string;
  monogramClass?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`} style={failed ? { background: gradientFor(seed) } : undefined}>
      {failed ? (
        <span aria-hidden="true" className={`absolute bottom-3 left-5 font-mono font-semibold text-white/80 ${monogramClass}`}>
          {initials(seed)}
        </span>
      ) : (
        // Plain <img>: a missing file must fall back gracefully instead of failing the optimizer.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={`${title} cover`} loading="lazy" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover object-top" />
      )}
    </div>
  );
}
