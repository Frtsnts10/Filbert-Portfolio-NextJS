import { useState, useEffect } from "react";
import { Trash2, Plus, Save } from "lucide-react";
import { DEFAULT_SOCIALS } from "@/components/sections/contact";

interface ContactTabProps {
  sectionData: any;
  onSave: (sectionId: string, data: any) => void;
  isLoading: boolean;
}

export function ContactTab({ sectionData, onSave, isLoading }: ContactTabProps) {
  const [form, setForm] = useState<any>({
    socials: []
  });

  useEffect(() => {
    const fallbackSocials = DEFAULT_SOCIALS.map(s => {
      const { icon, ...rest } = s as any;
      return rest;
    });

    if (sectionData) {
      setForm({
        socials: sectionData.socials?.length > 0 ? sectionData.socials : fallbackSocials
      });
    }
  }, [sectionData]);

  return (
    <div className="bg-black/20 border border-white/5 rounded-2xl p-6 space-y-6">
      <div>
        <label className="block text-sm font-medium text-white/60 mb-4">Contact Links</label>
        <div className="space-y-4">
          {(form.socials || []).map((social: any, idx: number) => (
            <div key={idx} className="flex flex-col sm:flex-row gap-4 p-4 border border-white/5 bg-black/40 rounded-xl relative group">
              <button
                onClick={() => {
                  const newSocials = form.socials.filter((_: any, i: number) => i !== idx);
                  setForm({ ...form, socials: newSocials });
                }}
                className="absolute top-2 right-2 p-2 text-red-400 hover:bg-red-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={16} />
              </button>
              <div className="flex-1 space-y-3">
                <input
                  type="text"
                  value={social.name}
                  placeholder="Platform Name (e.g. GitHub)"
                  onChange={(e) => {
                    const newSocials = [...form.socials];
                    newSocials[idx].name = e.target.value;
                    setForm({ ...form, socials: newSocials });
                  }}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
                />
                <input
                  type="text"
                  value={social.handle}
                  placeholder="Handle (e.g. @username)"
                  onChange={(e) => {
                    const newSocials = [...form.socials];
                    newSocials[idx].handle = e.target.value;
                    setForm({ ...form, socials: newSocials });
                  }}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
                />
                <input
                  type="text"
                  value={social.href}
                  placeholder="URL (e.g. https://...)"
                  onChange={(e) => {
                    const newSocials = [...form.socials];
                    newSocials[idx].href = e.target.value;
                    setForm({ ...form, socials: newSocials });
                  }}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-white/5">
        <button
          onClick={() => {
            const newSocial = { name: "New Link", handle: "@handle", href: "https://", command: "open link", color: "#ffffff", description: "New social link" };
            setForm({ ...form, socials: [...(form.socials || []), newSocial] });
          }}
          className="flex items-center gap-2 text-sm text-[var(--accent-green)] hover:underline"
        >
          <Plus size={16} /> Add Link
        </button>
        <button
          onClick={() => onSave("contact", form)}
          disabled={isLoading}
          className="flex items-center gap-2 px-6 py-2.5 bg-[var(--accent-green)] text-black rounded-lg font-bold hover:bg-[var(--accent-green)]/90 transition-colors disabled:opacity-50"
        >
          <Save size={18} />
          Save Contact
        </button>
      </div>
    </div>
  );
}
