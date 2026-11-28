import type { Project } from "@/lib/projects";
import ActivityCard from "./ActivityCard";
import ContactCard from "./ContactCard";
import HeroCard from "./HeroCard";
import PageShell from "./PageShell";
import ProductsSection from "./ProductsSection";
import ProjectsSection from "./ProjectsSection";
import StackCard from "./StackCard";
import StatsCard from "./StatsCard";

export default function BentoPage({ projects }: { projects: Project[] }) {
  return (
    <PageShell projects={projects}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
        <HeroCard />
        <StatsCard />
        <ProductsSection />
        <ProjectsSection />
        <StackCard />
        <ActivityCard />
        <ContactCard />
      </div>
    </PageShell>
  );
}
