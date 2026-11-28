"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Star, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { usePortfolio } from "@/components/bento/PortfolioProvider";
import { projectScreenshots } from "@/data/portfolio";
import { gradientFor, initials, liveUrl, monthYear, projectTitle } from "@/lib/format";
import { GITHUB_USERNAME, type Project } from "@/lib/projects";
import { useModalBehavior } from "@/lib/useModal";

interface Shot {
  src: string;
  label: string;
}

// Screenshot sources, best first: hand-made files from data/portfolio.ts, an automatic screenshot of
// the live demo (WordPress mshots), then GitHub's generated repository card. A source that fails to
// load is skipped, and the last fallback is a plain gradient.
function shotsFor(project: Project): Shot[] {
  const manual = projectScreenshots[project.name];
  if (manual?.length) return manual.map((src, i) => ({ src, label: `Screenshot ${i + 1} of ${manual.length}` }));
  const out: Shot[] = [];
  const live = liveUrl(project);
  if (live) out.push({ src: `https://s.wordpress.com/mshots/v1/${encodeURIComponent(live)}?w=1200&h=750`, label: "Automatic screenshot of the live demo" });
  out.push({ src: `https://opengraph.githubassets.com/1/${GITHUB_USERNAME}/${project.name}`, label: "Repository card from GitHub" });
  return out;
}

function Preview({ project }: { project: Project }) {
  const shots = shotsFor(project);
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState<Set<string>>(new Set());
  const usable = shots.filter((s) => !failed.has(s.src));
  const current = usable[Math.min(active, usable.length - 1)];

  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-surface-2">
      <div className="relative aspect-[16/10] max-h-[42vh] w-full">
        {current ? (
          // Plain <img>: sources are arbitrary external URLs with their own error fallback.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={current.src}
            src={current.src}
            alt={`Preview of ${projectTitle(project.name)}`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-top"
            onError={() => setFailed((f) => new Set(f).add(current.src))}
          />
        ) : (
          <div className="absolute inset-0 flex items-end p-5" style={{ background: gradientFor(project.name) }} role="img" aria-label="Preview not available">
            <span className="font-mono text-6xl font-semibold text-white/80">{initials(project.name)}</span>
          </div>
        )}
      </div>
      <figcaption className="flex items-center justify-between gap-3 border-t border-line px-3 py-2 font-mono text-[11px] text-muted">
        <span>{current ? current.label : "No preview available"}</span>
        {usable.length > 1 && (
          <span className="flex gap-1.5" role="group" aria-label="Choose screenshot">
            {usable.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show screenshot ${i + 1}`}
                aria-pressed={current?.src === s.src}
                className={`h-2.5 w-2.5 rounded-full border border-line-hover ${current?.src === s.src ? "bg-accent-solid" : "bg-surface"}`}
              />
            ))}
          </span>
        )}
      </figcaption>
    </figure>
  );
}

function Panel({ project, onClose }: { project: Project; onClose: () => void }) {
  const { caseStudies } = usePortfolio();
  const reduce = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  useModalBehavior(panel, closeBtn, onClose);

  const study = caseStudies[project.name];
  const live = liveUrl(project);
  const tech = study?.stack ?? [project.language, ...project.topics].filter((t): t is string => !!t);
  const title = projectTitle(project.name);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6">
      <motion.div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} />
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-line-hover bg-surface shadow-2xl sm:rounded-2xl"
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
        transition={reduce ? { duration: 0.15 } : { type: "spring", stiffness: 380, damping: 34 }}
      >
        <header className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Project</p>
            <h2 id="project-modal-title" className="mt-1 truncate text-2xl font-semibold">
              {title}
            </h2>
          </div>
          <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close" className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-line text-muted hover:border-line-hover hover:text-fg">
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          <Preview project={project} />

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted" aria-label="Project facts">
            {project.language && <li>{project.language}</li>}
            {project.stars > 0 && (
              <li className="inline-flex items-center gap-1">
                <Star size={12} aria-hidden="true" /> {project.stars}
              </li>
            )}
            {monthYear(project.created) && <li>Created {monthYear(project.created)}</li>}
            {monthYear(project.updated) && <li>Updated {monthYear(project.updated)}</li>}
          </ul>

          <section>
            <h3 className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted">Details</h3>
            <p className="text-[15px] leading-relaxed text-muted">{study?.overview ?? (project.description || "No description available.")}</p>
          </section>

          {study?.problem && study?.solution && (
            <section>
              <h3 className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted">Problem → Solution</h3>
              <p className="text-[15px] leading-relaxed">
                <span className="text-muted">Problem. </span>
                {study.problem}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed">
                <span className="text-muted">Solution. </span>
                {study.solution}
              </p>
            </section>
          )}

          {tech.length > 0 && (
            <section>
              <h3 className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted">Tech stack</h3>
              <ul className="flex flex-wrap gap-2">
                {tech.map((t) => (
                  <li key={t} className="rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs">
                    {t}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {study?.metrics && study.metrics.length > 0 && (
            <section>
              <h3 className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted">Key metrics</h3>
              <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {study.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl border border-line bg-surface-2 p-3">
                    <dd className="font-mono text-xl font-medium">{m.value}</dd>
                    <dt className="mt-0.5 text-xs text-muted">{m.label}</dt>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>

        <footer className="flex flex-wrap items-center gap-3 border-t border-line px-6 py-4">
          {live ? (
            <a href={live} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-xl bg-accent-solid px-6 font-medium text-accent-fg transition-transform hover:scale-[1.03] active:scale-95">
              <ExternalLink size={16} aria-hidden="true" /> Live demo
            </a>
          ) : (
            <span className="inline-flex h-12 items-center rounded-xl border border-dashed border-line px-5 text-sm text-muted">No live demo yet</span>
          )}
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-xl border border-line bg-surface-2 px-6 font-medium transition-colors hover:border-line-hover">
            <FaGithub size={16} aria-hidden="true" /> GitHub
          </a>
        </footer>
      </motion.div>
    </div>
  );
}

export default function ProjectModal() {
  const { drawer, projects, closeDrawer } = usePortfolio();
  const project = drawer?.kind === "project" ? projects.find((p) => p.name === drawer.name) : undefined;
  return <AnimatePresence>{project && <Panel key={project.name} project={project} onClose={closeDrawer} />}</AnimatePresence>;
}
