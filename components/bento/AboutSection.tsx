import { Badge, Card, SectionHeader, Timeline, type IconName } from "velune-ui";
import { aboutParagraphs, focusBadges, timeline, type TimelineKind } from "@/data/about";
import ActivityCard from "./ActivityCard";
import StackCard from "./StackCard";

const LABEL = "font-mono text-xs uppercase tracking-wider text-muted";
const KIND_ICON: Record<TimelineKind, IconName> = { Studio: "rocket", Work: "briefcase", Education: "graduation" };

function BioCard() {
  return (
    <Card role="article" aria-labelledby="bio-title" size="lg" className="flex flex-col justify-between gap-6 lg:col-span-7">
      <div>
        <p className={LABEL}>Bio &amp; approach</p>
        <h3 id="bio-title" className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl">
          Building end to end, with care.
        </h3>
        <div className="mt-5 max-w-2xl space-y-4 text-[15px] leading-relaxed text-muted">
          {aboutParagraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
      <ul className="flex flex-wrap gap-2" aria-label="Focus areas">
        {focusBadges.map((b) => (
          <li key={b}>
            <Badge variant="outline" mono>
              {b}
            </Badge>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function TimelineCard() {
  return (
    <Card role="article" aria-labelledby="timeline-title" size="lg" className="lg:col-span-5">
      <p className={LABEL}>Studies &amp; experience</p>
      <h3 id="timeline-title" className="sr-only">
        Studies and experience timeline
      </h3>
      <div className="mt-5">
        <Timeline
          items={timeline.map((t) => ({
            time: t.year,
            title: t.title,
            description: [t.org, t.note].filter(Boolean).join(" · "),
            icon: KIND_ICON[t.kind],
            tone: t.current ? "success" : "neutral",
          }))}
        />
      </div>
    </Card>
  );
}

// The single-page About section: bio, timeline, stack and GitHub activity.
export default function AboutSection() {
  return (
    <section id="about" aria-label="About" className="scroll-mt-24 pt-6 md:col-span-6 lg:col-span-12">
      <div className="mb-4">
        <SectionHeader title="About" description="Who I am, where I have worked and studied, and what I build with." />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <BioCard />
        <TimelineCard />
        <StackCard />
        <ActivityCard />
      </div>
    </section>
  );
}
