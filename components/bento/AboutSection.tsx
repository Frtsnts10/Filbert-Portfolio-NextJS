import { aboutParagraphs, focusBadges, timeline } from "@/data/about";
import ActivityCard from "./ActivityCard";
import SpotlightCard from "./SpotlightCard";
import StackCard from "./StackCard";

const LABEL = "font-mono text-xs uppercase tracking-wider text-muted";

function BioCard() {
  return (
    <SpotlightCard as="article" aria-labelledby="bio-title" className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7">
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
      <ul className="flex flex-wrap gap-2 font-mono text-xs" aria-label="Focus areas">
        {focusBadges.map((b) => (
          <li key={b} className="rounded-full border border-line bg-surface-2 px-3 py-1.5">
            {b}
          </li>
        ))}
      </ul>
    </SpotlightCard>
  );
}

function TimelineCard() {
  return (
    <SpotlightCard as="article" aria-labelledby="timeline-title" className="p-6 sm:p-8 lg:col-span-5">
      <p className={LABEL}>Studies &amp; experience</p>
      <h3 id="timeline-title" className="sr-only">
        Studies and experience timeline
      </h3>
      <ol className="mt-5 border-l border-line">
        {timeline.map((t) => (
          <li key={`${t.year}-${t.org}`} className="relative pb-6 pl-6 last:pb-0">
            <span
              aria-hidden="true"
              className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border border-line-hover ${t.current ? "bg-emerald" : "bg-surface-2"}`}
            />
            <p className="flex items-center gap-2 font-mono text-xs text-muted">
              {t.year}
              <span className="rounded-full border border-line px-2 py-0.5 text-[10px]">{t.kind}</span>
            </p>
            <p className="mt-1 font-medium leading-snug">{t.title}</p>
            <p className="text-sm text-muted">{t.org}</p>
            {t.note && <p className="mt-0.5 text-xs text-muted">{t.note}</p>}
          </li>
        ))}
      </ol>
    </SpotlightCard>
  );
}

// The single-page About section: bio, timeline, stack and GitHub activity.
export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24 pt-6 md:col-span-6 lg:col-span-12">
      <div className="mb-4">
        <h2 id="about-title" className="text-2xl font-semibold sm:text-3xl">
          About
        </h2>
        <p className="mt-1 text-sm text-muted">Who I am, where I have worked and studied, and what I build with.</p>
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
