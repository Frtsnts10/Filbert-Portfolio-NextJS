"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FLAGSHIP_PROJECTS, type FlagshipProject, type ProjectStatus } from "@/lib/projects-data";

const STATUS_STYLES: Record<ProjectStatus, { bg: string; text: string; border: string; dot?: boolean }> = {
  'Shipped': {
    bg: 'rgba(16,185,129,0.10)',
    text: '#34d399',
    border: 'rgba(16,185,129,0.20)',
  },
  'Active / Iterating': {
    bg: 'rgba(245,158,11,0.10)',
    text: '#fbbf24',
    border: 'rgba(245,158,11,0.20)',
    dot: true,
  },
  'Case Study': {
    bg: 'rgba(99,102,241,0.10)',
    text: '#a5b4fc',
    border: 'rgba(99,102,241,0.20)',
  },
};

function StatusBadge({ status }: { status: ProjectStatus }) {
  const s = STATUS_STYLES[status];
  return (
    <span
      className="flex items-center gap-1 px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-medium flex-shrink-0"
      style={{ background: s.bg, color: s.text, border: `1px solid ${s.border}`, fontFamily: 'var(--font-mono)' }}
    >
      {s.dot && <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: s.text }} />}
      {status}
    </span>
  );
}

function ProjectCover({ project }: { project: FlagshipProject }) {
  return (
    <div
      className="relative aspect-[16/10] overflow-hidden rounded-xl"
      style={{ border: '1px solid rgba(255,255,255,0.06)' }}
    >
      <Image
        src={project.thumbnail}
        alt={project.title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        loading="lazy"
        onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
      />
      {/* Fallback gradient — always present behind the image */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, rgba(0,255,136,0.08) 0%, rgba(0,212,255,0.06) 50%, rgba(99,102,241,0.08) 100%)',
          zIndex: -1,
        }}
        aria-hidden="true"
      >
        <span
          className="text-4xl font-bold opacity-20 select-none"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-green)' }}
        >
          {project.title.slice(0, 2).toUpperCase()}
        </span>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: FlagshipProject; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="group"
    >
      <Link href={`/projects/${project.slug}`} className="block h-full">
        <div
          className="flex flex-col h-full rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer"
          style={{
            background: 'rgba(12,12,24,0.85)',
            border: '1px solid rgba(255,255,255,0.06)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.border = '1px solid rgba(0,255,136,0.25)';
            el.style.boxShadow = '0 20px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,255,136,0.08)';
            el.style.transform = 'translateY(-4px)';
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.border = '1px solid rgba(255,255,255,0.06)';
            el.style.boxShadow = '0 4px 16px rgba(0,0,0,0.3)';
            el.style.transform = 'none';
          }}
        >
          {/* Cover thumbnail */}
          <div className="p-4 pb-0">
            <ProjectCover project={project} />
          </div>

          {/* Content */}
          <div className="p-5 flex flex-col flex-1 gap-3">
            {/* Title + status */}
            <div className="flex items-start justify-between gap-2">
              <h3
                className="font-semibold text-base leading-tight"
                style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}
              >
                {project.title}
              </h3>
              <StatusBadge status={project.status} />
            </div>

            {/* Tagline */}
            <p
              className="text-xs leading-relaxed line-clamp-2 flex-1"
              style={{ color: 'rgba(232,244,248,0.55)' }}
            >
              {project.tagline}
            </p>

            {/* Footer: tech pills + arrow */}
            <div className="flex items-center justify-between gap-2 mt-auto">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] px-2 py-0.5 rounded"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--accent-cyan)',
                      background: 'rgba(0,212,255,0.08)',
                      border: '1px solid rgba(0,212,255,0.15)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <ArrowUpRight
                size={16}
                className="flex-shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ color: 'var(--text-muted)' }}
              />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative flex flex-col items-center px-6 py-20 sm:px-8 sm:py-32 overflow-hidden scroll-mt-24"
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 30% 50%, rgba(0,255,136,0.04) 0%, transparent 70%)',
        }}
      />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12 text-center w-full max-w-6xl"
      >
        <span
          className="badge-terminal mb-3 inline-block"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          01 // featured work
        </span>
        <h2
          className="text-4xl sm:text-5xl md:text-6xl font-bold mt-3"
          style={{
            fontFamily: 'var(--font-display)',
            letterSpacing: '-0.03em',
          }}
        >
          <span style={{ color: 'var(--text-primary)' }}>Selected </span>
          <span
            style={{
              background: 'linear-gradient(135deg, #00ff88, #00d4ff)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Projects.
          </span>
        </h2>
        <p
          className="mt-3 text-sm max-w-sm mx-auto"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}
        >
          6 curated builds — click any card for architecture &amp; details.
        </p>
      </motion.div>

      {/* Projects grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl w-full">
        {FLAGSHIP_PROJECTS.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
