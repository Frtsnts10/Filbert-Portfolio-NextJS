import dynamic from "next/dynamic";
import HeroCard from "./HeroCard";
import FadeInSection from "./FadeInSection";
import PageShell from "./PageShell";

const StatsCard         = dynamic(() => import("./StatsCard"));
const ProjectsSection   = dynamic(() => import("./ProjectsSection"));
const AboutSection      = dynamic(() => import("./AboutSection"));
const AkarcodeBridgeCard = dynamic(() => import("./AkarcodeBridgeCard"));
const ContactCard       = dynamic(() => import("./ContactCard"));

export default function BentoPage() {
  return (
    <PageShell>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
        {/* HeroCard eager — it's above the fold */}
        <HeroCard />

        <FadeInSection delay={0.05}>
          <StatsCard />
        </FadeInSection>

        <FadeInSection delay={0.1}>
          <ProjectsSection />
        </FadeInSection>

        <FadeInSection delay={0.15}>
          <AboutSection />
        </FadeInSection>

        <FadeInSection delay={0.2}>
          <AkarcodeBridgeCard />
        </FadeInSection>

        <FadeInSection delay={0.25}>
          <ContactCard />
        </FadeInSection>
      </div>
    </PageShell>
  );
}
