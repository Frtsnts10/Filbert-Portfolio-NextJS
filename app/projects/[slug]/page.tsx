import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ExternalLink, ChevronLeft } from "lucide-react";
import { FaGithub as GithubIcon } from "react-icons/fa";
import {
  FLAGSHIP_PROJECTS,
  getProjectBySlug,
  getAdjacentProjects,
  type ProjectStatus,
} from "@/lib/projects-data";

export function generateStaticParams() {
  return FLAGSHIP_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Case Study`,
    description: project.tagline,
  };
}

const STATUS_STYLES: Record<ProjectStatus, { bg: string; text: string; border: string; dot?: boolean }> = {
  'Shipped': { bg: 'rgba(16,185,129,0.10)', text: '#34d399', border: 'rgba(16,185,129,0.20)' },
  'Active / Iterating': { bg: 'rgba(245,158,11,0.10)', text: '#fbbf24', border: 'rgba(245,158,11,0.20)', dot: true },
  'Case Study': { bg: 'rgba(99,102,241,0.10)', text: '#a5b4fc', border: 'rgba(99,102,241,0.20)' },
};

function StatusBadge({ status }: { status: ProjectStatus }) {
  const s = STATUS_STYLES[status];
  return (
    <span
      className="flex items-center gap-1 px-2.5 py-1 rounded text-xs uppercase tracking-wider font-medium"
      style={{ background: s.bg, color: s.text, border: `1px solid ${s.border}`, fontFamily: 'var(--font-mono)' }}
    >
      {s.dot && <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: s.text }} />}
      {status}
    </span>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <main
      className="relative min-h-screen"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Subtle grid bg */}
      <div className="grid-bg" aria-hidden="true" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-16">

        {/* Back navigation */}
        <div className="mb-10">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm transition-colors hover:opacity-80"
            style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}
          >
            <ChevronLeft size={16} />
            back to projects
          </Link>
        </div>

        {/* Hero header */}
        <header className="mb-12">
          {/* Category eyebrow */}
          <p
            className="text-xs uppercase tracking-widest mb-3"
            style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}
          >
            {project.category}
          </p>

          {/* Title */}
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight"
            style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.03em', color: 'var(--text-primary)' }}
          >
            {project.title}
          </h1>

          {/* Tagline */}
          <p
            className="text-base sm:text-lg leading-relaxed mb-6 max-w-2xl"
            style={{ color: 'rgba(232,244,248,0.65)' }}
          >
            {project.tagline}
          </p>

          {/* Metadata strip */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <StatusBadge status={project.status} />
            <span
              className="text-xs"
              style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}
            >
              Role: <span style={{ color: 'var(--text-primary)' }}>{project.role}</span>
            </span>
            <span
              className="text-xs"
              style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}
            >
              Year: <span style={{ color: 'var(--text-primary)' }}>{project.year}</span>
            </span>
          </div>

          {/* Tech stack pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-xs px-3 py-1 rounded-lg"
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

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-80"
                style={{
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--accent-green)',
                  background: 'rgba(0,255,136,0.10)',
                  border: '1px solid rgba(0,255,136,0.25)',
                }}
              >
                <ExternalLink size={14} />
                Live Demo ↗
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-80"
                style={{
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--text-muted)',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <GithubIcon size={14} />
                GitHub ↗
              </a>
            )}
          </div>
        </header>

        {/* Cover image */}
        <div
          className="relative aspect-[16/10] overflow-hidden rounded-2xl mb-12"
          style={{
            border: '1px solid rgba(255,255,255,0.08)',
            background: 'linear-gradient(135deg, rgba(0,255,136,0.08) 0%, rgba(0,212,255,0.06) 50%, rgba(99,102,241,0.08) 100%)',
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center select-none" aria-hidden="true">
            <span
              className="text-8xl font-bold opacity-10"
              style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-green)' }}
            >
              {project.title.slice(0, 2).toUpperCase()}
            </span>
          </div>
          <Image
            src={project.thumbnail}
            alt={`${project.title} screenshot`}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover relative z-[1]"
            priority
          />
        </div>

        {/* Case study content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {/* Overview */}
          <div
            className="rounded-2xl p-6"
            style={{ background: 'rgba(15,15,30,0.8)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div
              className="text-xs uppercase tracking-widest mb-3"
              style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-green)' }}
            >
              # overview
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(232,244,248,0.70)' }}>
              {project.overview}
            </p>
          </div>

          {/* Problem → Solution */}
          <div
            className="rounded-2xl p-6"
            style={{ background: 'rgba(15,15,30,0.8)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div
              className="text-xs uppercase tracking-widest mb-2"
              style={{ fontFamily: 'var(--font-mono)', color: 'rgba(251,191,36,0.8)' }}
            >
              # problem
            </div>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(232,244,248,0.65)' }}>
              {project.problem}
            </p>
            <div
              className="text-xs uppercase tracking-widest mb-2"
              style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}
            >
              # solution
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(232,244,248,0.65)' }}>
              {project.solution}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {/* Key Features */}
          <div
            className="rounded-2xl p-6"
            style={{ background: 'rgba(15,15,30,0.8)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div
              className="text-xs uppercase tracking-widest mb-4"
              style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-green)' }}
            >
              # key features
            </div>
            <ul className="space-y-2.5">
              {project.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'rgba(232,244,248,0.70)' }}>
                  <span style={{ color: 'var(--accent-green)', marginTop: 2, flexShrink: 0 }}>+</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Highlights */}
          <div
            className="rounded-2xl p-6"
            style={{ background: 'rgba(15,15,30,0.8)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div
              className="text-xs uppercase tracking-widest mb-4"
              style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}
            >
              # technical highlights
            </div>
            <ul className="space-y-2.5">
              {project.technicalHighlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'rgba(232,244,248,0.70)' }}>
                  <span style={{ color: 'var(--accent-cyan)', marginTop: 2, flexShrink: 0 }}>→</span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Prev / Next navigation */}
        <div
          className="pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prev ? (
              <Link href={`/projects/${prev.slug}`} className="group block">
                <div
                  className="rounded-xl p-5 transition-all duration-200 group-hover:border-green-500/20"
                  style={{
                    background: 'rgba(12,12,24,0.8)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div className="flex items-center gap-2 mb-2" style={{ color: 'var(--text-muted)' }}>
                    <ArrowLeft size={14} />
                    <span className="text-xs" style={{ fontFamily: 'var(--font-mono)' }}>prev project</span>
                  </div>
                  <div className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{prev.title}</div>
                  <div className="text-xs mt-1 line-clamp-1" style={{ color: 'var(--text-muted)' }}>{prev.category}</div>
                </div>
              </Link>
            ) : <div />}

            {next ? (
              <Link href={`/projects/${next.slug}`} className="group block sm:text-right">
                <div
                  className="rounded-xl p-5 transition-all duration-200 group-hover:border-green-500/20"
                  style={{
                    background: 'rgba(12,12,24,0.8)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div className="flex items-center gap-2 mb-2 sm:justify-end" style={{ color: 'var(--text-muted)' }}>
                    <span className="text-xs" style={{ fontFamily: 'var(--font-mono)' }}>next project</span>
                    <ArrowRight size={14} />
                  </div>
                  <div className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{next.title}</div>
                  <div className="text-xs mt-1 line-clamp-1" style={{ color: 'var(--text-muted)' }}>{next.category}</div>
                </div>
              </Link>
            ) : <div />}
          </div>
        </div>

      </div>
    </main>
  );
}
