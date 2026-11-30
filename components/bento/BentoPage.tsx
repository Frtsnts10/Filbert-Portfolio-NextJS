import AkarcodeBridgeCard from "./AkarcodeBridgeCard";
import AboutSection from "./AboutSection";
import ContactCard from "./ContactCard";
import HeroCard from "./HeroCard";
import PageShell from "./PageShell";
import ProjectsSection from "./ProjectsSection";
import StatsCard from "./StatsCard";

export default function BentoPage() {
  return (
    <PageShell>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
        <HeroCard />
        <StatsCard />
        <ProjectsSection />
        <AboutSection />
        <AkarcodeBridgeCard />
        <ContactCard />
      </div>
    </PageShell>
  );
}
