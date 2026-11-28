import type { Metadata } from "next";
import PageShell from "@/components/bento/PageShell";
import AllProjects from "@/components/projects/AllProjects";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "All projects by F-Root: web and mobile apps, with details, previews, source code and live demos.",
  alternates: { canonical: "/projects" },
};

// Same cache window as the homepage: the list comes from GitHub.
export const revalidate = 600;

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <PageShell projects={projects}>
      <AllProjects />
    </PageShell>
  );
}
