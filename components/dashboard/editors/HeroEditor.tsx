import { useState, useEffect } from "react";
import { Trash2, Plus, Save, GripVertical } from "lucide-react";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import { DEFAULT_ROLES } from "@/components/sections/hero";

interface HeroEditorProps {
  sectionData: any;
  onSave: (sectionId: string, data: any) => void;
  isLoading: boolean;
}

export function HeroEditor({ sectionData, onSave, isLoading }: HeroEditorProps) {
  const [form, setForm] = useState<any>({
    roles: DEFAULT_ROLES,
    bio: "Jakarta-based developer crafting beautiful, interactive web experiences."
  });

  useEffect(() => {
    if (sectionData) {
      setForm({
        roles: sectionData.roles?.length > 0 ? sectionData.roles : DEFAULT_ROLES,
        bio: sectionData.bio || "Jakarta-based developer crafting beautiful, interactive web experiences."
      });
    }
  }, [sectionData]);

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const items = Array.from(form.roles);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setForm({ ...form, roles: items });
  };

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="flex-1 overflow-y-auto pr-2 no-scrollbar">
        <div className="bg-black/20 border border-white/5 rounded-2xl p-6 space-y-6">
          <div>
        <label className="block text-sm font-medium text-white/60 mb-2">Terminal Typewriter Roles</label>
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="roles-list">
            {(provided) => (
              <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2 mb-3">
                {form.roles?.map((role: string, idx: number) => (
                  <Draggable key={`role-${idx}`} draggableId={`role-${idx}`} index={idx}>
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className="flex gap-2 items-center"
                      >
                        <div
                          {...provided.dragHandleProps}
                          className="text-white/40 hover:text-white cursor-grab p-1"
                        >
                          <GripVertical size={16} />
                        </div>
                        <input
                          type="text"
                          value={role}
                          onChange={(e) => {
                            const newRoles = [...form.roles];
                            newRoles[idx] = e.target.value;
                            setForm({ ...form, roles: newRoles });
                          }}
                          className="flex-1 bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
                        />
                        <button
                          onClick={() => {
                            const newRoles = form.roles.filter((_: any, i: number) => i !== idx);
                            setForm({ ...form, roles: newRoles });
                          }}
                          className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg border border-transparent hover:border-red-500/20"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
        <button
          onClick={() => setForm({ ...form, roles: [...(form.roles || []), "New Role"] })}
          className="flex items-center gap-2 text-sm text-[var(--accent-green)] hover:underline"
        >
          <Plus size={16} /> Add Role
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-white/60 mb-2">Bio Description</label>
        <textarea
          value={form.bio || ""}
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
          rows={3}
          className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
        />
          </div>
        </div>
      </div>

      <div className="flex-shrink-0 flex justify-end">
        <button
          onClick={() => onSave("hero", form)}
          disabled={isLoading}
          className="flex items-center gap-2 px-6 py-2.5 bg-[var(--accent-green)] text-black rounded-lg font-bold hover:bg-[var(--accent-green)]/90 transition-colors disabled:opacity-50"
        >
          <Save size={18} />
          Save Hero Content
        </button>
      </div>
    </div>
  );
}
