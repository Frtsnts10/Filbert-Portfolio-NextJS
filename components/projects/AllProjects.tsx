"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import { ProjectCard } from "@/components/bento/ProjectsSection";
import { usePortfolio } from "@/components/bento/PortfolioProvider";
import { projectTitle } from "@/lib/format";

export default function AllProjects() {
  const { projects } = usePortfolio();
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState<string>("All");

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) if (p.language) counts.set(p.language, (counts.get(p.language) ?? 0) + 1);
    return ["All", ...[...counts.entries()].sort((a, b) => b[1] - a[1]).map(([l]) => l)];
  }, [projects]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (language !== "All" && p.language !== language) return false;
      if (!q) return true;
      return `${projectTitle(p.name)} ${p.description ?? ""} ${p.language ?? ""} ${p.topics.join(" ")}`.toLowerCase().includes(q);
    });
  }, [projects, query, language]);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
      <div className="md:col-span-6 lg:col-span-12">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg">
          <ArrowLeft size={14} aria-hidden="true" /> Back to home
        </Link>
        <h1 className="mt-4 text-3xl font-semibold sm:text-5xl">All projects</h1>
        <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">
          Everything I have published on GitHub, newest first. Open a project for its details, a preview, the source code and the live demo.
        </p>
      </div>

      <div className="flex flex-col gap-3 md:col-span-6 lg:col-span-12 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative block w-full lg:max-w-sm">
          <span className="sr-only">Search projects</span>
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, topic or language"
            className="h-11 w-full rounded-xl border border-line bg-surface pl-10 pr-4 text-sm outline-none transition-colors placeholder:text-muted focus:border-line-hover"
          />
        </label>
        <div role="group" aria-label="Filter by language" className="flex flex-wrap gap-2">
          {languages.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLanguage(l)}
              aria-pressed={language === l}
              className={`h-10 rounded-full border px-4 text-sm transition-colors ${
                language === l ? "border-accent bg-accent-solid text-accent-fg" : "border-line bg-surface text-muted hover:border-line-hover hover:text-fg"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <p className="font-mono text-xs text-muted md:col-span-6 lg:col-span-12" role="status" aria-live="polite">
        {shown.length} of {projects.length} projects
      </p>

      {shown.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line p-8 text-center text-sm text-muted md:col-span-6 lg:col-span-12">
          {projects.length === 0 ? "Projects could not be loaded right now." : "No projects match your search."}
        </p>
      ) : (
        shown.map((p) => <ProjectCard key={p.id} project={p} span="lg:col-span-4" meta />)
      )}
    </div>
  );
}
