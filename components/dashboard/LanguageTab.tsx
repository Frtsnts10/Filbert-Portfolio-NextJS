import { useState, useEffect } from "react";
import { Trash2, Plus, Save } from "lucide-react";
import { Input, Select, ListBox, Label } from "@heroui/react";
import { DEFAULT_TECHSTACK } from "@/components/sections/language";

interface LanguageTabProps {
  sectionData: any;
  onSave: (sectionId: string, data: any) => void;
  isLoading: boolean;
}

export function LanguageTab({ sectionData, onSave, isLoading }: LanguageTabProps) {
  const [form, setForm] = useState<any>({
    techStack: DEFAULT_TECHSTACK
  });

  useEffect(() => {
    if (sectionData) {
      setForm({
        techStack: sectionData.techStack?.length > 0 ? sectionData.techStack : DEFAULT_TECHSTACK
      });
    }
  }, [sectionData]);

  return (
    <div className="space-y-6">
      {(form.techStack || []).map((tech: any, idx: number) => (
        <div key={idx} className="bg-black/20 border border-white/5 rounded-2xl p-6 space-y-4 relative group">
          <button
            onClick={() => {
              const newTech = form.techStack.filter((_: any, i: number) => i !== idx);
              setForm({ ...form, techStack: newTech });
            }}
            className="absolute top-4 right-4 p-2 text-red-400 hover:bg-red-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Trash2 size={16} />
          </button>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="block text-sm font-medium text-white/60 mb-1">Name</Label>
              <Input
                value={tech.name}
                onChange={(e) => {
                  const newTech = [...form.techStack];
                  newTech[idx].name = e.target.value;
                  setForm({ ...form, techStack: newTech });
                }}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)] data-[hover=true]:border-[var(--accent-green)]/50"
              />
            </div>
            <div>
              <Label className="block text-sm font-medium text-white/60 mb-1">Icon Text</Label>
              <Input
                value={tech.icon}
                onChange={(e) => {
                  const newTech = [...form.techStack];
                  newTech[idx].icon = e.target.value;
                  setForm({ ...form, techStack: newTech });
                }}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)] data-[hover=true]:border-[var(--accent-green)]/50"
              />
            </div>
            <div>
              <Label className="block text-sm font-medium text-white/60 mb-1">Accent Color</Label>
              <Input
                value={tech.color}
                onChange={(e) => {
                  const newTech = [...form.techStack];
                  newTech[idx].color = e.target.value;
                  setForm({ ...form, techStack: newTech });
                }}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)] data-[hover=true]:border-[var(--accent-green)]/50"
              />
            </div>
            <div className="flex flex-col">
              <Label className="block text-sm font-medium text-white/60 mb-1">Categories</Label>
              <Select
                selectionMode="multiple"
                selectedKeys={new Set(tech.category)}
                onSelectionChange={(keys) => {
                  const newTech = [...form.techStack];
                  newTech[idx].category = Array.from(keys) as string[];
                  setForm({ ...form, techStack: newTech });
                }}
                className="w-full"
              >
                <Select.Trigger className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white data-[hover=true]:border-[var(--accent-green)]/50 data-[focus=true]:border-[var(--accent-green)]">
                  <Select.Value />
                </Select.Trigger>
                <Select.Popover className="bg-[#111] border border-white/10 rounded-xl overflow-hidden">
                  <ListBox selectionMode="multiple" className="p-1">
                    <ListBox.Item id="frontend" textValue="Frontend" className="text-white data-[hover=true]:bg-white/10 rounded-lg px-3 py-2">Frontend</ListBox.Item>
                    <ListBox.Item id="backend" textValue="Backend" className="text-white data-[hover=true]:bg-white/10 rounded-lg px-3 py-2">Backend</ListBox.Item>
                    <ListBox.Item id="tools" textValue="Tools" className="text-white data-[hover=true]:bg-white/10 rounded-lg px-3 py-2">Tools</ListBox.Item>
                  </ListBox>
                </Select.Popover>
              </Select>
            </div>
          </div>
        </div>
      ))}
      
      <div className="flex justify-between items-center pt-4">
        <button
          onClick={() => {
            const newTech = { name: "New Tech", icon: "SiNew", color: "#ffffff", category: ["frontend"] };
            setForm({ ...form, techStack: [...(form.techStack || []), newTech] });
          }}
          className="flex items-center gap-2 text-sm text-[var(--accent-green)] hover:underline"
        >
          <Plus size={16} /> Add Technology
        </button>

        <button
          onClick={() => onSave("language", form)}
          disabled={isLoading}
          className="flex items-center gap-2 px-6 py-2.5 bg-[var(--accent-green)] text-black rounded-lg font-bold hover:bg-[var(--accent-green)]/90 transition-colors disabled:opacity-50"
        >
          <Save size={18} />
          Save Languages
        </button>
      </div>
    </div>
  );
}
