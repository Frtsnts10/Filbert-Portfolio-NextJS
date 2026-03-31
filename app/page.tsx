"use client";

import { useCallback } from "react";
import { animate } from "framer-motion";
import dynamic from "next/dynamic";
import Navbar from "./components/navbar";

// Critical sections — loaded immediately
import Hero from "./sections/hero";

// Lazy-loaded sections
const AboutMe = dynamic(() => import("./sections/about"), {
  loading: () => (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}
    >
      $ loading section...
    </div>
  ),
});

const Experience = dynamic(() => import("./sections/experience"), {
  loading: () => (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}
    >
      $ loading section...
    </div>
  ),
});

const Languages = dynamic(() => import("./sections/language"), {
  loading: () => (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}
    >
      $ loading section...
    </div>
  ),
});

const Projects = dynamic(() => import("./sections/project"), {
  loading: () => (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}
    >
      $ loading section...
    </div>
  ),
});

const ProjectsProgress = dynamic(() => import("./sections/progress"), {
  loading: () => (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}
    >
      $ loading section...
    </div>
  ),
});

const Contact = dynamic(() => import("./sections/contact"), {
  loading: () => (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}
    >
      $ loading section...
    </div>
  ),
});

export default function Home() {
  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const targetY = target.getBoundingClientRect().top + window.scrollY;
    const startY = window.scrollY;
    animate(startY, targetY, {
      duration: 0.9,
      ease: "easeInOut",
      onUpdate: (latest) => window.scrollTo(0, latest),
    });
  }, []);

  return (
    <main
      className="relative min-h-screen overflow-y-auto"
      style={{ background: "var(--bg-primary)" }}
    >
      <Navbar scrollToSection={scrollToSection} />
      <Hero />
      <AboutMe />
      <Experience />
      <Languages />
      <Projects />
      <ProjectsProgress />
      <Contact />
    </main>
  );
}
