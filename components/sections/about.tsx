"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import TerminalWindow from "../ui/terminal-window";

const tabs = [
  {
    id: "education",
    label: "education.txt",
    icon: "🎓",
    command: "cat education.txt",
    output: [
      { type: "comment", text: "# Academic Background" },
      { type: "gap" },
      { type: "field", key: "University", value: "Tarumanagara University" },
      { type: "field", key: "Major", value: "Information Technology" },
      { type: "field", key: "Status", value: "Graduated ✓" },
      { type: "gap" },
      { type: "comment", text: "# Foundation" },
      { type: "text", text: "Strong grounding in programming, system" },
      { type: "text", text: "design, and collaborative problem-solving." },
    ],
  },
  {
    id: "passion",
    label: "passion.txt",
    icon: "🚀",
    command: "cat passion.txt",
    output: [
      { type: "comment", text: "# What Drives Me" },
      { type: "gap" },
      { type: "field", key: "Focus", value: "Interactive web experiences" },
      { type: "field", key: "Love", value: "Modern frameworks & beautiful UIs" },
      { type: "field", key: "Goal", value: "Push creative boundaries" },
      { type: "gap" },
      { type: "text", text: "I thrive on creating solutions that matter" },
      { type: "text", text: "and bringing ideas to life through code." },
    ],
  },
  {
    id: "approach",
    label: "approach.txt",
    icon: "💡",
    command: "cat approach.txt",
    output: [
      { type: "comment", text: "# Engineering Philosophy" },
      { type: "gap" },
      { type: "field", key: "Code", value: "Clean & maintainable" },
      { type: "field", key: "Design", value: "Beautiful & functional" },
      { type: "field", key: "Process", value: "Iterative & collaborative" },
      { type: "gap" },
      { type: "text", text: "Every project is an opportunity to learn," },
      { type: "text", text: "grow, and deliver real value." },
    ],
  },
] as const;

type TabId = (typeof tabs)[number]["id"];

