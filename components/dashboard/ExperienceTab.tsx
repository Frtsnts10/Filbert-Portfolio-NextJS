import { useState, useEffect, useRef } from "react";
import { Trash2, Plus, Save } from "lucide-react";
import { Input, TextArea, Select, ListBox, Label } from "@heroui/react";
import { DEFAULT_EXPERIENCES } from "@/components/sections/experience";

interface ExperienceTabProps {
  sectionData: any;
  onSave: (sectionId: string, data: any) => void;
  isLoading: boolean;
}

export function ExperienceTab({ sectionData, onSave, isLoading }: ExperienceTabProps) {
  const [form, setForm] = useState<any>({
    experiences: DEFAULT_EXPERIENCES
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [currentPage]);

  useEffect(() => {
    if (sectionData) {
      setForm({
        experiences: sectionData.experiences?.length > 0 ? sectionData.experiences : DEFAULT_EXPERIENCES
      });
    }
  }, [sectionData]);

  const totalItems = form.experiences?.length || 0;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentExperiences = (form.experiences || []).slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="flex flex-col h-full space-y-6">
      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-6 pr-2 no-scrollbar">
        {currentExperiences.map((exp: any, idx: number) => {
          const actualIdx = startIndex + idx;
          return (
          <div key={actualIdx} className="bg-black/20 border border-white/5 rounded-2xl p-6 space-y-4 relative group">
            <button
              onClick={() => {
                const newExps = form.experiences.filter((_: any, i: number) => i !== actualIdx);
                setForm({ ...form, experiences: newExps });
                if (newExps.length <= startIndex && currentPage > 1) {
                  setCurrentPage(prev => prev - 1);
                }
              }}
              className="absolute top-4 right-4 p-2 text-red-400 hover:bg-red-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 size={16} />
            </button>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="block text-sm font-medium text-white/60 mb-1">Company</Label>
                <Input
                  value={exp.company}
                  onChange={(e) => {
                    const newExps = [...form.experiences];
                    newExps[actualIdx].company = e.target.value;
                    setForm({ ...form, experiences: newExps });
                  }}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)] data-[hover=true]:border-[var(--accent-green)]/50"
                />
              </div>
              <div>
                <Label className="block text-sm font-medium text-white/60 mb-1">Position</Label>
                <Input
                  value={exp.position}
                  onChange={(e) => {
                    const newExps = [...form.experiences];
                    newExps[actualIdx].position = e.target.value;
                    setForm({ ...form, experiences: newExps });
                  }}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)] data-[hover=true]:border-[var(--accent-green)]/50"
                />
              </div>
              <div>
                <Label className="block text-sm font-medium text-white/60 mb-1">Period</Label>
                <Input
                  value={exp.period}
                  onChange={(e) => {
                    const newExps = [...form.experiences];
                    newExps[actualIdx].period = e.target.value;
                    setForm({ ...form, experiences: newExps });
                  }}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)] data-[hover=true]:border-[var(--accent-green)]/50"
                />
              </div>
              <div>
                <Label className="block text-sm font-medium text-white/60 mb-1">Location</Label>
                <Input
                  value={exp.location}
                  onChange={(e) => {
                    const newExps = [...form.experiences];
                    newExps[actualIdx].location = e.target.value;
                    setForm({ ...form, experiences: newExps });
                  }}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)] data-[hover=true]:border-[var(--accent-green)]/50"
                />
              </div>
              <div className="flex flex-col">
                <Label className="block text-sm font-medium text-white/60 mb-1">Type</Label>
                <Select
                  selectedKey={exp.type}
                  onSelectionChange={(key) => {
                    if (!key) return;
                    const newExps = [...form.experiences];
                    newExps[actualIdx].type = key as "Work" | "Internship";
                    setForm({ ...form, experiences: newExps });
                  }}
                  className="w-full"
                >
                  <Select.Trigger className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white text-left data-[hover=true]:border-[var(--accent-green)]/50 data-[focus=true]:border-[var(--accent-green)]">
                    <Select.Value />
                  </Select.Trigger>
                  <Select.Popover className="bg-[#111] border border-white/10 rounded-xl overflow-hidden w-[var(--trigger-width)] min-w-[var(--trigger-width)]">
                    <ListBox className="p-1">
                      <ListBox.Item id="Work" textValue="Work" className="text-white data-[hover=true]:bg-white/10 rounded-lg px-3 py-2">Work</ListBox.Item>
                      <ListBox.Item id="Internship" textValue="Internship" className="text-white data-[hover=true]:bg-white/10 rounded-lg px-3 py-2">Internship</ListBox.Item>
                    </ListBox>
                  </Select.Popover>
                </Select>
              </div>
              <div>
                <Label className="block text-sm font-medium text-white/60 mb-1">Accent Color</Label>
                <Input
                  value={exp.accent}
                  onChange={(e) => {
                    const newExps = [...form.experiences];
                    newExps[actualIdx].accent = e.target.value;
                    setForm({ ...form, experiences: newExps });
                  }}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)] data-[hover=true]:border-[var(--accent-green)]/50"
                />
              </div>
            </div>
            <div>
              <Label className="block text-sm font-medium text-white/60 mb-1">Description</Label>
              <TextArea
                value={exp.description}
                onChange={(e) => {
                  const newExps = [...form.experiences];
                  newExps[actualIdx].description = e.target.value;
                  setForm({ ...form, experiences: newExps });
                }}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)] data-[hover=true]:border-[var(--accent-green)]/50"
                rows={3}
              />
            </div>
          </div>
          );
        })}
      </div>
      
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 py-2 flex-shrink-0">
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
      
      <div className="flex justify-between items-center pt-4 flex-shrink-0 border-t border-white/5">
        <button
          onClick={() => {
            const newExp = {
              id: Math.random().toString(36).substr(2, 5),
              type: "Work", company: "New Company", position: "New Role",
              period: "2025 - Present", location: "Remote", description: "Role description",
              achievements: [], accent: "#00ff88", branch: "main"
            };
            setForm({ ...form, experiences: [...(form.experiences || []), newExp] });
            setCurrentPage(Math.ceil((totalItems + 1) / itemsPerPage));
          }}
          className="flex items-center gap-2 text-sm text-[var(--accent-green)] hover:underline"
        >
          <Plus size={16} /> Add Experience
        </button>

        <button
          onClick={() => onSave("experience", form)}
          disabled={isLoading}
          className="flex items-center gap-2 px-6 py-2.5 bg-[var(--accent-green)] text-black rounded-lg font-bold hover:bg-[var(--accent-green)]/90 transition-colors disabled:opacity-50"
        >
          <Save size={18} />
          Save Experience
        </button>
      </div>
    </div>
  );
}
