import { useState, useEffect } from "react";
import { Trash2, Plus, Save } from "lucide-react";
import { DEFAULT_SOCIALS } from "@/components/sections/contact";

interface ContactTabProps {
  sectionData: any;
  onSave: (sectionId: string, data: any) => void;
  isLoading: boolean;
}

export function ContactTab({ sectionData, onSave, isLoading }: ContactTabProps) {
  const fallbackSocials = DEFAULT_SOCIALS.map(s => {
    const { icon, ...rest } = s as any;
    return rest;
  });

  const [form, setForm] = useState<any>({
    socials: fallbackSocials,
    badge: "06 / contact",
    titleStart: "Get In ",
    titleHighlight: "Touch.",
    description: "I'm always open to interesting projects and collaborations.",
    terminalTitle: "~/f-root/contact — reach-out",
    terminalLine1: "Choose how you'd like to connect",
    terminalLine2: "All channels are monitored regularly"
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  useEffect(() => {
    if (sectionData && Object.keys(sectionData).length > 0) {
      setForm((prev: any) => ({
        ...prev,
        ...sectionData,
        socials: sectionData.socials?.length > 0 ? sectionData.socials : fallbackSocials
      }));
    } else {
      setForm((prev: any) => ({
        ...prev,
        socials: fallbackSocials,
        badge: "06 / contact",
        titleStart: "Get In ",
        titleHighlight: "Touch.",
        description: "I'm always open to interesting projects and collaborations.",
        terminalTitle: "~/f-root/contact — reach-out",
        terminalLine1: "Choose how you'd like to connect",
        terminalLine2: "All channels are monitored regularly"
      }));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps -- fallbackSocials is derived from a stable import constant and never changes
  }, [sectionData]);

  const totalItems = form.socials?.length || 0;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentSocials = (form.socials || []).slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="flex-1 overflow-y-auto pr-2 no-scrollbar">
        <div className="bg-black/20 border border-white/5 rounded-2xl p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-white/60 mb-4">Section Headers</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <input
                type="text"
                value={form.badge || ""}
                placeholder="Badge (e.g. 06 / contact)"
                onChange={(e) => setForm({ ...form, badge: e.target.value })}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
              />
              <input
                type="text"
                value={form.titleStart || ""}
                placeholder="Title Start (e.g. Get In )"
                onChange={(e) => setForm({ ...form, titleStart: e.target.value })}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
              />
              <input
                type="text"
                value={form.titleHighlight || ""}
                placeholder="Title Highlight (e.g. Touch.)"
                onChange={(e) => setForm({ ...form, titleHighlight: e.target.value })}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
              />
              <input
                type="text"
                value={form.description || ""}
                placeholder="Description"
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
              />
            </div>

            <label className="block text-sm font-medium text-white/60 mb-4">Terminal Header</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <input
                type="text"
                value={form.terminalTitle || ""}
                placeholder="Terminal Title (e.g. ~/f-root/contact — reach-out)"
                onChange={(e) => setForm({ ...form, terminalTitle: e.target.value })}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
              />
              <input
                type="text"
                value={form.terminalLine1 || ""}
                placeholder="Terminal Line 1"
                onChange={(e) => setForm({ ...form, terminalLine1: e.target.value })}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
              />
              <input
                type="text"
                value={form.terminalLine2 || ""}
                placeholder="Terminal Line 2"
                onChange={(e) => setForm({ ...form, terminalLine2: e.target.value })}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
              />
            </div>

        <label className="block text-sm font-medium text-white/60 mb-4">Contact Links</label>
        <div className="space-y-4">
          {currentSocials.map((social: any, idx: number) => {
            const actualIdx = startIndex + idx;
            return (
            <div key={actualIdx} className="flex flex-col sm:flex-row gap-4 p-4 border border-white/5 bg-black/40 rounded-xl relative group">
              <button
                onClick={() => {
                  const newSocials = form.socials.filter((_: any, i: number) => i !== actualIdx);
                  setForm({ ...form, socials: newSocials });
                  if (newSocials.length <= startIndex && currentPage > 1) {
                    setCurrentPage(prev => prev - 1);
                  }
                }}
                className="absolute top-2 right-2 p-2 text-red-400 hover:bg-red-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={16} />
              </button>
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  type="text"
                  value={social.name}
                  placeholder="Platform Name (e.g. GitHub)"
                  onChange={(e) => {
                    const newSocials = [...form.socials];
                    newSocials[actualIdx].name = e.target.value;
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
                    newSocials[actualIdx].handle = e.target.value;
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
                    newSocials[actualIdx].href = e.target.value;
                    setForm({ ...form, socials: newSocials });
                  }}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
                />
              </div>
            </div>
            );
          })}
        </div>
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 py-2">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded-md bg-white/5 hover:bg-white/10 disabled:opacity-30 transition-colors text-sm"
          >
            Previous
          </button>
          <span className="text-sm text-white/50">Page {currentPage} of {totalPages}</span>
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 rounded-md bg-white/5 hover:bg-white/10 disabled:opacity-30 transition-colors text-sm"
          >
            Next
          </button>
        </div>
      )}

      <div className="flex justify-between items-center pt-4 border-t border-white/5">
        <button
          onClick={() => {
            const newSocial = { name: "New Link", handle: "@handle", href: "https://", command: "open link", color: "#ffffff", description: "New social link" };
            setForm({ ...form, socials: [...(form.socials || []), newSocial] });
            setCurrentPage(Math.ceil((totalItems + 1) / itemsPerPage));
          }}
          className="flex items-center gap-2 text-sm text-[var(--accent-green)] hover:underline"
        >
          <Plus size={16} /> Add Link
        </button>
      </div>
      </div>
      </div>

      <div className="flex-shrink-0 flex justify-end">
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
