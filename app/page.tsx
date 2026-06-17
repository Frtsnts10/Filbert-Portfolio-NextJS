import nextDynamic from "next/dynamic";
import Navbar from "@/components/layout/navbar";
import Tracker from "@/components/ui/tracker";
import { getSections } from "@/app/dashboard/actions";
import type { Section } from "@/app/dashboard/actions";

// Critical sections — loaded immediately
import Hero from "@/components/sections/hero";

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

// Lazy-loaded sections
const AboutMe = nextDynamic(() => import("@/components/sections/about"), {
  loading: () => <SectionSkeleton />,
});

const Experience = nextDynamic(() => import("@/components/sections/experience"), {
  loading: () => <SectionSkeleton />,
});

const Languages = nextDynamic(() => import("@/components/sections/language"), {
  loading: () => <SectionSkeleton />,
});

const Projects = nextDynamic(() => import("@/components/sections/project"), {
  loading: () => <SectionSkeleton />,
});

const ProjectsProgress = nextDynamic(() => import("@/components/sections/progress"), {
  loading: () => <SectionSkeleton />,
});

const Contact = nextDynamic(() => import("@/components/sections/contact"), {
  loading: () => <SectionSkeleton />,
});

// Revalidate every 60 seconds (ISR) — sections change only via admin dashboard
export const revalidate = 60;

export default async function Home() {
  const sections = await getSections();

  // Helper to get full section data
  const getSectionData = (id: string): Section | null => {
    return sections.find((s: Section) => s.id === id) ?? null;
  };

  // Helper to check visibility (default to true if not found in db or undefined)
  const isVisible = (id: string): boolean => {
    const section = getSectionData(id);
    if (!section || section.is_visible === undefined) return true;
    return section.is_visible as boolean;
  };

  return (
    <main
      className="relative min-h-screen overflow-y-auto"
      style={{ background: "var(--bg-primary)" }}
    >
      <Tracker />
      <Navbar />

      {isVisible("hero") && <Hero data={getSectionData("hero")} />}
      {isVisible("about") && <AboutMe data={getSectionData("about")} />}
      {isVisible("experience") && <Experience data={getSectionData("experience")} />}
      {isVisible("language") && <Languages data={getSectionData("language")} />}
      {isVisible("project") && <Projects />}
      {isVisible("progress") && <ProjectsProgress />}
      {isVisible("contact") && <Contact data={getSectionData("contact")} />}
    </main>
  );
}
