"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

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

  return (
    <section id="faq" className="relative flex flex-col items-center px-6 py-24 sm:px-10 sm:py-32">
      <div className="w-full max-w-3xl">
        <div className="mb-10 text-center">
          <span className="badge-terminal inline-block mb-3">why me</span>
          <h2
            className="text-4xl sm:text-5xl font-bold mt-3"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.03em" }}
          >
            Why work <span className="grad-text">with me.</span>
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass !rounded-2xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 cursor-pointer"
                >
                  <span className="font-medium">{f.q}</span>
                  <ChevronDown
                    size={18}
                    className="flex-shrink-0 transition-transform"
                    style={{ transform: isOpen ? "rotate(180deg)" : "none", color: "var(--accent-cyan)" }}
                  />
                </button>
                <div
                  id={`faq-${i}`}
                  hidden={!isOpen}
                  className="px-6 pb-5 text-sm leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {f.a}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
