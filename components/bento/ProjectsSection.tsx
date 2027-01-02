import Link from "next/link";
import { Badge, Card, Icon, SectionHeader } from "velune-ui";
import { projects, type Project } from "@/data/projects";
import ProjectCover from "@/components/projects/ProjectCover";

// Asymmetric rhythm for the six featured cards: 7+5, 5+7, 6+6. Two-up on tablets.
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-6", "lg:col-span-6"];

function ProjectCard({ project, span, large }: { project: Project; span: string; large: boolean }) {
  return (
    <Card
      role="article"
      className={`group relative md:col-span-3 [&_.vl-card-media]:aspect-auto! ${large ? "[&_.vl-card-media]:h-48!" : "[&_.vl-card-media]:h-36!"} ${span}`}
      media={<ProjectCover src={project.thumbnail} title={project.title} seed={project.slug} className="h-full" />}
      heading={
        // The stretched link makes the whole card clickable.
        <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
          {project.title}
        </Link>
      }
      description={project.tagline}
      footer={
        <>
          <ul className="flex w-full flex-wrap gap-1.5" aria-label="Tech stack">
            {project.techStack.slice(0, large ? 5 : 3).map((t) => (
              <li key={t}>
                <Badge variant="outline" size="sm" mono>
                  {t}
                </Badge>
              </li>
            ))}
          </ul>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium" aria-hidden="true">
            View case study <Icon name="external" size={14} touch="none" />
          </span>
        </>
      }
    >
      <Badge tone="accent" variant="soft" size="sm" uppercase mono className="self-start">
        {project.category}
      </Badge>
    </Card>
  );
}

export default function ProjectsSection() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
      <div id="projects" className="pt-6 md:col-span-6 lg:col-span-12">
        <SectionHeader title="Featured projects" description="Six hand-picked projects, each with a technical case study." />
      </div>

      {projects.map((p, i) => (
        <ProjectCard key={p.slug} project={p} span={SPANS[i % SPANS.length]} large={i < 2} />
      ))}
    </div>
  );
}