export const DEFAULT_STATS = [
  { label: "Years Exp", value: "4+" },
  { label: "Projects", value: "20+" },
  { label: "Technologies", value: "15+" },
];

 
export default function AboutMe({ data }: { data?: any }) {
  const activeName = data?.name || "Filbert";
  const activeTitle = data?.title || "Full-Stack Developer";
  const activeLocation = data?.location || "📍 Jakarta, Indonesia";
  const activeBio = data?.bio || "Passionate Front-End Developer and Software Engineer. Currently working as a freelancer and part-time software engineer. I specialize in creating seamless user experiences while bridging technical and creative solutions.";
  const activeStats = data?.stats?.length > 0 ? data.stats : DEFAULT_STATS;

  const [activeTab, setActiveTab] = useState<TabId>("education");

  const currentTab = tabs.find((t) => t.id === activeTab)!;

  const cycleTab = () => {
    setActiveTab((current) => {
      const idx = tabs.findIndex((t) => t.id === current);
      return tabs[(idx + 1) % tabs.length].id;
    });
  };

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 sm:px-8 sm:py-32 overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 30% 60%, rgba(0,212,255,0.04) 0%, transparent 70%)",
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
          01 / about
        </span>
        <h2
          className="text-4xl sm:text-5xl md:text-6xl font-bold mt-3"
          style={{
            fontFamily: "var(--font-display)",
            background: "linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.6) 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "-0.03em",
          }}
        >
          About{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #00ff88, #00d4ff)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Me.
          </span>
        </h2>
      </motion.div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* Left — Developer ID Card */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="h-full"
        >
          <div
            className="rounded-2xl overflow-hidden h-full flex flex-col"
            style={{
              background: "rgba(15, 15, 30, 0.9)",
              border: "1px solid rgba(0,255,136,0.12)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,255,136,0.04)",
            }}
          >
            {/* Card header */}
            <div
              className="px-5 py-3 flex items-center gap-2"
              style={{
                background: "rgba(0,255,136,0.04)",
                borderBottom: "1px solid rgba(0,255,136,0.08)",
              }}
            >
              <div className="w-2 h-2 rounded-full" style={{ background: "var(--accent-green)" }} />
              <span
                className="text-xs"
                style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}
              >
                developer.profile
              </span>
            </div>

            {/* Avatar + name */}
            <div className="p-5 sm:p-6 flex-1 flex flex-col">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative flex-shrink-0">
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: "linear-gradient(135deg, #00ff88, #00d4ff)",
                      padding: "2px",
                      borderRadius: "9999px",
                    }}
                  />
                  <div
                    className="relative rounded-full overflow-hidden"
                    style={{
                      width: 80,
                      height: 80,
                      border: "2px solid var(--accent-green)",
                      boxShadow: "0 0 20px rgba(0,255,136,0.3)",
                    }}
                  >
                    <Image
                      src={data?.avatarUrl || "/assets/user1.jpg"}
                      alt={activeName}
                      width={80}
                      height={80}
                      priority
                      className="object-cover w-full h-full"
                    />
                  </div>
                  {/* Online indicator */}
                  <div
                    className="absolute bottom-0 right-0 w-4 h-4 rounded-full border-2"
                    style={{
                      background: "var(--accent-green)",
                      borderColor: "var(--bg-card)",
                      boxShadow: "0 0 8px var(--accent-green)",
                    }}
                  />
                </div>

                <div>
                  <h3
                    className="text-xl font-bold mb-0.5"
                    style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
                  >
                    {activeName}
                  </h3>
                  <div
                    className="text-xs mb-1"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--accent-green)" }}
                  >
                    {activeTitle}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {activeLocation}
                  </div>
                </div>
              </div>

              {/* Bio */}
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: "rgba(232,244,248,0.65)" }}
              >
                {activeBio}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 sm:gap-6 mb-5">
                {activeStats.map((stat: any) => (
                  <div
                    key={stat.label}
                    className="text-left rounded-xl p-4 sm:p-5"
                    style={{
                      background: "rgba(0,255,136,0.05)",
                      border: "1px solid rgba(0,255,136,0.1)",
                    }}
                  >
                    <div
                      className="text-2xl font-bold mb-0.5"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--accent-green)",
                      }}
                    >
                      {stat.value}
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Status badge */}
              <div
                className="flex items-center gap-2 px-3 py-2 rounded-lg w-full justify-center mt-auto"
                style={{
                  background: "rgba(0,255,136,0.07)",
                  border: "1px solid rgba(0,255,136,0.15)",
                }}
              >
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ background: "var(--accent-green)" }}
                />
                <span
                  className="text-xs font-medium"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--accent-green)",
                  }}
                >
                  Available for opportunities
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right — Terminal with tabs */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="h-full"
        >
          <TerminalWindow title="~/filbert/about" className="h-full flex flex-col">
            {/* Tab bar */}
            <div
              className="flex overflow-x-auto no-scrollbar"
              style={{ borderBottom: "1px solid rgba(0,255,136,0.08)" }}
            >
              {tabs.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className="flex items-center gap-1.5 px-4 py-2.5 text-xs whitespace-nowrap flex-shrink-0 transition-colors relative"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: isActive ? "var(--accent-green)" : "var(--text-muted)",
                      borderBottom: isActive
                        ? "1px solid var(--accent-green)"
                        : "1px solid transparent",
                      background: isActive ? "rgba(0,255,136,0.05)" : "transparent",
                    }}
                  >
                    <span>{tab.icon}</span>
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Terminal output content */}
            <div
              className="p-5 sm:p-8 min-h-72"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {/* Command line */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs" style={{ color: "var(--accent-green)" }}>
                  filbert@dev:~$
                </span>
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {currentTab.command}
                </span>
              </div>

              {/* Output lines */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-1.5"
                >
                  {currentTab.output.map((line, i) => {
                    if (line.type === "gap") {
                      return <div key={i} className="h-2" />;
                    }
                    if (line.type === "comment") {
                      return (
                        <div
                          key={i}
                          className="text-xs"
                          style={{ color: "rgba(0,255,136,0.45)" }}
                        >
                          {line.text}
                        </div>
                      );
                    }
                    if (line.type === "field") {
                      return (
                        <div key={i} className="flex items-start gap-2 text-xs">
                          <span style={{ color: "var(--accent-cyan)", minWidth: 90 }}>
                            {line.key}:
                          </span>
                          <span style={{ color: "var(--text-primary)" }}>
                            {line.value}
                          </span>
                        </div>
                      );
                    }
                    return (
                      <div
                        key={i}
                        className="text-xs"
                        style={{ color: "rgba(232,244,248,0.6)" }}
                      >
                        {line.text}
                      </div>
                    );
                  })}

                  {/* Prompt ready */}
                  <div className="flex items-center gap-2 mt-4 pt-4" style={{ borderTop: "1px solid rgba(0,255,136,0.06)" }}>
                    <span className="text-xs" style={{ color: "var(--accent-green)" }}>
                      filbert@dev:~$
                    </span>
                    <span className="cursor-blink" aria-hidden="true" />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Next tab button */}
            <div
              className="px-5 pb-4 flex justify-end"
              style={{ borderTop: "1px solid rgba(0,255,136,0.06)" }}
            >
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={cycleTab}
                className="text-xs px-4 py-2 rounded-lg transition-all"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--text-muted)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  background: "rgba(255,255,255,0.03)",
                }}
              >
                next --file →
              </motion.button>
            </div>
          </TerminalWindow>
        </motion.div>
      </div>
    </section>
  );
}
