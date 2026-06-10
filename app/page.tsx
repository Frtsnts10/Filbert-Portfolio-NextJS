import dynamic from "next/dynamic";
import Navbar from "@/components/layout/navbar";
import Tracker from "@/components/ui/tracker";
import { getSections } from "@/features/dashboard/actions";

// Critical sections — loaded immediately
import Hero from "@/components/sections/hero";

// Lazy-loaded sections
const AboutMe = dynamic(() => import("@/components/sections/about"), {
  loading: () => (
    <div className="min-h-screen flex items-center justify-center" style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
      $ loading section...
    </div>
  ),
});

const Experience = dynamic(() => import("@/components/sections/experience"), {
  loading: () => (
    <div className="min-h-screen flex items-center justify-center" style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
      $ loading section...
    </div>
  ),
});

const Languages = dynamic(() => import("@/components/sections/language"), {
  loading: () => (
    <div className="min-h-screen flex items-center justify-center" style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
      $ loading section...
    </div>
  ),
});

const Projects = dynamic(() => import("@/components/sections/project"), {
  loading: () => (
    <div className="min-h-screen flex items-center justify-center" style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
      $ loading section...
    </div>
  ),
});

const ProjectsProgress = dynamic(() => import("@/components/sections/progress"), {
  loading: () => (
    <div className="min-h-screen flex items-center justify-center" style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
      $ loading section...
    </div>
  ),
});

const Contact = dynamic(() => import("@/components/sections/contact"), {
  loading: () => (
    <div className="min-h-screen flex items-center justify-center" style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
      $ loading section...
    </div>
  ),
});

export default async function Home() {
  const sections = await getSections();
  
  // Helper to get full section data
  const getSectionData = (id: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return sections.find((s: any) => s.id === id) || null;
  };

  // Helper to check visibility (default to true if not found in db)
  const isVisible = (id: string) => {
    const section = getSectionData(id);
    return section ? section.is_visible : true;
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
