"use client";

import { useRef } from "react";
import { useStory } from "@/lib/useStoryScroll";

interface WordsProps {
  text: string;
  /** "reveal": words slide up once when scrolled into view. "scrub": words light up with scroll. */
  mode?: "reveal" | "scrub";
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  /** Words after this index get the gradient treatment. */
  accentFrom?: number;
  accentTo?: number;
  delay?: number;
}

export default function Words({ text, mode = "reveal", className = "", as: Tag = "div", accentFrom, accentTo, delay = 0 }: WordsProps) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useStory(ref, ({ gsap, root, reduced }) => {
    const items = root.querySelectorAll<HTMLElement>("[data-w]");
    if (reduced) {
      gsap.set(items, { opacity: 1, yPercent: 0 });
      return;
    }
    if (mode === "scrub") {
      gsap.fromTo(
        items,
        { opacity: 0.14 },
        { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: root, start: "top 80%", end: "bottom 45%", scrub: true } }
      );
    } else {
      gsap.fromTo(
        items,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.9, delay, stagger: 0.05, ease: "power4.out", scrollTrigger: { trigger: root, start: "top 88%", once: true } }
      );
    }
  });

  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      {words.map((w, i) => {
        const accent = accentFrom !== undefined && i >= accentFrom && i <= (accentTo ?? Infinity);
        return (
          <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.08em]" aria-hidden="true">
            <span data-w className={`inline-block will-change-transform ${accent ? "grad-text" : ""}`}>
              {w}
              {i < words.length - 1 ? " " : ""}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
