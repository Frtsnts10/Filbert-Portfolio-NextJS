"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, ExternalLink, Star } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa";
import type { Project } from "@/lib/projects";
import Chapter from "@/components/ui/Chapter";
import Label from "@/components/ui/Label";
import Tilt from "@/components/ui/Tilt";
import Words from "@/components/ui/Words";

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#264de4",
  Go: "#00add8",
  Rust: "#ce422b",
  Java: "#007396",
  Dart: "#00b4ab",
  EJS: "#a91e50",
};

const LIMIT_OPTIONS: (number | "all")[] = [6, 9, 12, 20, "all"];
const SMALLEST_LIMIT = 6;
const DEFAULT_LIMIT = 12;

const title = (name: string) => name.replace(/[-_]/g, " ");

// GitHub's "Website" field; accept bare domains, but only ever link to http(s) URLs.
function liveUrl(project: Project): string | null {
  const homepage = project.homepage?.trim();
  if (!homepage) return null;
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(homepage) ? homepage : `https://${homepage}`);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

function Links({ project, big = false }: { project: Project; big?: boolean }) {
  const live = liveUrl(project);
  const cls = `inline-flex items-center gap-1.5 rounded-lg font-semibold transition-colors ${big ? "px-4 py-2.5 text-sm" : "px-3 py-1.5 text-xs"}`;
  return (
    <span className="flex items-center gap-2">
      {live && (
        <a
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          className={cls}
          style={{ fontFamily: "var(--font-mono)", color: "#05060f", background: "linear-gradient(120deg,#8b5cf6,#22d3ee)" }}
          aria-label={`Open ${project.name} live demo`}
        >
          <ExternalLink size={big ? 14 : 12} /> live
        </a>
      )}
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
        style={{ fontFamily: "var(--font-mono)", color: "var(--text-primary)", border: "1px solid var(--border-dim)", background: "rgba(255,255,255,0.04)" }}
        aria-label={`View ${project.name} on GitHub`}
      >
        <Github size={big ? 14 : 12} /> github
      </a>
    </span>
  );
}

export default function Projects({ initialProjects = [] }: { initialProjects?: Project[] }) {
  const [limit, setLimit] = useState<number | "all">(DEFAULT_LIMIT);
  const [hover, setHover] = useState<Project | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const shown = limit === "all" ? initialProjects : initialProjects.slice(0, limit);
  const [featured, ...rest] = shown;

  const onMove = (e: React.PointerEvent) => {
    const el = previewRef.current;
    if (el) el.style.transform = `translate3d(${e.clientX + 24}px, ${e.clientY - 60}px, 0)`;
  };

  return (
    <Chapter id="projects" scene={3} className="px-6 py-28 sm:px-10 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <Label index={4}>Selected works</Label>
            <Words as="h2" text="Things I've shipped." accentFrom={2} className="mt-4 text-4xl sm:text-6xl font-bold" />
          </div>

          {initialProjects.length > SMALLEST_LIMIT && (
            <div className="glass !rounded-xl p-1 flex items-center" role="group" aria-label="Number of projects to show">
              {LIMIT_OPTIONS.map((option) => {
                const active = option === limit;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setLimit(option)}
                    aria-pressed={active}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: active ? "#05060f" : "var(--text-muted)",
                      background: active ? "linear-gradient(120deg,#8b5cf6,#22d3ee)" : "transparent",
                    }}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {!featured && (
          <p className="glass p-8 text-sm" style={{ color: "var(--text-muted)" }}>
            Projects could not be loaded right now. You can browse everything on{" "}
            <a className="underline" href="https://github.com/Frtsnts10?tab=repositories" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            .
          </p>
        )}

        {/* Featured */}
        {featured && (
          <Tilt max={4}>
            <article className="glass p-7 sm:p-12 grid lg:grid-cols-[1fr_auto] gap-8 items-end relative overflow-hidden">
              <div
                className="absolute -right-24 -top-24 w-80 h-80 rounded-full pointer-events-none"
                style={{ background: "radial-gradient(circle, rgba(139,92,246,.35), transparent 70%)" }}
                aria-hidden="true"
              />
              <div className="relative">
                <span className="text-xs uppercase tracking-[0.14em]" style={{ fontFamily: "var(--font-mono)", color: "var(--accent-cyan)" }}>
                  Latest · {featured.language ?? "Project"}
                </span>
                <h3 className="mt-3 text-3xl sm:text-6xl font-bold capitalize" style={{ letterSpacing: "-0.03em" }}>
                  {title(featured.name)}
                </h3>
                <p className="mt-4 max-w-xl leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {featured.description || "No description available."}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {featured.topics.slice(0, 5).map((t) => (
                    <span key={t} className="text-xs px-2.5 py-1 rounded-md" style={{ fontFamily: "var(--font-mono)", color: "var(--accent-cyan)", background: "rgba(34,211,238,0.08)", border: "1px solid rgba(34,211,238,0.2)" }}>
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="relative">
                <Links project={featured} big />
              </div>
            </article>
          </Tilt>
        )}

        {/* List */}
        {rest.length > 0 && (
          <ul className="mt-10 divide-y" style={{ borderTop: "1px solid var(--border-dim)", borderColor: "var(--border-dim)" }} onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
            {rest.map((p, i) => (
              <li
                key={p.id}
                onPointerEnter={() => setHover(p)}
                className="group grid grid-cols-[2.25rem_1fr_auto] sm:grid-cols-[3rem_1.2fr_1fr_auto] items-center gap-x-4 gap-y-2 py-5 transition-colors hover:bg-white/[0.02]"
                style={{ borderColor: "var(--border-dim)" }}
              >
                <span className="text-xs" style={{ fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {String(i + 2).padStart(2, "0")}
                </span>
                <h4 className="text-lg sm:text-2xl font-semibold capitalize transition-transform group-hover:translate-x-1" style={{ letterSpacing: "-0.01em" }}>
                  {title(p.name)}
                </h4>
                <span className="hidden sm:flex items-center gap-2 text-sm" style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                  <span className="w-2 h-2 rounded-full" style={{ background: LANG_COLORS[p.language ?? ""] ?? "#6b7a8d" }} />
                  {p.language ?? "—"}
                  {p.stars > 0 && (
                    <span className="flex items-center gap-1 ml-2" style={{ color: "#fbbf24" }}>
                      <Star size={11} fill="currentColor" /> {p.stars}
                    </span>
                  )}
                </span>
                <Links project={p} />
              </li>
            ))}
          </ul>
        )}

        <a
          href="https://github.com/Frtsnts10?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2 text-sm transition-colors hover:text-white"
          style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}
          id="view-all-repos-btn"
        >
          All repositories on GitHub <ArrowUpRight size={15} />
        </a>
      </div>

      {/* Cursor-following preview (desktop, mouse only) */}
      <div
        ref={previewRef}
        className="glass hidden lg:block fixed left-0 top-0 z-40 w-72 p-5 pointer-events-none transition-opacity duration-200 !rounded-2xl"
        style={{ opacity: hover ? 1 : 0 }}
        aria-hidden="true"
      >
        {hover && (
          <>
            <div className="text-sm font-semibold capitalize">{title(hover.name)}</div>
            <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {hover.description || "No description available."}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {hover.topics.slice(0, 4).map((t) => (
                <span key={t} className="text-[10px] px-2 py-0.5 rounded" style={{ fontFamily: "var(--font-mono)", color: "var(--accent-cyan)", background: "rgba(34,211,238,0.08)" }}>
                  #{t}
                </span>
              ))}
            </div>
          </>
        )}
      </div>
    </Chapter>
  );
}
