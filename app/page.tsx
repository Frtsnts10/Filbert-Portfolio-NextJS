import nextDynamic from "next/dynamic";
import Navbar from "@/components/layout/navbar";
import { getProjects } from "@/lib/projects";

// Critical sections — loaded immediately
import Hero from "@/components/sections/hero";
import AboutMe from "@/components/sections/about";
import Experience from "@/components/sections/experience";
import Languages from "@/components/sections/language";
import Projects from "@/components/sections/project";
import Contact from "@/components/sections/contact";
import Services from "@/components/sections/services";
import Faq from "@/components/sections/faq";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "F-Root | Full-Stack Developer",
  description: "Portfolio of F-Root — Front-End Developer & Software Engineer based in Jakarta, Indonesia.",
};

const SectionSkeleton = () => (
  <div className="min-h-screen flex flex-col items-center justify-center px-6 py-20 w-full max-w-4xl mx-auto gap-8">
    <div className="h-8 w-32 bg-white/5 rounded-lg animate-pulse mb-4" />
    <div className="h-12 w-64 bg-white/10 rounded-xl animate-pulse mb-8" />
    <div className="w-full space-y-4">
      <div className="h-32 w-full bg-white/5 rounded-2xl animate-pulse" />
      <div className="h-32 w-full bg-white/5 rounded-2xl animate-pulse" />
    </div>
  </div>
);

// Lazy-loaded sections (Heavy ones)
const ProjectsProgress = nextDynamic(() => import("@/components/sections/progress"), {
  loading: () => <SectionSkeleton />,
});

// Revalidate every 10 minutes (ISR) — projects are pulled from GitHub
export const revalidate = 600;

export default async function Home() {
  const projects = await getProjects();

  return (
    <main className="relative min-h-screen overflow-y-auto">
      <Navbar />

      <Hero />
      <AboutMe />
      <Services />
      <Projects initialProjects={projects} />
      <Experience />
      <Languages />
      <ProjectsProgress />
      <Faq />
      <Contact />
    </main>
  );
}
