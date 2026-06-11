"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Category = "all" | "frontend" | "backend" | "tools";

interface Tech {
  name: string;
  color: string;
  category: Category[];
  icon: string;
}

export const DEFAULT_TECHSTACK: Tech[] = [
  { name: "TypeScript", color: "#3178c6", category: ["frontend", "backend"], icon: "TS" },
  { name: "JavaScript", color: "#f1e05a", category: ["frontend", "backend"], icon: "JS" },
  { name: "React", color: "#61dafb", category: ["frontend"], icon: "⚛" },
  { name: "Next.js", color: "#ffffff", category: ["frontend"], icon: "N" },
  { name: "Tailwind CSS", color: "#06b6d4", category: ["frontend"], icon: "tw" },
  { name: "HTML", color: "#e34c26", category: ["frontend"], icon: "</>" },
  { name: "CSS", color: "#264de4", category: ["frontend"], icon: "{ }" },
  { name: "Framer Motion", color: "#0055ff", category: ["frontend"], icon: "FM" },
  { name: "Node.js", color: "#339933", category: ["backend"], icon: "⬡" },
  { name: "Python", color: "#3572A5", category: ["backend"], icon: "Py" },
  { name: "Firebase", color: "#ffa500", category: ["backend", "tools"], icon: "🔥" },
  { name: "MongoDB", color: "#13aa52", category: ["backend"], icon: "DB" },
  { name: "SQL", color: "#336791", category: ["backend"], icon: "SQL" },
  { name: "Java", color: "#007396", category: ["backend"], icon: "☕" },
  { name: "Git", color: "#f05032", category: ["tools"], icon: "G" },
  { name: "Figma", color: "#a259ff", category: ["tools"], icon: "◈" },
  { name: "Docker", color: "#2496ed", category: ["tools"], icon: "🐳" },
];

const categories: { id: Category; label: string; flag: string }[] = [
  { id: "all", label: "all", flag: "--all" },
  { id: "frontend", label: "frontend", flag: "--frontend" },
  { id: "backend", label: "backend", flag: "--backend" },
  { id: "tools", label: "tools", flag: "--tools" },
];

const FALLBACK_LANGUAGES = [
  "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS",
  "HTML", "CSS", "Node.js", "Firebase",
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function Languages({ data }: { data?: any }) {
  const activeTechStack = data?.techStack?.length > 0 ? data.techStack : DEFAULT_TECHSTACK;

  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const [loadedNames, setLoadedNames] = useState<string[]>([]);

  const [hasMounted, setHasMounted] = useState(false);

  const fetchLanguages = useCallback(async () => {
    try {
      const res = await fetch("/api/languages");
      if (!res.ok) throw new Error();
      const data = await res.json();
      if (Array.isArray(data) && data.every((d: unknown) => typeof d === "string")) {
        setLoadedNames(data);
        return;
      }
    } catch {
      /* fall through */
    }
    setLoadedNames(FALLBACK_LANGUAGES);
  }, []);

  useEffect(() => { 
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHasMounted(true);
    fetchLanguages(); 
  }, [fetchLanguages]);

  if (!hasMounted) return (
    <section id="languages" className="relative min-h-screen flex items-center justify-center">
       <div className="text-xs text-dim font-mono">$ preparing tech stack...</div>
    </section>
  );

  // Merge API languages into stack (flag as loaded from github if found)
  const visibleStack =
    activeCategory === "all"
      ? activeTechStack
      : activeTechStack.filter((t: Tech) => t.category.includes(activeCategory as Exclude<Category, "all">));

  return (
    <section
      id="languages"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 sm:px-8 sm:py-32 overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,212,255,0.04) 0%, transparent 70%)",
        }}
      />

      {/* Section Header */}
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
          03 / tech-stack
        </span>
        <h2
          className="text-4xl sm:text-5xl md:text-6xl font-bold mt-3"
          style={{
            fontFamily: "var(--font-display)",
            letterSpacing: "-0.03em",
          }}
        >
          <span style={{ color: "var(--text-primary)" }}>Languages &amp; </span>
          <span
            style={{
              background: "linear-gradient(135deg, #00ff88, #00d4ff)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Tools.
          </span>
        </h2>
        <p
          className="mt-3 text-sm max-w-sm mx-auto"
          style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}
        >
          ls -la ~/skills/
        </p>
      </motion.div>

      {/* Category filters */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="flex flex-wrap justify-start gap-2 mb-10 w-full max-w-4xl"
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <motion.button
              key={cat.id}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveCategory(cat.id)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm transition-all"
              style={{
                fontFamily: "var(--font-mono)",
                color: isActive ? "var(--accent-green)" : "var(--text-muted)",
                background: isActive
                  ? "rgba(0,255,136,0.1)"
                  : "rgba(255,255,255,0.03)",
                border: isActive
                  ? "1px solid rgba(0,255,136,0.3)"
                  : "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <span style={{ opacity: 0.5 }}>filter</span>
              <span style={{ fontWeight: 600 }}>{cat.flag}</span>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Tech grid */}
      <motion.div
        layout
        className="w-full max-w-4xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6"
      >
        <AnimatePresence mode="popLayout">
          {visibleStack.map((tech: Tech, i: number) => {
            const isHovered = hoveredTech === tech.name;
            const isGithubConfirmed = loadedNames.includes(tech.name);
            return (
              <motion.div
                key={tech.name}
                layout
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.2, delay: i * 0.02 }}
                whileHover={{ y: -6, scale: 1.06 }}
                onHoverStart={() => setHoveredTech(tech.name)}
                onHoverEnd={() => setHoveredTech(null)}
                className="group relative flex flex-col items-center gap-2 p-4 sm:p-5 rounded-xl cursor-pointer transition-all"
                style={{
                  background: isHovered
                    ? `${tech.color}12`
                    : "rgba(15,15,30,0.8)",
                  border: `1px solid ${isHovered ? tech.color + "50" : "rgba(255,255,255,0.06)"}`,
                  boxShadow: isHovered
                    ? `0 0 20px ${tech.color}25, 0 8px 24px rgba(0,0,0,0.3)`
                    : "none",
                }}
              >
                {/* Icon badge */}
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{
                    fontFamily: "var(--font-mono)",
                    background: `${tech.color}18`,
                    color: tech.color,
                    border: `1px solid ${tech.color}30`,
                  }}
                >
                  {tech.icon}
                </div>

                {/* Name */}
                <span
                  className="text-xs text-center leading-tight font-medium"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: isHovered ? tech.color : "var(--text-muted)",
                    transition: "color 0.2s",
                  }}
                >
                  {tech.name}
                </span>

                {/* GitHub confirmed dot */}
                {isGithubConfirmed && (
                  <div
                    className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border"
                    title="Used in GitHub projects"
                    style={{
                      background: "var(--accent-green)",
                      borderColor: "var(--bg-primary)",
                      boxShadow: "0 0 6px var(--accent-green)",
                    }}
                  />
                )}

                {/* Hover bottom line */}
                <motion.div
                  className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full"
                  style={{ background: tech.color }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.2 }}
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Footer note */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-10 text-xs text-left w-full max-w-4xl"
        style={{ fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}
      >
        <span style={{ color: "var(--accent-green)" }}>●</span>
        {" "}= confirmed in GitHub repos &nbsp;|&nbsp; {activeTechStack.length} technologies and counting
      </motion.p>
    </section>
  );
}
