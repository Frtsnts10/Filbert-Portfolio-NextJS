import { RefreshCw, GripVertical, Star, Eye, EyeOff } from "lucide-react";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";

interface ProjectsTabProps {
  projects: any[];
  isSyncing: boolean;
  loadingId: string | null;
  syncWithGitHub: () => void;
  handleDragEnd: (result: DropResult) => void;
  toggleProjectVisibility: (id: string, currentStatus: boolean) => void;
}

export function ProjectsTab({ 
  projects, 
  isSyncing, 
  loadingId, 
  syncWithGitHub, 
  handleDragEnd, 
  toggleProjectVisibility 
}: ProjectsTabProps) {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--accent-green)]"></span>
          GitHub Projects
        </h2>
        <button
          onClick={syncWithGitHub}
          disabled={isSyncing}
          className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-sm border border-white/10 transition-colors disabled:opacity-50"
        >
          <RefreshCw size={14} className={isSyncing ? "animate-spin" : ""} />
          Sync
        </button>
      </div>
      <p className="text-xs text-white/40 uppercase tracking-wider mb-4">Drag to reorder on your portfolio</p>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="projects-list">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-3">
              {projects.map((project, index) => (
                <Draggable key={String(project.id)} draggableId={String(project.id)} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      className={`flex items-center gap-4 p-4 rounded-xl border transition-colors ${
                        snapshot.isDragging ? 'bg-[#151515] border-[var(--accent-green)] shadow-lg' : 'bg-black/20 border-white/5'
                      }`}
                    >
                      <div {...provided.dragHandleProps} className="text-white/20 hover:text-white/60 cursor-grab">
                        <GripVertical size={20} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-white/90 truncate flex items-center gap-2">
                          {project.name}
                          {project.stars > 0 && (
                            <span className="flex items-center gap-1 text-xs text-yellow-500/80">
                              <Star size={12} fill="currentColor" /> {project.stars}
                            </span>
                          )}
                        </h3>
                        <p className="text-xs text-white/40 mt-1 truncate">{project.description || "No description"}</p>
                      </div>
                      <button
                        onClick={() => toggleProjectVisibility(project.id, project.is_visible)}
                        disabled={loadingId === `project-${project.id}`}
                        className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
                          project.is_visible ? 'bg-[var(--accent-green)]/10 text-[var(--accent-green)] border border-[var(--accent-green)]/20' : 'bg-white/5 text-white/30 border border-white/5'
                        }`}
                      >
                        {project.is_visible ? <Eye size={18} /> : <EyeOff size={18} />}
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
    </div>
  );
}
