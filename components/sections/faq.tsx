"use client";

import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import Chapter from "@/components/ui/Chapter";
import Label from "@/components/ui/Label";
import Words from "@/components/ui/Words";
import { useStory } from "@/lib/useStoryScroll";

const FAQS = [
  {
    q: "What do you focus on in your code?",
    a: "Readable, well-structured code with clear architecture, so a project stays easy to extend and hand over.",
  },
  {
    q: "Will the site feel fast and smooth?",
    a: "Performance and UI transitions are part of the build, not an afterthought: lean bundles, optimized assets and deliberate motion.",
  },
  {
    q: "Which kinds of projects do you take on?",
    a: "Landing pages, full-stack web products (SaaS and e-commerce) and cross-platform mobile apps.",
  },
  {
    q: "How do we start?",
    a: "Send a short message about what you want to build. We agree on scope first, then I propose a plan and timeline.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const listRef = useRef<HTMLDivElement>(null);

  useStory(listRef, ({ gsap, root, reduced }) => {
    if (reduced) return;
    gsap.fromTo(
      root.querySelectorAll("[data-item]"),
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 80%", once: true } }
    );
  });

  return (
    <Chapter id="faq" scene={7} className="px-6 py-28 sm:px-10 lg:px-16">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Label index={8}>Why me</Label>
          <Words as="h2" text="Why work with me." accentFrom={2} className="mt-4 text-4xl sm:text-6xl font-bold" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            The short answers to what clients ask before we start.
          </p>
        </div>

        <div ref={listRef} className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} data-item className="glass !rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 cursor-pointer"
                >
                  <span className="font-medium">{f.q}</span>
                  <ChevronDown size={18} className="flex-shrink-0 transition-transform" style={{ transform: isOpen ? "rotate(180deg)" : "none", color: "var(--accent-cyan)" }} />
                </button>
                <div id={`faq-${i}`} hidden={!isOpen} className="px-6 pb-5 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {f.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Chapter>
  );
}
