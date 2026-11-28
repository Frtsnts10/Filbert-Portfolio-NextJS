"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink, Star } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { Project } from "@/lib/projects";
import { FEATURED_PROJECT_COUNT } from "@/data/portfolio";
import { gradientFor, initials, liveUrl, monthYear, projectTitle } from "@/lib/format";
import SpotlightCard from "./SpotlightCard";
import { usePortfolio } from "./PortfolioProvider";

// Asymmetric rhythm for the six featured cards: 7+5, 5+7, 6+6. Two-up on tablets.
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-6", "lg:col-span-6"];

export function ProjectCard({ project, span, large = false, meta = false }: { project: Project; span: string; large?: boolean; meta?: boolean }) {
  const { openProject } = usePortfolio();
  const live = liveUrl(project);
  const tags = [project.language, ...project.topics].filter((t): t is string => !!t).slice(0, large ? 5 : 3);
  const name = projectTitle(project.name);

  return (
    <SpotlightCard as="article" className={`group flex flex-col overflow-hidden md:col-span-3 ${span}`}>
      <div className={`relative overflow-hidden ${large ? "h-48" : "h-36"}`} style={{ background: gradientFor(project.name) }} aria-hidden="true">
        <span className="absolute bottom-3 left-5 font-mono text-5xl font-semibold text-white/80">{initials(project.name)}</span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold leading-snug">{name}</h3>
          {project.stars > 0 && (
            <span className="flex items-center gap-1 font-mono text-xs text-muted">
              <Star size={12} aria-hidden="true" /> {project.stars}
            </span>
          )}
        </div>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted">{project.description || "No description available."}</p>
        {meta && (
          <p className="font-mono text-[11px] text-muted">
            {[project.language, monthYear(project.updated) && `Updated ${monthYear(project.updated)}`].filter(Boolean).join(" · ")}
          </p>
        )}

        <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
          {tags.map((t) => (
            <li key={t} className="rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-muted">
              {t}
            </li>
          ))}
        </ul>

        <div className="relative z-10 mt-auto flex items-center gap-2 pt-2">
          <button
            type="button"
            onClick={() => openProject(project.name)}
            className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-line bg-surface-2 px-4 text-sm font-medium transition-colors hover:border-line-hover"
            aria-label={`Open details: ${name}`}
          >
            Details <ArrowUpRight size={14} aria-hidden="true" />
          </button>
          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer" aria-label={`${name} live demo`} className="flex h-11 w-11 items-center justify-center rounded-xl border border-line text-muted transition-colors hover:border-line-hover hover:text-fg">
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          )}
          <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${name} on GitHub`} className="flex h-11 w-11 items-center justify-center rounded-xl border border-line text-muted transition-colors hover:border-line-hover hover:text-fg">
            <FaGithub size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </SpotlightCard>
  );
}

export default function ProjectsSection() {
  const { projects } = usePortfolio();
  const featured = projects.slice(0, FEATURED_PROJECT_COUNT); // projects arrive newest first
  const rest = projects.length - featured.length;

  return (
    <>
      <div id="projects" className="flex flex-wrap items-end justify-between gap-4 pt-6 md:col-span-6 lg:col-span-12">
        <div>
          <h2 className="text-2xl font-semibold sm:text-3xl">Featured projects</h2>
          <p className="mt-1 text-sm text-muted">My {featured.length || FEATURED_PROJECT_COUNT} newest projects, straight from GitHub.</p>
        </div>
        {projects.length > 0 && (
          <Link
            href="/projects"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line bg-surface px-4 text-sm text-muted transition-colors hover:border-line-hover hover:text-fg"
          >
            {rest > 0 ? `View all projects (${projects.length})` : "View projects page"} <ArrowRight size={14} aria-hidden="true" />
          </Link>
        )}
      </div>

      {featured.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line p-8 text-center text-sm text-muted md:col-span-6 lg:col-span-12">
          Projects could not be loaded right now. Browse everything on{" "}
          <a className="underline" href="https://github.com/Frtsnts10?tab=repositories" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          .
        </p>
      ) : (
        featured.map((p, i) => <ProjectCard key={p.id} project={p} span={SPANS[i % SPANS.length]} large={i < 2} />)
      )}
    </>
  );
}
