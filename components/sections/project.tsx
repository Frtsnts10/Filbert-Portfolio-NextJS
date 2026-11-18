"use client";

import { useState } from "react";

import { motion } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa";
import type { Project } from "@/lib/projects";

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#264de4",
  Go: "#00add8",
  Rust: "#ce422b",
  Java: "#007396",
};

const LIMIT_OPTIONS: (number | "all")[] = [6, 9, 12, 20, "all"];
const SMALLEST_LIMIT = 6;
const DEFAULT_LIMIT = 12;

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const langColor = LANG_COLORS[project.language ?? ""] || "#6b7a8d";
  // GitHub's "Website" field; accept bare domains and ignore non-http values.
  const homepage = project.homepage?.trim();
  const liveUrl = homepage
    ? /^https?:\/\//i.test(homepage) ? homepage : `https://${homepage}`
    : null;
  const repoPath = `~/projects/${(project.name ?? "").toLowerCase().replace(/ /g, "-")}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group flex flex-col"
    >
      <div
        className="flex flex-col h-full rounded-xl overflow-hidden transition-all duration-300"
        style={{
          background: isHovered ? "rgba(15,15,30,0.98)" : "rgba(12,12,24,0.85)",
          border: `1px solid ${isHovered ? "rgba(139,92,246,0.25)" : "rgba(255,255,255,0.06)"}`,
          boxShadow: isHovered
            ? "0 20px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(139,92,246,0.1)"
            : "0 4px 16px rgba(0,0,0,0.3)",
          transform: isHovered ? "translateY(-4px)" : "none",
        }}
      >
        {/* Terminal chrome header */}
        <div
          className="flex items-center gap-2 px-5 py-3 flex-shrink-0"
          style={{
            background: "rgba(0,0,0,0.3)",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          {/* Traffic lights */}
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="traffic-dot red" style={{ width: 10, height: 10 }} />
            <span className="traffic-dot yellow" style={{ width: 10, height: 10 }} />
            <span className="traffic-dot green" style={{ width: 10, height: 10 }} />
          </div>
          <span
            className="text-xs flex-1 truncate ml-1"
            style={{
              fontFamily: "var(--font-mono)",
              color: "rgba(255,255,255,0.25)",
            }}
          >
            {repoPath}
          </span>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-8 flex flex-col flex-1">
          {/* Header */}
          <div className="mb-3">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3
                className="font-semibold text-base leading-tight"
                style={{
                  color: isHovered ? "var(--accent-violet)" : "var(--text-primary)",
                  transition: "color 0.2s",
                }}
              >
                {(project.name ?? "").replace(/-/g, " ")}
              </h3>
              {(project.stars ?? 0) > 0 && (
                <span
                  className="flex items-center gap-1 text-xs flex-shrink-0"
                  style={{ color: "#fbbf24", fontFamily: "var(--font-mono)" }}
                >
                  <Star size={11} fill="currentColor" />
                  {project.stars}
                </span>
              )}
            </div>
            <p
              className="text-xs leading-relaxed line-clamp-2"
              style={{ color: "rgba(232,244,248,0.5)" }}
            >
              {project.description || "No description available"}
            </p>
          </div>

          {/* Topics */}
          {(project.topics ?? []).length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {(project.topics ?? []).slice(0, 3).map((topic) => (
                <span
                  key={topic}
                  className="text-xs px-2 py-0.5 rounded"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--accent-cyan)",
                    background: "rgba(34,211,238,0.08)",
                    border: "1px solid rgba(34,211,238,0.15)",
                  }}
                >
                  #{topic}
                </span>
              ))}
            </div>
          )}

          {/* Spacer */}
          <div className="flex-1" />

          {/* Footer */}
          <div
            className="flex items-center justify-between pt-3 mt-3"
            style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
          >
            {/* Language */}
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: langColor, boxShadow: `0 0 6px ${langColor}80` }}
              />
              <span
                className="text-xs"
                style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}
              >
                {project.language || "—"}
              </span>
            </div>

            {/* CTA */}
            <div className="flex items-center gap-2">
              {liveUrl && (
                <motion.a
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--accent-cyan)",
                    background: "rgba(34,211,238,0.08)",
                    border: "1px solid rgba(34,211,238,0.2)",
                  }}
                  aria-label={`Open ${project.name ?? "project"} live demo`}
                >
                  <ExternalLink size={12} />
                  live
                </motion.a>
              )}
              <motion.a
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--accent-violet)",
                  background: "rgba(139,92,246,0.08)",
                  border: "1px solid rgba(139,92,246,0.2)",
                }}
                aria-label={`View ${project.name ?? "project"} on GitHub`}
              >
                <Github size={12} />
                github
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects({ initialProjects = [] }: { initialProjects?: Project[] }) {
  const [limit, setLimit] = useState<number | "all">(DEFAULT_LIMIT);
  const projects = limit === "all" ? initialProjects : initialProjects.slice(0, limit);
  const loading = false;
  const error = false;

  return (
    <section
      id="projects"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 sm:px-8 sm:py-32 overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 30% 50%, rgba(139,92,246,0.04) 0%, transparent 70%)",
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
          projects
        </span>
        <h2
          className="text-4xl sm:text-5xl md:text-6xl font-bold mt-3"
          style={{
            fontFamily: "var(--font-display)",
            letterSpacing: "-0.03em",
          }}
        >
          <span style={{ color: "var(--text-primary)" }}>My </span>
          <span
            style={{
              background: "linear-gradient(135deg, #8b5cf6, #22d3ee)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Projects.
          </span>
        </h2>
        <p
          className="mt-3 text-sm max-w-sm mx-auto"
          style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}
        >
          gh repo list Frtsnts10 --limit {limit === "all" ? initialProjects.length : limit}
        </p>
      </motion.div>

      {/* Loading State */}
      {loading && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl w-full">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="rounded-xl h-48 animate-pulse"
              style={{
                background: "rgba(15,15,30,0.6)",
                border: "1px solid rgba(255,255,255,0.04)",
              }}
            >
              <div
                className="h-8 rounded-t-xl"
                style={{ background: "rgba(0,0,0,0.3)" }}
              />
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {error && (
        <div
          className="px-6 py-4 rounded-xl text-sm"
          style={{
            fontFamily: "var(--font-mono)",
            color: "#ff5f57",
            background: "rgba(255,95,87,0.08)",
            border: "1px solid rgba(255,95,87,0.2)",
          }}
        >
          Error: failed to fetch repositories from GitHub
        </div>
      )}

      {/* Limit picker */}
      {!loading && !error && initialProjects.length > SMALLEST_LIMIT && (
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-8"
          role="group"
          aria-label="Number of projects to show"
        >
          <span
            className="text-xs mr-1"
            style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}
          >
            --limit
          </span>
          {LIMIT_OPTIONS.map((option) => {
            const active = option === limit;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setLimit(option)}
                aria-pressed={active}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: active ? "var(--accent-violet)" : "var(--text-muted)",
                  background: active ? "rgba(139,92,246,0.08)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${active ? "rgba(139,92,246,0.3)" : "rgba(255,255,255,0.08)"}`,
                }}
              >
                {option}
              </button>
            );
          })}
        </div>
      )}

      {/* Projects grid */}
      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl w-full">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      )}

      {/* View all */}
      {!loading && !error && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-left w-full max-w-6xl"
        >
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            href="https://github.com/Frtsnts10?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all"
            style={{
              fontFamily: "var(--font-mono)",
              color: "var(--text-muted)",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
            id="view-all-repos-btn"
          >
            <Github size={18} />
            gh repo list --all
          </motion.a>
        </motion.div>
      )}
    </section>
  );
}
