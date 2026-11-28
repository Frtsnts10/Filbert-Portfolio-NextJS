import type { Metadata } from "next";
import BentoPage from "@/components/bento/BentoPage";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "F-Root | Full-Stack Web & Mobile Developer",
  description: "Portfolio and digital product storefront of F-Root: a Full-Stack Web & Mobile Developer based in Jakarta, Indonesia.",
};

// Revalidate every 10 minutes (ISR): projects are pulled from GitHub.
export const revalidate = 600;

export default async function Home() {
  const projects = await getProjects();
  return <BentoPage projects={projects} />;
}
