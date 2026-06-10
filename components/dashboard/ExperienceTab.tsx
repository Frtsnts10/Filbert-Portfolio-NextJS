import { useState, useEffect } from "react";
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

  useEffect(() => {
    if (sectionData) {
      setForm({
        experiences: sectionData.experiences?.length > 0 ? sectionData.experiences : DEFAULT_EXPERIENCES
      });
    }
  }, [sectionData]);

  return (
    <div className="space-y-6">
      {(form.experiences || []).map((exp: any, idx: number) => (
        <div key={idx} className="bg-black/20 border border-white/5 rounded-2xl p-6 space-y-4 relative group">
          <button
            onClick={() => {
              const newExps = form.experiences.filter((_: any, i: number) => i !== idx);
              setForm({ ...form, experiences: newExps });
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
                  newExps[idx].company = e.target.value;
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
                  newExps[idx].position = e.target.value;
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
                  newExps[idx].period = e.target.value;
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
                  newExps[idx].location = e.target.value;
                  setForm({ ...form, experiences: newExps });
                }}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)] data-[hover=true]:border-[var(--accent-green)]/50"
              />
            </div>
            <div className="flex flex-col">
              <Label className="block text-sm font-medium text-white/60 mb-1">Type</Label>
              <Select
                selectedKeys={new Set([exp.type])}
                onSelectionChange={(keys) => {
                  const newExps = [...form.experiences];
                  newExps[idx].type = Array.from(keys)[0] as "Work" | "Internship";
                  setForm({ ...form, experiences: newExps });
                }}
                className="w-full"
              >
                <Select.Trigger className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white data-[hover=true]:border-[var(--accent-green)]/50 data-[focus=true]:border-[var(--accent-green)]">
                  <Select.Value />
                </Select.Trigger>
                <Select.Popover className="bg-[#111] border border-white/10 rounded-xl overflow-hidden">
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
                  newExps[idx].accent = e.target.value;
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
                newExps[idx].description = e.target.value;
                setForm({ ...form, experiences: newExps });
              }}
              className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)] data-[hover=true]:border-[var(--accent-green)]/50"
              rows={3}
            />
          </div>
        </div>
      ))}
      
      <div className="flex justify-between items-center pt-4">
        <button
          onClick={() => {
            const newExp = {
              id: Math.random().toString(36).substr(2, 5),
              type: "Work", company: "New Company", position: "New Role",
              period: "2025 - Present", location: "Remote", description: "Role description",
              achievements: [], accent: "#00ff88", branch: "main"
            };
            setForm({ ...form, experiences: [...(form.experiences || []), newExp] });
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
