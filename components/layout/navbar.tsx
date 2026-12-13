"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, animate } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "about", id: "about" },
  { name: "experience", id: "experience" },
  { name: "stack", id: "languages" },
  { name: "projects", id: "projects" },
  { name: "contact", id: "contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    // Offset by 80px to clear the sticky navbar
    const targetY = target.getBoundingClientRect().top + window.scrollY - 80;
    const startY = window.scrollY;
    animate(startY, targetY, {
      duration: 0.9,
      ease: "easeInOut",
      onUpdate: (latest) => window.scrollTo(0, latest),
    });
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);

          // Determine active section
          const sections = navLinks.map((l) => document.getElementById(l.id));
          const scrollY = window.scrollY + 120;

          for (let i = sections.length - 1; i >= 0; i--) {
            const section = sections[i];
            if (section && section.offsetTop <= scrollY) {
              setActiveSection(navLinks[i].id);
              break;
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50"
    >
      <div className="max-w-6xl mx-auto px-4 pt-4">
        <div
          className="flex items-center justify-between px-4 py-2.5 rounded-xl transition-all duration-300"
          style={{
            background: scrolled
              ? "rgba(8, 8, 16, 0.92)"
              : "rgba(8, 8, 16, 0.6)",
            border: "1px solid rgba(0, 255, 136, 0.12)",
            backdropFilter: "blur(16px)",
            boxShadow: scrolled
              ? "0 4px 32px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(0, 255, 136, 0.06)"
              : "none",
          }}
        >
          {/* Logo */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 cursor-pointer"
            aria-label="Go to top"
          >
            <span
              className="text-xs hidden sm:block"
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--text-muted)",
              }}
            >
              $
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--accent-green)",
                fontWeight: 700,
                fontSize: "1rem",
                letterSpacing: "-0.01em",
              }}
            >
              f-root
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--accent-cyan)",
                fontSize: "0.875rem",
              }}
              className="hidden sm:block"
            >
              --portfolio
            </span>
          </motion.button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <motion.button
                  key={link.id}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => scrollToSection(link.id)}
                  className="relative px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: isActive ? "var(--accent-green)" : "var(--text-muted)",
                    background: isActive
                      ? "rgba(0, 255, 136, 0.08)"
                      : "transparent",
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-lg"
                      style={{
                        background: "rgba(0, 255, 136, 0.08)",
                        border: "1px solid rgba(0, 255, 136, 0.2)",
                      }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">
                    <span style={{ color: "var(--accent-green)", opacity: 0.5 }}>
                      ./
                    </span>
                    {link.name}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 rounded-lg transition-colors"
            style={{
              color: "var(--text-muted)",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="mt-2 rounded-xl overflow-hidden"
              style={{
                background: "rgba(8, 8, 16, 0.96)",
                border: "1px solid rgba(0, 255, 136, 0.12)",
                backdropFilter: "blur(16px)",
              }}
            >
              <div className="p-3 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => {
                      scrollToSection(link.id);
                      setMobileMenuOpen(false);
                    }}
                    className="text-left px-4 py-2.5 rounded-lg transition-colors text-sm"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--text-muted)",
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLButtonElement).style.color =
                        "var(--accent-green)";
                      (e.target as HTMLButtonElement).style.background =
                        "rgba(0,255,136,0.06)";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLButtonElement).style.color =
                        "var(--text-muted)";
                      (e.target as HTMLButtonElement).style.background = "";
                    }}
                  >
                    <span style={{ color: "var(--accent-green)", opacity: 0.5 }}>
                      ~/
                    </span>
                    {link.name}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
