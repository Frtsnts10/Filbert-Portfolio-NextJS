"use client";

import { useRef } from "react";
import { MapPin } from "lucide-react";
import Chapter from "@/components/ui/Chapter";
import Label from "@/components/ui/Label";
import Words from "@/components/ui/Words";
import { useStory } from "@/lib/useStoryScroll";

export type ExpType = "Work" | "Internship";

const EXPERIENCES = [
  {
    id: "a8f3b",
    type: "Work" as ExpType,
    company: "PT. Vysco Indo Pratama",
    position: "Data Entry Specialist",
    period: "Feb 2025 – Present",
    location: "Jakarta, Indonesia",
    description:
      "Managed high-volume data entry operations ensuring accuracy and efficiency in data processing workflows.",
    achievements: [
      "Processed large datasets maintaining 99.9% accuracy rate",
      "Streamlined data validation processes reducing errors by 40%",
      "Implemented automated data entry tools improving productivity",
    ],
    accent: "#8b5cf6",
  },
  {
    id: "c2d9f",
    type: "Work" as ExpType,
    company: "Ganymede Intelligence Systems",
    position: "Software Engineer (Part-time)",
    period: "Jun 2024 – Jun 2025",
    location: "Jakarta, Indonesia",
    description:
      "Part-time software engineering role developing web applications and features.",
    achievements: [
      "Developed web applications using modern JavaScript frameworks",
      "Participated in code reviews and collaborative development",
      "Optimized application performance and user experience",
    ],
    accent: "#22d3ee",
  },
  {
    id: "e7a1c",
    type: "Work" as ExpType,
    company: "Saltpartners Group",
    position: "Financial & Insurance Consultant",
    period: "Jun 2023 – Dec 2023",
    location: "Jakarta, Indonesia",
    description:
      "Provided financial consulting while developing internal dashboards and tools.",
    achievements: [
      "Analyzed financial data and provided strategic recommendations",
      "Built custom dashboards for data visualization",
      "Communicated complex concepts to non-technical stakeholders",
    ],
    accent: "#7c3aed",
  },
  {
    id: "b4d8e",
    type: "Work" as ExpType,
    company: "PT. Uruz Solusi Teknologi",
    position: "IT Front-End Developer",
    period: "Nov 2022 – Apr 2023",
    location: "Jakarta, Indonesia",
    description:
      "Developed and maintained front-end applications using modern technologies.",
    achievements: [
      "Built responsive web interfaces with React and Next.js",
      "Implemented UI/UX improvements increasing user engagement",
      "Integrated REST APIs and third-party services",
    ],
    accent: "#ff6b35",
  },
  {
    id: "f9c2a",
    type: "Work" as ExpType,
    company: "PT. Vysco Indo Pratama",
    position: "Operational Staff",
    period: "May 2022 – Oct 2022",
    location: "Jakarta, Indonesia",
    description:
      "Managed detailed reporting on key metrics enabling data-driven decision-making.",
    achievements: [
      "Improved invoicing process with streamlined workflows",
      "Facilitated 20% more frequent inter-division communication",
      "Fostered collaborative work environment",
    ],
    accent: "#8b5cf6",
  },
  {
    id: "d3b7f",
    type: "Internship" as ExpType,
    company: "Orang Tua Group",
    position: "IT Support Intern",
    period: "Sept 2021 – Dec 2021",
    location: "Jakarta, Indonesia",
    description:
      "Provided technical support and troubleshooting for company systems.",
    achievements: [
      "Resolved technical issues for 50+ users",
      "Documented support procedures and best practices",
      "Collaborated with IT team on system maintenance",
    ],
    accent: "#fbbf24",
  },
  {
    id: "a1e5d",
    type: "Internship" as ExpType,
    company: "Orang Tua Group",
    position: "UI/UX Design Intern",
    period: "Aug 2021",
    location: "Jakarta, Indonesia",
    description: "Designed user interfaces and experiences for company applications.",
    achievements: [
      "Created wireframes and prototypes using Figma",
      "Conducted user research and usability testing",
      "Delivered design systems and component libraries",
    ],
    accent: "#ff0080",
  },
  {
    id: "c6f4b",
    type: "Internship" as ExpType,
    company: "Orang Tua Group",
    position: "Fullstack Developer Intern",
    period: "Jul 2021",
    location: "Jakarta, Indonesia",
    description: "Developed full-stack web applications using modern frameworks.",
    achievements: [
      "Built REST APIs with Node.js and Express",
      "Created responsive front-end interfaces",
      "Integrated databases and implemented authentication",
    ],
    accent: "#22d3ee",
  },
];

 
export default function Experience() {
  const listRef = useRef<HTMLDivElement>(null);

  // The centre line draws itself as you scroll; each role slides in from its own side.
  useStory(listRef, ({ gsap, root, reduced }) => {
    if (reduced) return;
    const line = root.querySelector<HTMLElement>("[data-line]");
    if (line) {
      gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: root, start: "top 65%", end: "bottom 70%", scrub: 0.5 } });
    }
    gsap.utils.toArray<HTMLElement>("[data-role]").forEach((el, i) => {
      gsap.fromTo(
        el,
        { opacity: 0, x: i % 2 === 0 ? -60 : 60 },
        { opacity: 1, x: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } }
      );
    });
  });

  return (
    <Chapter id="experience" scene={4} className="px-6 py-28 sm:px-10 lg:px-16">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <Label index={5}>Experience</Label>
          <Words as="h2" text="Where I've worked." accentFrom={2} className="mt-4 text-4xl sm:text-6xl font-bold" />
        </div>

        <div ref={listRef} className="relative">
          <div className="absolute left-[11px] lg:left-1/2 top-0 bottom-0 w-px -translate-x-1/2" style={{ background: "var(--border-dim)" }} aria-hidden="true">
            <div data-line className="absolute inset-0 origin-top" style={{ background: "linear-gradient(to bottom,#8b5cf6,#22d3ee,#f0abfc)" }} />
          </div>

          <ol className="space-y-10">
            {EXPERIENCES.map((e, i) => {
              const current = /present/i.test(e.period);
              const left = i % 2 === 0;
              return (
                <li key={e.id} className="relative pl-10 lg:pl-0 lg:grid lg:grid-cols-2 lg:gap-16">
                  <span
                    className="absolute left-[11px] lg:left-1/2 top-7 w-3.5 h-3.5 -translate-x-1/2 rounded-full"
                    style={{ background: e.accent, boxShadow: `0 0 18px ${e.accent}`, animation: current ? "pulse-ring 1.6s infinite" : undefined }}
                    aria-hidden="true"
                  />
                  <article data-role className={`glass p-6 sm:p-7 ${left ? "lg:col-start-1" : "lg:col-start-2"}`}>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs" style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
                      <span style={{ color: e.accent }}>{e.period}</span>
                      <span className="px-2 py-0.5 rounded-full" style={{ border: "1px solid var(--border-dim)" }}>
                        {e.type}
                      </span>
                      {current && <span style={{ color: "var(--accent-cyan)" }}>● current</span>}
                    </div>
                    <h3 className="mt-3 text-xl sm:text-2xl font-bold" style={{ letterSpacing: "-0.01em" }}>
                      {e.position}
                    </h3>
                    <div className="mt-1 text-sm flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
                      {e.company}
                      <span className="inline-flex items-center gap-1 text-xs" style={{ color: "var(--text-dim)" }}>
                        <MapPin size={11} /> {e.location}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {e.description}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {e.achievements.map((a) => (
                        <li key={a} className="text-sm flex gap-2.5">
                          <span style={{ color: e.accent }}>→</span>
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </Chapter>
  );
}
