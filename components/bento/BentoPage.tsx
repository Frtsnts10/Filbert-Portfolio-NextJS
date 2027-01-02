import dynamic from "next/dynamic";
import HeroCard from "./HeroCard";
import { Reveal } from "velune-ui";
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

        <Reveal delay={50} className="md:col-span-6 lg:col-span-4 [&>div]:h-full [&>div>div]:h-full">
          <StatsCard />
        </Reveal>

        <Reveal delay={100} className="md:col-span-6 lg:col-span-12">
          <AboutSection />
        </Reveal>

        <Reveal delay={150} className="md:col-span-6 lg:col-span-12">
          <ProjectsSection />
        </Reveal>

        <Reveal delay={200} className="md:col-span-6 lg:col-span-12">
          <AkarcodeBridgeCard />
        </Reveal>

        <Reveal delay={250} className="md:col-span-6 lg:col-span-12">
          <ContactCard />
        </Reveal>
      </div>
    </PageShell>
  );
}
