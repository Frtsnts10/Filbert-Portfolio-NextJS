import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/bento/PageShell";
import { FaGithub } from "react-icons/fa";
import { Badge, Breadcrumb, Card, Icon, LinkButton } from "velune-ui";
import ProjectGallery from "@/components/projects/ProjectGallery";
import { getProject, projects } from "@/data/projects";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

// Any slug outside the six curated projects is a 404.
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: `${project.tagline} ${project.overview}`,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: `${project.title} | F-Root`, description: project.tagline, type: "article", images: [project.thumbnail] },
  };
}

const LABEL = "font-mono text-[11px] uppercase tracking-wider text-muted";

function ProjectNavCard({ project, direction }: { project: (typeof projects)[number]; direction: "prev" | "next" }) {
  const prev = direction === "prev";
  return (
    <Card className="group relative">
      <p className={`${LABEL} flex items-center gap-1.5 ${prev ? "" : "justify-end"}`}>
        {prev && <Icon name="left" size={13} touch="none" />}
        {prev ? "Previous project" : "Next project"}
        {!prev && <Icon name="right" size={13} touch="none" />}
      </p>
      <Link href={`/projects/${project.slug}`} className={`mt-2 block text-lg font-semibold leading-snug after:absolute after:inset-0 after:content-[''] ${prev ? "" : "text-right"}`}>
        {project.title}
      </Link>
      <p className={`mt-1 line-clamp-1 text-sm text-muted ${prev ? "" : "text-right"}`}>{project.tagline}</p>
    </Card>
  );
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  // Wraps around, so the six projects form a loop.
  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <PageShell>
      <article className="mx-auto max-w-5xl space-y-8">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Projects", href: "/#projects" }, { label: project.title }]} />

        <header className="space-y-5">
          <div>
            <p className={LABEL}>{project.category}</p>
            <h1 className="mt-2 text-3xl font-semibold leading-tight sm:text-5xl">{project.title}</h1>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed text-muted">{project.tagline}</p>
          </div>

          <dl className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {[
              ["Role", project.role],
              ["Year", project.year],
              ["Category", project.category],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className={LABEL}>{k}</dt>
                <dd className="mt-0.5">{v}</dd>
              </div>
            ))}
          </dl>

          <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
            {project.techStack.map((t) => (
              <li key={t}>
                <Badge variant="outline" mono>
                  {t}
                </Badge>
              </li>
            ))}
          </ul>

          {(project.liveUrl || project.githubUrl) && (
            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <LinkButton href={project.liveUrl} target="_blank" rel="noopener noreferrer" variant="primary" size="lg" rightIcon={<Icon name="external" size={16} touch="none" />}>
                  Live Demo
                </LinkButton>
              )}
              {project.githubUrl && (
                <LinkButton href={project.githubUrl} target="_blank" rel="noopener noreferrer" variant="glass" size="lg" leftIcon={<FaGithub size={16} aria-hidden="true" />}>
                  GitHub Repo
                </LinkButton>
              )}
            </div>
          )}
        </header>

        <ProjectGallery project={project} />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card role="region" aria-labelledby="overview" size="lg" className="md:col-span-2">
            <h2 id="overview" className={LABEL}>Overview</h2>
            <p className="mt-3 text-[15px] leading-relaxed">{project.overview}</p>
          </Card>

          <Card role="region" aria-labelledby="problem" size="lg">
            <h2 id="problem" className={LABEL}>Problem</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.problem}</p>
          </Card>
          <Card role="region" aria-labelledby="solution" size="lg">
            <h2 id="solution" className={LABEL}>Solution</h2>
            <p className="mt-3 text-[15px] leading-relaxed">{project.solution}</p>
          </Card>

          <Card role="region" aria-labelledby="features" size="lg">
            <h2 id="features" className={LABEL}>Key features</h2>
            <ul className="mt-3 space-y-2.5">
              {project.features.map((f) => (
                <li key={f} className="flex gap-2.5 text-[15px]">
                  <span className="mt-0.5 flex-shrink-0 text-emerald"><Icon name="check" size={17} touch="none" /></span>
                  {f}
                </li>
              ))}
            </ul>
          </Card>
          <Card role="region" aria-labelledby="highlights" size="lg">
            <h2 id="highlights" className={LABEL}>Architecture &amp; technical highlights</h2>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-2.5 text-[15px]">
                  <span className="mt-0.5 flex-shrink-0 text-muted"><Icon name="external" size={17} touch="none" /></span>
                  {h}
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <nav aria-label="More projects" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ProjectNavCard project={prev} direction="prev" />
          <ProjectNavCard project={next} direction="next" />
        </nav>
      </article>
    </PageShell>
  );
}
