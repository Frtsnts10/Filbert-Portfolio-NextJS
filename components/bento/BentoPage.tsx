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

        <FadeInSection delay={0.05} className="md:col-span-6 lg:col-span-4 [&>section]:h-full">
          <StatsCard />
        </FadeInSection>

        <FadeInSection delay={0.1} className="grid grid-cols-1 gap-4 md:col-span-6 md:grid-cols-6 lg:col-span-12 lg:grid-cols-12">
          <ProjectsSection />
        </FadeInSection>

        <FadeInSection delay={0.15} className="md:col-span-6 lg:col-span-12">
          <AboutSection />
        </FadeInSection>

        <FadeInSection delay={0.2} className="md:col-span-6 lg:col-span-12">
          <AkarcodeBridgeCard />
        </FadeInSection>

        <FadeInSection delay={0.25} className="md:col-span-6 lg:col-span-12">
          <ContactCard />
        </FadeInSection>
      </div>
    </PageShell>
  );
}
