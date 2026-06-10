"use client";

import { useState, useEffect, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, GitBranch, Eye, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

interface GithubRepo {
  name: string;
  description: string | null;
  html_url: string;
  open_issues_count: number;
  language?: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
}

interface ProgressProject {
  repo: GithubRepo;
  prCount: number;
  issueCount: number;
}

const GITHUB_USERNAME = "Frtsnts10";

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#264de4",
};

const fallbackProjects: ProgressProject[] = [
  {
    repo: {
      name: "Portfolio-NextJS",
      description: "Refining features and animations",
      html_url: "#",
      open_issues_count: 2,
      language: "TypeScript",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: new Date().toISOString(),
    },
    prCount: 1,
    issueCount: 1,
  },
  {
    repo: {
      name: "UI-Animation-Library",
      description: "Building reusable components",
      html_url: "#",
      open_issues_count: 1,
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      pushed_at: new Date().toISOString(),
    },
    prCount: 0,
    issueCount: 1,
  },
];

function ProjectsProgressContent() {
  const [projects, setProjects] = useState<ProgressProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHasMounted(true);
    let cancelled = false;

    const fetch_ = async () => {
      try {
        setLoading(true);
        const reposRes = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=50&sort=pushed&direction=desc`,
          {
            headers: {
              Accept: "application/vnd.github.v3+json",
              "User-Agent": "portfolio-app",
            },
            cache: "no-store",
          }
        );
        if (!reposRes.ok) throw new Error(`${reposRes.status}`);
        const repos: GithubRepo[] = await reposRes.json();

        const ninetyAgo = new Date();
        ninetyAgo.setDate(ninetyAgo.getDate() - 90);
        const recent = repos.filter(
          (r) => r.pushed_at && new Date(r.pushed_at) > ninetyAgo && r.open_issues_count > 0
        );

        const result: ProgressProject[] = [];
        for (const repo of recent.slice(0, 6)) {
          if (cancelled) break;
          try {
            const [prsRes, issuesRes] = await Promise.all([
              fetch(
                `https://api.github.com/repos/${GITHUB_USERNAME}/${encodeURIComponent(repo.name)}/pulls?state=open`,
                { headers: { Accept: "application/vnd.github.v3+json", "User-Agent": "portfolio-app" } }
              ),
              fetch(
                `https://api.github.com/repos/${GITHUB_USERNAME}/${encodeURIComponent(repo.name)}/issues?state=open`,
                { headers: { Accept: "application/vnd.github.v3+json", "User-Agent": "portfolio-app" } }
              ),
            ]);
            const prs = await prsRes.json();
            const issues = await issuesRes.json();
            const prCount = Array.isArray(prs) ? prs.length : 0;
            const issueCount = Array.isArray(issues)
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              ? issues.filter((i: any) => !i.pull_request).length
              : 0;
            if (prCount > 0 || issueCount > 0) result.push({ repo, prCount, issueCount });
          } catch { /* skip */ }
        }

        if (!cancelled) setProjects(result.slice(0, 4));
      } catch {
        if (!cancelled) setError("Unable to reach GitHub API");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetch_();
    return () => { cancelled = true; };
  }, []);

  const display = projects.length > 0 ? projects : fallbackProjects;

  return (
    <div className="w-full max-w-5xl">
      {/* git status header */}
      <div
        className="mb-6 rounded-xl px-5 py-3"
        style={{
          fontFamily: "var(--font-mono)",
          background: "rgba(12,12,24,0.85)",
          border: "1px solid rgba(0,255,136,0.1)",
        }}
      >
        <div className="text-xs" style={{ color: "var(--accent-green)" }}>
          $ git status --porcelain
        </div>
        <div className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
          On branch{" "}
          <span style={{ color: "var(--accent-cyan)" }}>main</span>
          {" "}— {display.length} repo(s) with open items
        </div>
      </div>

      {loading && (
        <div className="grid lg:grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="rounded-xl h-48 animate-pulse"
              style={{
                background: "rgba(15,15,30,0.6)",
                border: "1px solid rgba(255,255,255,0.04)",
                animationDelay: `${i * 0.15}s`,
              }}
            />
          ))}
        </div>
      )}

      {error && (
        <div
          className="flex items-center gap-3 px-5 py-4 rounded-xl text-sm mb-6"
          style={{
            fontFamily: "var(--font-mono)",
            color: "#ff5f57",
            background: "rgba(255,95,87,0.08)",
            border: "1px solid rgba(255,95,87,0.2)",
          }}
        >
          <AlertCircle size={16} />
          {error} — showing local fallback data
        </div>
      )}

      {!loading && hasMounted && (
        <div className="grid lg:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {display.map((proj, i) => {
              const langColor = LANG_COLORS[proj.repo.language || ""] || "#6b7a8d";
              const pushedDate = proj.repo.pushed_at
                ? new Date(proj.repo.pushed_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })
                : null;

              return (
                <motion.div
                  key={proj.repo.name}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ duration: 0.3, delay: i * 0.08 }}
                  className="group rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: "rgba(12,12,24,0.9)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.border =
                      "1px solid rgba(255,107,53,0.3)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "0 12px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,107,53,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.border =
                      "1px solid rgba(255,255,255,0.06)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "0 4px 20px rgba(0,0,0,0.3)";
                  }}
                >
                  {/* Card header */}
                  <div
                    className="px-4 py-3 flex items-center gap-2"
                    style={{
                      borderBottom: "1px solid rgba(255,255,255,0.05)",
                      background: "rgba(0,0,0,0.2)",
                    }}
                  >
                    <FaGithub size={20} style={{ color: "var(--accent-green)" }} />
                    <span
                      className="text-xs flex-1 truncate"
                      style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}
                    >
                      {GITHUB_USERNAME}/{proj.repo.name}
                    </span>
                    {proj.repo.language && (
                      <div className="flex items-center gap-1.5">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ background: langColor }}
                        />
                        <span
                          className="text-xs"
                          style={{ fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}
                        >
                          {proj.repo.language}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5 sm:p-6">
                    <p
                      className="text-xs leading-relaxed mb-4 line-clamp-2"
                      style={{ color: "rgba(232,244,248,0.55)" }}
                    >
                      {proj.repo.description || "No description"}
                    </p>

                    {/* Diff-style badges */}
                    <div className="space-y-2 mb-4">
                      {proj.prCount > 0 && (
                        <div
                          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
                          style={{
                            fontFamily: "var(--font-mono)",
                            color: "var(--accent-cyan)",
                            background: "rgba(0,212,255,0.08)",
                            border: "1px solid rgba(0,212,255,0.15)",
                          }}
                        >
                          <GitBranch size={12} />
                          {proj.prCount} open PR{proj.prCount > 1 ? "s" : ""}
                        </div>
                      )}
                      {proj.issueCount > 0 && (
                        <div
                          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
                          style={{
                            fontFamily: "var(--font-mono)",
                            color: "#fbbf24",
                            background: "rgba(251,191,36,0.08)",
                            border: "1px solid rgba(251,191,36,0.15)",
                          }}
                        >
                          <AlertCircle size={12} />
                          {proj.issueCount} open issue{proj.issueCount > 1 ? "s" : ""}
                        </div>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-xs" style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
                        <span className="flex items-center gap-1">
                          <Eye size={11} /> {proj.repo.stargazers_count}
                        </span>
                        <span className="flex items-center gap-1">
                          <GitBranch size={11} /> {proj.repo.forks_count}
                        </span>
                        {pushedDate && <span>pushed {pushedDate}</span>}
                      </div>

                      <motion.a
                        whileHover={{ scale: 1.06 }}
                        whileTap={{ scale: 0.95 }}
                        href={proj.repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
                        style={{
                          fontFamily: "var(--font-mono)",
                          color: "#ff6b35",
                          background: "rgba(255,107,53,0.1)",
                          border: "1px solid rgba(255,107,53,0.2)",
                        }}
                      >
                        open <ExternalLink size={11} />
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

export default function ProjectsProgress() {
  return (
    <section
      id="progress"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 sm:px-8 sm:py-32 overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 70% 60%, rgba(255,107,53,0.04) 0%, transparent 70%)",
        }}
      />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12 text-center"
      >
        <span
          className="badge-terminal mb-3 inline-block"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          05 / in-progress
        </span>
        <h2
          className="text-4xl sm:text-5xl md:text-6xl font-bold mt-3"
          style={{
            fontFamily: "var(--font-display)",
            letterSpacing: "-0.03em",
          }}
        >
          <span style={{ color: "var(--text-primary)" }}>Projects on </span>
          <span
            style={{
              background: "linear-gradient(135deg, #ff6b35, #ff0080)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Progress.
          </span>
        </h2>
        <p
          className="mt-3 text-sm max-w-sm mx-auto"
          style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}
        >
          Live updates from GitHub repositories
        </p>
      </motion.div>

      <Suspense
        fallback={
          <div
            className="text-sm"
            style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}
          >
            $ loading repositories...
          </div>
        }
      >
        <ProjectsProgressContent />
      </Suspense>
    </section>
  );
}
