import nextDynamic from "next/dynamic";
import Navbar from "@/components/layout/navbar";
import type { Metadata } from "next";

// Critical sections — above-the-fold, loaded immediately
import Hero from "@/components/sections/hero";
import Projects from "@/components/sections/project";

const SectionSkeleton = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 py-20 w-full max-w-4xl mx-auto gap-8">
    <div className="h-6 w-24 bg-white/5 rounded-lg animate-pulse mb-4" />
    <div className="h-10 w-56 bg-white/10 rounded-xl animate-pulse mb-6" />
    <div className="w-full space-y-4">
      <div className="h-28 w-full bg-white/5 rounded-2xl animate-pulse" />
      <div className="h-28 w-full bg-white/5 rounded-2xl animate-pulse" />
    </div>
  </div>
);

// Lazy-loaded sections — below the fold
const AboutMe = nextDynamic(() => import("@/components/sections/about"), {
  loading: () => <SectionSkeleton />,
});
const Experience = nextDynamic(() => import("@/components/sections/experience"), {
  loading: () => <SectionSkeleton />,
});
const Languages = nextDynamic(() => import("@/components/sections/language"), {
  loading: () => <SectionSkeleton />,
});
const ProjectsProgress = nextDynamic(() => import("@/components/sections/progress"), {
  loading: () => <SectionSkeleton />,
});
const Contact = nextDynamic(() => import("@/components/sections/contact"), {
  loading: () => <SectionSkeleton />,
});

export const metadata: Metadata = {
  title: "F-Root | Full-Stack Developer",
  description: "Portfolio of Filbert — Full-Stack Web & Mobile Developer based in Jakarta, Indonesia.",
};

export default function Home() {
  return (
    <main
      className="relative min-h-screen overflow-y-auto"
      style={{ background: "var(--bg-primary)" }}
    >
      <Navbar />
      <Hero />
      <Projects />
      <AboutMe />
      <Experience />
      <Languages />
      <ProjectsProgress />
      <Contact />
    </main>
  );
}
