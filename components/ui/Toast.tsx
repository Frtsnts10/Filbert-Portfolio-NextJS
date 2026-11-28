"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePortfolio } from "@/components/bento/PortfolioProvider";

// Polite live region so screen readers announce "Email copied" and similar feedback.
export default function Toast() {
  const { toast } = usePortfolio();
  return (
    <div className="fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4 pointer-events-none" role="status" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="rounded-xl border border-line-hover bg-surface px-4 py-2.5 text-sm shadow-lg"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
