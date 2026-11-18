"use client";

import { useEffect, useState } from "react";
import Chapter from "@/components/ui/Chapter";
import Label from "@/components/ui/Label";
import Marquee from "@/components/ui/Marquee";
import Words from "@/components/ui/Words";

type Category = "all" | "frontend" | "backend" | "tools";

interface Tech {
  name: string;
  color: string;
  category: Category[];
  icon: string;
}

const TECHSTACK: Tech[] = [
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

const FALLBACK_LANGUAGES = [
  "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS",
  "HTML", "CSS", "Node.js", "Firebase",
];

 
function Chip({ t }: { t: Tech }) {
  return (
    <span className="glass !rounded-2xl inline-flex items-center gap-3 px-5 py-3.5 whitespace-nowrap">
      <span className="w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-bold" style={{ background: `${t.color}22`, color: t.color, fontFamily: "var(--font-mono)" }}>
        {t.icon}
      </span>
      <span className="text-sm font-medium">{t.name}</span>
    </span>
  );
}

export default function Languages() {
  const [seen, setSeen] = useState<string[]>(FALLBACK_LANGUAGES);

  // Languages detected across the GitHub repos; falls back to a static list if the API is unavailable.
  useEffect(() => {
    let cancelled = false;
    fetch("/api/languages")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        if (!cancelled && Array.isArray(data) && data.length && data.every((d: unknown) => typeof d === "string")) setSeen(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const top = TECHSTACK.filter((t) => t.category.includes("frontend"));
  const bottom = TECHSTACK.filter((t) => !t.category.includes("frontend"));

  return (
    <Chapter id="languages" scene={5} className="py-28">
      <div className="px-6 sm:px-10 lg:px-16 max-w-6xl mx-auto mb-14 text-center">
        <Label index={6}>Tech stack</Label>
        <Words as="h2" text="Tools I build with." accentFrom={2} className="mt-4 text-4xl sm:text-6xl font-bold" />
      </div>

      <div className="space-y-4">
        <Marquee duration={46}>
          {top.map((t) => (
            <Chip key={t.name} t={t} />
          ))}
        </Marquee>
        <Marquee reverse duration={52}>
          {bottom.map((t) => (
            <Chip key={t.name} t={t} />
          ))}
        </Marquee>
      </div>

      <div className="px-6 sm:px-10 mt-14 text-center">
        <p className="text-xs uppercase tracking-[0.14em] mb-5" style={{ fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
          Seen across my repositories
        </p>
        <div className="flex flex-wrap justify-center gap-2.5 max-w-3xl mx-auto">
          {seen.map((n) => (
            <span key={n} className="text-xs px-3 py-1.5 rounded-full" style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)", border: "1px solid var(--border-dim)" }}>
              {n}
            </span>
          ))}
        </div>
      </div>
    </Chapter>
  );
}
