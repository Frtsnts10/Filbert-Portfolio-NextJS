import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import ProjectCover from "@/components/projects/ProjectCover";
import SpotlightCard from "./SpotlightCard";

// Asymmetric rhythm for the six featured cards: 7+5, 5+7, 6+6. Two-up on tablets.
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-6", "lg:col-span-6"];

function ProjectCard({ project, span, large }: { project: Project; span: string; large: boolean }) {
  return (
    <SpotlightCard as="article" className={`group relative flex flex-col overflow-hidden md:col-span-3 ${span}`}>
      <ProjectCover src={project.thumbnail} title={project.title} seed={project.slug} className={large ? "h-48" : "h-36"} />

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{project.category}</p>
        <h3 className="text-lg font-semibold leading-snug">
          {/* The stretched link makes the whole card clickable. */}
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {project.title}
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted">{project.tagline}</p>

        <ul className="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label="Tech stack">
          {project.techStack.slice(0, large ? 5 : 3).map((t) => (
            <li key={t} className="rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-muted">
              {t}
            </li>
          ))}
        </ul>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium" aria-hidden="true">
          View case study <ArrowUpRight size={14} />
        </span>
      </div>
    </SpotlightCard>
  );
}

export default function ProjectsSection() {
  return (
    <>
      <div id="projects" className="flex flex-wrap items-end justify-between gap-4 pt-6 md:col-span-6 lg:col-span-12">
        <div>
          <h2 className="text-2xl font-semibold sm:text-3xl">Featured projects</h2>
          <p className="mt-1 text-sm text-muted">Six hand-picked projects, each with a technical case study.</p>
        </div>
      </div>

      {projects.map((p, i) => (
        <ProjectCard key={p.slug} project={p} span={SPANS[i % SPANS.length]} large={i < 2} />
      ))}
    </>
  );
}
