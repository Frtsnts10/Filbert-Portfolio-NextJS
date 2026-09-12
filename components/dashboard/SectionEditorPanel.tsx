"use client";

import { useState } from "react";
import { doc, setDoc } from "firebase/firestore";
import { toast } from "react-hot-toast";
import { Eye, EyeOff } from "lucide-react";

import { db } from "@/lib/firebase/config";
import type { Section } from "@/app/dashboard/actions";
import { HeroEditor } from "./editors/HeroEditor";
import { AboutEditor } from "./editors/AboutEditor";
import { ExperienceEditor } from "./editors/ExperienceEditor";
import { LanguageEditor } from "./editors/LanguageEditor";
import { ContactEditor } from "./editors/ContactEditor";

export type EditableSectionId = "hero" | "about" | "experience" | "language" | "contact";

const SECTION_LABELS: Record<EditableSectionId, string> = {
  hero: "Hero",
  about: "About",
  experience: "Experience",
  language: "Languages",
  contact: "Contact",
};

const EDITORS: Record<EditableSectionId, React.ComponentType<{ sectionData: any; onSave: (sectionId: string, data: any) => void; isLoading: boolean }>> = {
  hero: HeroEditor,
  about: AboutEditor,
  experience: ExperienceEditor,
  language: LanguageEditor,
  contact: ContactEditor,
};

export function SectionEditorPanel({
  sectionId,
  initialSection,
}: {
  sectionId: EditableSectionId;
  initialSection: Section | null;
}) {
  const [section, setSection] = useState(initialSection);
  const [isSaving, setIsSaving] = useState(false);
  const [isTogglingVisibility, setIsTogglingVisibility] = useState(false);

  const isVisible = section?.is_visible ?? true;
  const Editor = EDITORS[sectionId];

  const toggleVisibility = async () => {
    setIsTogglingVisibility(true);
    const newStatus = !isVisible;
    setSection((prev) => (prev ? { ...prev, is_visible: newStatus } : { id: sectionId, is_visible: newStatus }));

    try {
      await setDoc(doc(db, "sections", sectionId), { is_visible: newStatus }, { merge: true });
      toast.success(`${SECTION_LABELS[sectionId]} section is now ${newStatus ? "visible" : "hidden"}`);
    } catch (error) {
      console.error("Failed to update section", error);
      toast.error("Failed to update visibility");
    } finally {
      setIsTogglingVisibility(false);
    }
  };

  const handleSave = async (id: string, data: any) => {
    setIsSaving(true);

    const savePromise = (async () => {
      await setDoc(doc(db, "sections", id), data, { merge: true });
      setSection((prev) => (prev ? { ...prev, ...data } : { id, is_visible: true, ...data }));
    })();

    toast.promise(savePromise, {
      loading: `Saving ${SECTION_LABELS[sectionId]} content...`,
      success: `${SECTION_LABELS[sectionId]} content saved successfully!`,
      error: "Failed to save content",
    });

    try {
      await savePromise;
    } catch (error) {
      console.error("Failed to save section data", error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex justify-between items-center flex-shrink-0 mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--accent-green)]"></span>
          {SECTION_LABELS[sectionId]} Section Content
        </h2>

        <button
          onClick={toggleVisibility}
          disabled={isTogglingVisibility}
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

      <div className="flex-1 overflow-hidden pb-4">
        <Editor sectionData={section} onSave={handleSave} isLoading={isSaving} />
      </div>
    </div>
  );
}
