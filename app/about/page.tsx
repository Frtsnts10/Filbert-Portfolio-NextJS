import type { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";
import PageShell from "@/components/bento/PageShell";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "About",
  description: "About F-Root: studies in Information Technology at Tarumanagara University, work and internship experience, and activities.",
  alternates: { canonical: "/about" },
};

// Same cache window as the homepage: the thesis card reads from the GitHub project list.
export const revalidate = 600;

export default async function AboutPage() {
  const projects = await getProjects();
  return (
    <PageShell projects={projects}>
      <AboutContent />
    </PageShell>
  );
}
