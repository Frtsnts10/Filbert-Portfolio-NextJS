"use client";

import { useState, useEffect } from "react";
import { doc, writeBatch, setDoc } from "firebase/firestore";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import { toast } from "react-hot-toast";
import { RefreshCw, GripVertical, Star, Eye, EyeOff } from "lucide-react";

import { db } from "@/lib/firebase/config";
import type { Project } from "@/app/dashboard/actions";

export function ProjectsPanel({
  initialProjects,
  initialSectionVisible,
}: {
  initialProjects: Project[];
  initialSectionVisible: boolean;
}) {
  const [projects, setProjects] = useState<any[]>(initialProjects);
  const [isSyncing, setIsSyncing] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [sectionVisible, setSectionVisible] = useState(initialSectionVisible);
  const [isTogglingSection, setIsTogglingSection] = useState(false);
  const itemsPerPage = 6;

  const toggleSectionVisibility = async () => {
    setIsTogglingSection(true);
    const newStatus = !sectionVisible;
    setSectionVisible(newStatus);

    try {
      await setDoc(doc(db, "sections", "project"), { is_visible: newStatus }, { merge: true });
      toast.success(`Projects section is now ${newStatus ? "visible" : "hidden"}`);
    } catch (error) {
      console.error("Failed to update section", error);
      toast.error("Failed to update visibility");
      setSectionVisible(!newStatus);
    } finally {
      setIsTogglingSection(false);
    }
  };

  useEffect(() => {
    // Auto-fetch GitHub repos and merge with saved Firestore preferences so
    // newly created repos show up here even before they've been saved.
    const fetchGitHub = async () => {
      try {
        const res = await fetch("/api/github");
        const githubData = await res.json();

        const merged = githubData.map((ghRepo: any) => {
          const existing = initialProjects.find((p) => String(p.id) === String(ghRepo.id));
          return existing ? { ...ghRepo, ...existing } : { ...ghRepo, is_visible: true, order_index: 999 };
        });

        merged.sort((a: any, b: any) => (a.order_index ?? 0) - (b.order_index ?? 0));
        setProjects(merged);
      } catch (err) {
        console.error("Failed to fetch GitHub projects", err);
      }
    };
    fetchGitHub();
  // eslint-disable-next-line react-hooks/exhaustive-deps -- initialProjects is intentional seed data; adding it as dep would overwrite user drag-and-drop edits
  }, []);

  const toggleProjectVisibility = (id: string, currentStatus: boolean) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, is_visible: !currentStatus } : p)));
  };

  const savePreferences = async () => {
    setIsSyncing(true);

    const savePromise = (async () => {
      const batch = writeBatch(db);
      projects.forEach((item) => {
        const docRef = doc(db, "projects", String(item.id));
        const data = {
          id: item.id,
          name: item.name,
          description: item.description,
          url: item.url,
          homepage: item.homepage,
          stars: item.stars,
          topics: item.topics,
          is_visible: item.is_visible,
          order_index: item.order_index,
        };
        // Remove undefined fields to prevent Firestore errors
        const cleanData = Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined));
        batch.set(docRef, cleanData, { merge: true });
      });
      await batch.commit();
    })();

    toast.promise(savePromise, {
      loading: "Saving preferences...",
      success: "Preferences saved successfully!",
      error: "Failed to save preferences",
    });

    try {
      await savePromise;
    } catch (error) {
      console.error("Failed to save preferences", error);
    } finally {
      setIsSyncing(false);
    }
  };

  const totalItems = projects.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProjects = projects.slice(startIndex, startIndex + itemsPerPage);

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const sourceIndex = result.source.index + startIndex;
    const destinationIndex = result.destination.index + startIndex;

    const items = Array.from(projects);
    const [reorderedItem] = items.splice(sourceIndex, 1);
    items.splice(destinationIndex, 0, reorderedItem);

    setProjects(items.map((item, index) => ({ ...item, order_index: index })));
  };

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="flex-shrink-0 flex justify-between items-center">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--accent-green)]"></span>
          GitHub Projects
        </h2>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleSectionVisibility}
            disabled={isTogglingSection}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              sectionVisible
                ? "bg-[var(--accent-green)]/10 text-[var(--accent-green)] border border-[var(--accent-green)]/20 shadow-[0_0_15px_rgba(46,213,115,0.1)]"
                : "bg-white/5 text-white/40 border border-white/10 hover:bg-white/10 hover:text-white"
            }`}
          >
            {sectionVisible ? <Eye size={16} /> : <EyeOff size={16} />}
            {sectionVisible ? "Section Visible" : "Section Hidden"}
          </button>
          <button
            onClick={savePreferences}
            disabled={isSyncing}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-sm border border-white/10 transition-colors disabled:opacity-50"
          >
            <RefreshCw size={14} className={isSyncing ? "animate-spin" : ""} />
            {isSyncing ? "Saving..." : "Save Preferences"}
          </button>
        </div>
      </div>
      <p className="flex-shrink-0 text-xs text-white/40 uppercase tracking-wider -mb-2">Drag to reorder on your portfolio</p>

      <div className="flex-1 overflow-y-auto pr-2 no-scrollbar">
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="projects-list">
            {(provided) => (
              <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-3">
                {currentProjects.map((project, index) => (
                  <Draggable key={String(project.id)} draggableId={String(project.id)} index={index}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className={`flex items-center gap-4 p-4 rounded-xl border transition-colors ${
                          snapshot.isDragging ? "bg-[#151515] border-[var(--accent-green)] shadow-lg" : "bg-black/20 border-white/5"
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
                          className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
                            project.is_visible
                              ? "bg-[var(--accent-green)]/10 text-[var(--accent-green)] border border-[var(--accent-green)]/20"
                              : "bg-white/5 text-white/30 border border-white/5"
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

      {totalPages > 1 && (
        <div className="flex-shrink-0 flex justify-center items-center gap-4 py-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded-md bg-white/5 hover:bg-white/10 disabled:opacity-30 transition-colors text-sm"
          >
            Previous
          </button>
          <span className="text-sm text-white/50">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 rounded-md bg-white/5 hover:bg-white/10 disabled:opacity-30 transition-colors text-sm"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
