"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";

export type ExpType = "Work" | "Internship";

export const DEFAULT_EXPERIENCES = [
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
    accent: "#00ff88",
    branch: "main",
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
    accent: "#00d4ff",
    branch: "feature/web-apps",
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
    branch: "feature/dashboards",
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
    branch: "feature/frontend",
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
    accent: "#00ff88",
    branch: "hotfix/ops",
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
    branch: "intern/it-support",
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
    branch: "intern/ux-design",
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
    accent: "#00d4ff",
    branch: "intern/fullstack",
  },
];

 
export default function Experience({ data }: { data?: any }) {
  const [activeTab, setActiveTab] = useState<ExpType>("Work");
  const [expanded, setExpanded] = useState<string | null>(null);

  const activeExperiences = data?.experiences?.length > 0 ? data.experiences : DEFAULT_EXPERIENCES;
  const filtered = activeExperiences.filter((e: any) => e.type === activeTab);

  return (
    <section
      id="experience"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 sm:px-8 sm:py-32 overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 70% 40%, rgba(0,255,136,0.04) 0%, transparent 70%)",
        }}
      />

      {/* Section Label */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12 text-center"
      >
        <span
          className="badge-terminal mb-3 inline-block"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          02 / experience
        </span>
        <h2
          className="text-4xl sm:text-5xl md:text-6xl font-bold mt-3"
          style={{
            fontFamily: "var(--font-display)",
            letterSpacing: "-0.03em",
          }}
        >
          <span style={{ color: "var(--text-primary)" }}>Working </span>
          <span
            style={{
              background: "linear-gradient(135deg, #00ff88, #00d4ff)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Experience.
          </span>
        </h2>
        <p
          className="mt-3 text-sm max-w-xs mx-auto"
          style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}
        >
          git log --author=&quot;Filbert&quot; --oneline
        </p>
      </motion.div>

      <div className="w-full max-w-3xl">
        {/* Branch selector tabs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 mb-10 w-full"
        >
          {(["Work", "Internship"] as ExpType[]).map((type) => {
            const isActive = activeTab === type;
            return (
              <button
                key={type}
                onClick={() => {
                  setActiveTab(type);
                  setExpanded(null);
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: isActive ? "var(--accent-green)" : "var(--text-muted)",
                  background: isActive
                    ? "rgba(0,255,136,0.1)"
                    : "rgba(255,255,255,0.03)",
                  border: isActive
                    ? "1px solid rgba(0,255,136,0.3)"
                    : "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <span style={{ opacity: 0.6 }}>git checkout</span>
                <span style={{ fontWeight: 600 }}>
                  {type === "Work" ? "main" : "internship"}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Git log timeline */}
        <div className="relative max-h-[500px] overflow-y-auto pr-2" style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(0,255,136,0.3) transparent' }}>
          {/* Vertical line */}
          <div
            className="absolute left-4 sm:left-6 top-0 bottom-0 w-px"
            style={{ background: "rgba(0,255,136,0.15)" }}
            aria-hidden="true"
          />

          <AnimatePresence mode="popLayout">
            <motion.div key={activeTab} className="space-y-4">
              {filtered.map((exp: any, i: number) => {
                const isExpanded = expanded === exp.id;
                return (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="relative pl-7 sm:pl-12"
                  >
                    {/* Commit dot */}
                    <div
                      className="absolute left-2.5 sm:left-4.5 top-4 w-3 h-3 rounded-full border-2 z-10"
                      style={{
                        backgroundColor: "var(--bg-primary)",
                        borderColor: exp.accent,
                        boxShadow: `0 0 8px ${exp.accent}60`,
                      }}
                      aria-hidden="true"
                    />

                    {/* Card */}
                    <button
                      className="w-full text-left rounded-xl overflow-hidden transition-all duration-200"
                      style={{
                        background: isExpanded
                          ? "rgba(15,15,30,0.95)"
                          : "rgba(15,15,30,0.7)",
                        border: `1px solid ${isExpanded ? exp.accent + "40" : "rgba(255,255,255,0.06)"}`,
                        boxShadow: isExpanded
                          ? `0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px ${exp.accent}20`
                          : "none",
                      }}
                      onClick={() => setExpanded(isExpanded ? null : exp.id)}
                      aria-expanded={isExpanded}
                    >
                      {/* Commit header */}
                      <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          {/* Hash */}
                          <span
                            className="text-[10px] sm:text-xs font-bold flex-shrink-0 px-1.5 sm:px-2 py-0.5 rounded"
                            style={{
                              fontFamily: "var(--font-mono)",
                              color: exp.accent,
                              background: `${exp.accent}15`,
                            }}
                          >
                            {exp.id}
                          </span>

                          <div className="min-w-0">
                            <div
                              className="font-semibold text-sm truncate"
                              style={{ color: "var(--text-primary)" }}
                            >
                              {exp.position}
                            </div>
                            <div
                              className="text-xs"
                              style={{ color: "var(--text-muted)" }}
                            >
                              {exp.company}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] sm:text-xs" style={{ color: "var(--text-dim)" }}>
                          <span
                            className="flex items-center gap-1"
                            style={{ fontFamily: "var(--font-mono)" }}
                          >
                            <Calendar size={11} />
                            {exp.period}
                          </span>
                          <span
                            className="flex items-center gap-1"
                            style={{ fontFamily: "var(--font-mono)" }}
                          >
                            <MapPin size={11} />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      {/* Expanded content */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div
                              className="px-5 pb-5"
                              style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
                            >
                              {/* Branch info */}
                              <div
                                className="flex items-center gap-2 py-2.5 mb-3 text-xs"
                                style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}
                              >
                                <span style={{ color: exp.accent }}>branch:</span>
                                <span>{exp.branch}</span>
                              </div>

                              <p
                                className="text-sm leading-relaxed mb-4"
                                style={{ color: "rgba(232,244,248,0.65)" }}
                              >
                                {exp.description}
                              </p>

                              <div
                                className="text-xs mb-2"
                                style={{
                                  fontFamily: "var(--font-mono)",
                                  color: exp.accent,
                                }}
                              >
                                # key achievements
                              </div>
                              <ul className="space-y-1.5">
                                {exp.achievements?.map((a: string, j: number) => (
                                  <li
                                    key={j}
                                    className="flex items-start gap-2 text-xs"
                                    style={{ color: "rgba(232,244,248,0.6)" }}
                                  >
                                    <span style={{ color: exp.accent, marginTop: 1 }}>+</span>
                                    {a}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* End of log */}
          <div
            className="mt-6 pl-12 text-xs"
            style={{ fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}
          >
            — end of log —
          </div>
        </div>
      </div>
    </section>
  );
}
