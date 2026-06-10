import { useState, useEffect } from "react";
import { Save } from "lucide-react";

interface AboutTabProps {
  sectionData: any;
  onSave: (sectionId: string, data: any) => void;
  isLoading: boolean;
}

export function AboutTab({ sectionData, onSave, isLoading }: AboutTabProps) {
  const [form, setForm] = useState<any>({
    name: "Filbert",
    title: "Full-Stack Developer",
    location: "📍 Jakarta, Indonesia",
    bio: "Passionate Front-End Developer and Software Engineer."
  });

  useEffect(() => {
    if (sectionData) {
      setForm({
        name: sectionData.name || "Filbert",
        title: sectionData.title || "Full-Stack Developer",
        location: sectionData.location || "📍 Jakarta, Indonesia",
        bio: sectionData.bio || "Passionate Front-End Developer and Software Engineer."
      });
    }
  }, [sectionData]);

  return (
    <div className="bg-black/20 border border-white/5 rounded-2xl p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-white/60 mb-2">Display Name</label>
          <input
            type="text"
            value={form.name || ""}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-white/60 mb-2">Job Title</label>
          <input
            type="text"
            value={form.title || ""}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-white/60 mb-2">Location</label>
          <input
            type="text"
            value={form.location || ""}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-white/60 mb-2">Long Bio</label>
          <textarea
            value={form.bio || ""}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            rows={4}
            className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
          />
        </div>
      </div>

      <div className="pt-4 border-t border-white/5 flex justify-end">
        <button
          onClick={() => onSave("about", form)}
          disabled={isLoading}
          className="flex items-center gap-2 px-6 py-2.5 bg-[var(--accent-green)] text-black rounded-lg font-bold hover:bg-[var(--accent-green)]/90 transition-colors disabled:opacity-50"
        >
          <Save size={18} />
          Save About Content
        </button>
      </div>
    </div>
  );
}
