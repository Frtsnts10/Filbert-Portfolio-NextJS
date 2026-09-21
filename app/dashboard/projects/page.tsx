import { Metadata } from "next";
import { getProjects, getSections } from "../actions";
import { ProjectsPanel } from "@/components/dashboard/ProjectsPanel";

export const metadata: Metadata = {
  title: "Projects",
};

export default async function DashboardProjectsPage() {
  const [projects, sections] = await Promise.all([getProjects(), getSections()]);
  const section = sections.find((s) => s.id === "project") ?? null;

  return <ProjectsPanel initialProjects={projects} initialSectionVisible={section?.is_visible ?? true} />;
}
