import { Metadata } from "next";
import { getProjects } from "../actions";
import { ProjectsPanel } from "@/components/dashboard/ProjectsPanel";

export const metadata: Metadata = {
  title: "Projects",
};

export default async function DashboardProjectsPage() {
  const projects = await getProjects();

  return <ProjectsPanel initialProjects={projects} />;
}
