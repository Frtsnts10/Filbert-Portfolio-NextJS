"use client";

import { useRef } from "react";
import Image from "next/image";
import { Download } from "lucide-react";
import Chapter from "@/components/ui/Chapter";
import Label from "@/components/ui/Label";
import Tilt from "@/components/ui/Tilt";
import Words from "@/components/ui/Words";
import { useStory } from "@/lib/useStoryScroll";
import { SITE } from "@/lib/site";

const STATEMENT =
  "Passionate Front-End Developer and Software Engineer. Currently working as a freelancer and part-time software engineer. I specialize in creating seamless user experiences while bridging technical and creative solutions.";

const STATS = [
  { label: "Years of experience", value: 4, suffix: "+" },
  { label: "Projects shipped", value: 20, suffix: "+" },
  { label: "Technologies", value: 15, suffix: "+" },
];

const CHAPTERS = [
  {
    title: "Education",
    kicker: "Academic background",
    rows: [
      ["University", "Tarumanagara University"],
      ["Major", "Information Technology"],
      ["Status", "Graduated"],
    ],
    body: "Strong grounding in programming, system design, and collaborative problem-solving.",
  },
  {
    title: "Passion",
    kicker: "What drives me",
    rows: [
      ["Focus", "Interactive web experiences"],
      ["Love", "Modern frameworks & beautiful UIs"],
      ["Goal", "Push creative boundaries"],
    ],
    body: "I thrive on creating solutions that matter and bringing ideas to life through code.",
  },
  {
    title: "Approach",
    kicker: "Engineering philosophy",
    rows: [
      ["Code", "Clean & maintainable"],
      ["Design", "Beautiful & functional"],
      ["Process", "Iterative & collaborative"],
    ],
    body: "Every project is an opportunity to learn, grow, and deliver real value.",
  },
];

export default function AboutMe() {
  const rootRef = useRef<HTMLDivElement>(null);

  useStory(rootRef, ({ gsap, root, reduced }) => {
    const nums = root.querySelectorAll<HTMLElement>("[data-count]");
    nums.forEach((el) => {
      const end = Number(el.dataset.count);
      if (reduced) {
        el.textContent = String(end);
        return;
      }
      const o = { v: 0 };
      gsap.to(o, {
        v: end,
        duration: 1.6,
        ease: "power2.out",
        onUpdate: () => (el.textContent = String(Math.round(o.v))),
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    });
    if (reduced) return;
    gsap.utils.toArray<HTMLElement>("[data-panel]").forEach((panel) => {
      gsap.fromTo(
        panel,
        { x: 90, opacity: 0, rotateY: -8 },
        { x: 0, opacity: 1, rotateY: 0, ease: "power3.out", duration: 1, scrollTrigger: { trigger: panel, start: "top 85%", once: true } }
      );
    });
  });

  return (
    <Chapter id="about" scene={1} className="px-6 py-28 sm:px-10 lg:px-16">
      <div ref={rootRef} className="max-w-6xl mx-auto grid lg:grid-cols-[1.05fr_1fr] gap-14 lg:gap-20">
        {/* Sticky story */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Label index={2}>About</Label>
          <Words
            as="h2"
            mode="scrub"
            text={STATEMENT}
            className="mt-6 text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.25] font-semibold"
          />

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Tilt max={10}>
              <div className="glass !rounded-3xl p-2 w-40 sm:w-48">
                <Image
                  src="/assets/user1.jpg"
                  alt="Portrait of F-Root"
                  width={384}
                  height={384}
                  className="rounded-[1.25rem] object-cover w-full aspect-square"
                  priority={false}
                />
              </div>
            </Tilt>
            <div>
              <div className="text-xl font-semibold">F-Root</div>
              <div className="text-sm" style={{ color: "var(--accent-cyan)", fontFamily: "var(--font-mono)" }}>
                Full-Stack Developer
              </div>
              <div className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                Jakarta, Indonesia
              </div>
              <div
                className="mt-3 inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full"
                style={{ fontFamily: "var(--font-mono)", background: "rgba(34,211,238,0.08)", border: "1px solid rgba(34,211,238,0.25)", color: "var(--accent-cyan)" }}
              >
                <span className="w-2 h-2 rounded-full" style={{ background: "#22d3ee", animation: "pulse-ring 1.6s infinite" }} />
                Available for opportunities
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3 max-w-md">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="text-4xl sm:text-5xl font-bold grad-text leading-none" style={{ letterSpacing: "-0.03em" }}>
                  <span data-count={s.value}>{s.value}</span>
                  {s.suffix}
                </div>
                <div className="mt-2 text-[11px] leading-snug" style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          <a
            href={SITE.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="glass mt-10 inline-flex items-center gap-2 px-5 py-3 !rounded-xl text-sm font-semibold transition-transform hover:scale-[1.03]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            <Download size={15} /> Download Resume
          </a>
        </div>

        {/* Chapters */}
        <div className="flex flex-col gap-8 lg:pt-24 [perspective:1200px]">
          {CHAPTERS.map((c, i) => (
            <article key={c.title} data-panel className="glass p-8 sm:p-10">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-3xl sm:text-4xl font-bold" style={{ letterSpacing: "-0.02em" }}>
                  {c.title}
                </h3>
                <span className="text-xs" style={{ fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {String(i + 1).padStart(2, "0")}/03
                </span>
              </div>
              <p className="mt-1 text-xs uppercase tracking-[0.14em]" style={{ color: "var(--accent-violet)", fontFamily: "var(--font-mono)" }}>
                {c.kicker}
              </p>
              <dl className="mt-6 divide-y" style={{ borderColor: "var(--border-dim)" }}>
                {c.rows.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 py-3" style={{ borderColor: "var(--border-dim)" }}>
                    <dt className="text-sm" style={{ color: "var(--text-muted)" }}>
                      {k}
                    </dt>
                    <dd className="text-sm font-medium text-right">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {c.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </Chapter>
  );
}
