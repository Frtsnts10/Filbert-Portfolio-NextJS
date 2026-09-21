"use client";

import { useState } from "react";
import { doc, setDoc } from "firebase/firestore";
import { toast } from "react-hot-toast";
import { Eye, EyeOff } from "lucide-react";

import { db } from "@/lib/firebase/config";
import type { Section } from "@/app/dashboard/actions";

export function ProgressPanel({ initialSection }: { initialSection: Section | null }) {
  const [section, setSection] = useState(initialSection);
  const [isToggling, setIsToggling] = useState(false);

  const isVisible = section?.is_visible ?? true;

  const toggleVisibility = async () => {
    setIsToggling(true);
    const newStatus = !isVisible;
    setSection((prev) => (prev ? { ...prev, is_visible: newStatus } : { id: "progress", is_visible: newStatus }));

    try {
      await setDoc(doc(db, "sections", "progress"), { is_visible: newStatus }, { merge: true });
      toast.success(`Progress section is now ${newStatus ? "visible" : "hidden"}`);
    } catch (error) {
      console.error("Failed to update section", error);
      toast.error("Failed to update visibility");
      setSection((prev) => (prev ? { ...prev, is_visible: !newStatus } : { id: "progress", is_visible: !newStatus }));
    } finally {
      setIsToggling(false);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex justify-between items-center flex-shrink-0 mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--accent-green)]"></span>
          Progress Section
        </h2>

        <button
          onClick={toggleVisibility}
          disabled={isToggling}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            isVisible
              ? "bg-[var(--accent-green)]/10 text-[var(--accent-green)] border border-[var(--accent-green)]/20 shadow-[0_0_15px_rgba(46,213,115,0.1)]"
              : "bg-white/5 text-white/40 border border-white/10 hover:bg-white/10 hover:text-white"
          }`}
        >
          {isVisible ? <Eye size={16} /> : <EyeOff size={16} />}
          {isVisible ? "Section Visible" : "Section Hidden"}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="bg-black/20 border border-white/5 rounded-2xl p-6">
          <p className="text-sm text-white/60 leading-relaxed">
            This section pulls live data directly from GitHub in the visitor&apos;s browser (open pull requests and
            issues on your repos from the last 90 days) — there&apos;s no content to edit here. Use the toggle above
            to show or hide the whole section on your homepage.
          </p>
        </div>
      </div>
    </div>
  );
}
