import { useState, useEffect, useRef } from "react";
import { Trash2, Plus, Save } from "lucide-react";
import { Input, Select, ListBox, Label } from "@heroui/react";
import { DEFAULT_TECHSTACK } from "@/components/sections/language";

interface LanguageTabProps {
  sectionData: any;
  onSave: (sectionId: string, data: any) => void;
  isLoading: boolean;
}

export function LanguageTab({ sectionData, onSave, isLoading }: LanguageTabProps) {
  const [form, setForm] = useState<{ techStack: any[] }>({
    techStack: DEFAULT_TECHSTACK
  });
  const [openDropdownIdx, setOpenDropdownIdx] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [currentPage]);

  useEffect(() => {
    if (sectionData) {
      setForm(prev => ({
        ...prev,
        techStack: sectionData.techStack?.length > 0 ? sectionData.techStack : DEFAULT_TECHSTACK
      }));
    }
  }, [sectionData]);

  const totalItems = form.techStack?.length || 0;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentTechStack = (form.techStack || []).slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="flex flex-col h-full space-y-6">
      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-6 pr-2 no-scrollbar">
      {currentTechStack.map((tech: any, idx: number) => {
        const actualIdx = startIndex + idx;
        return (
        <div key={actualIdx} className="bg-black/20 border border-white/5 rounded-2xl p-6 space-y-4 relative group">
          <button
            onClick={() => {
              const newTech = form.techStack.filter((_: any, i: number) => i !== actualIdx);
              setForm({ ...form, techStack: newTech });
              if (newTech.length <= startIndex && currentPage > 1) {
                setCurrentPage(prev => prev - 1);
              }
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
                  newTech[actualIdx].name = e.target.value;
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
                  newTech[actualIdx].icon = e.target.value;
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
                  newTech[actualIdx].color = e.target.value;
                  setForm({ ...form, techStack: newTech });
                }}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)] data-[hover=true]:border-[var(--accent-green)]/50"
              />
            </div>
            <div className="flex flex-col">
              <Label className="block text-sm font-medium text-white/60 mb-1">Categories</Label>
              <div className="relative w-full">
                <button
                  type="button"
                  onClick={() => setOpenDropdownIdx(openDropdownIdx === actualIdx ? null : actualIdx)}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white text-left hover:border-[var(--accent-green)]/50 focus:outline-none focus:border-[var(--accent-green)] flex items-center h-[38px] transition-colors"
                >
                  {tech.category && tech.category.length > 0
                    ? <span className="truncate">{tech.category.map((c: string) => c.charAt(0).toUpperCase() + c.slice(1)).join(", ")}</span>
                    : <span className="text-white/40 truncate">Select items</span>}
                </button>
                
                {openDropdownIdx === actualIdx && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setOpenDropdownIdx(null)} 
                    />
                    <div className="absolute z-50 w-full mt-2 bg-[#111] border border-white/10 rounded-xl overflow-hidden shadow-2xl">
                      <ListBox 
                        selectionMode="multiple" 
                        selectedKeys={new Set(tech.category)}
                        onSelectionChange={(keys: any) => {
                          const newTech = [...form.techStack];
                          if (keys === "all") {
                            newTech[actualIdx].category = ["frontend", "backend", "tools"];
                          } else {
                            newTech[actualIdx].category = Array.from(keys as Set<string>);
                          }
                          setForm({ ...form, techStack: newTech });
                        }}
                        className="p-1"
                      >
                        <ListBox.Item id="frontend" textValue="Frontend" className="text-white hover:bg-white/10 rounded-lg px-3 py-2 flex items-center justify-between cursor-pointer">
                          {({ isSelected }) => (
                            <>
                              <span>Frontend</span>
                              {isSelected && <span className="text-[var(--accent-green)] text-xs">✓</span>}
                            </>
                          )}
                        </ListBox.Item>
                        <ListBox.Item id="backend" textValue="Backend" className="text-white hover:bg-white/10 rounded-lg px-3 py-2 flex items-center justify-between cursor-pointer">
                          {({ isSelected }) => (
                            <>
                              <span>Backend</span>
                              {isSelected && <span className="text-[var(--accent-green)] text-xs">✓</span>}
                            </>
                          )}
                        </ListBox.Item>
                        <ListBox.Item id="tools" textValue="Tools" className="text-white hover:bg-white/10 rounded-lg px-3 py-2 flex items-center justify-between cursor-pointer">
                          {({ isSelected }) => (
                            <>
                              <span>Tools</span>
                              {isSelected && <span className="text-[var(--accent-green)] text-xs">✓</span>}
                            </>
                          )}
                        </ListBox.Item>
                      </ListBox>
                    </div>
                  </>
                )}
              </div>
            </div>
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
            const newTech = { name: "New Tech", icon: "SiNew", color: "#ffffff", category: ["frontend"] };
            setForm({ ...form, techStack: [...(form.techStack || []), newTech] });
            setCurrentPage(Math.ceil((totalItems + 1) / itemsPerPage));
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
