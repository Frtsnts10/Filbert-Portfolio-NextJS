"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase/config";
import { doc, updateDoc, writeBatch, setDoc, getDoc } from "firebase/firestore";
import { DropResult } from "@hello-pangea/dnd";
import { toast } from "react-hot-toast";
import { Eye, EyeOff, Home, LayoutTemplate, FolderGit2 } from "lucide-react";

import { AnalyticsTab } from "./AnalyticsTab";
import { ProjectsTab } from "./ProjectsTab";
import { HeroTab } from "./HeroTab";
import { AboutTab } from "./AboutTab";
import { ExperienceTab } from "./ExperienceTab";
import { LanguageTab } from "./LanguageTab";
import { ContactTab } from "./ContactTab";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function DashboardClient({ initialProjects, initialSections }: { initialProjects: any[], initialSections: any[] }) {
  const [projects, setProjects] = useState(initialProjects);
  const [sections, setSections] = useState(initialSections);
  const [activeTab, setActiveTab] = useState("experience"); // Default to experience for testing
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  
  // Analytics State
  const [metrics, setMetrics] = useState({ visits: 0, clicks: 0 });
  const [loadingMetrics, setLoadingMetrics] = useState(true);

  const TABS = [
    { id: "Home", icon: Home },
    { id: "Projects", icon: FolderGit2 },
    { id: "hero", icon: LayoutTemplate, label: "Hero Section" },
    { id: "about", icon: LayoutTemplate, label: "About Section" },
    { id: "experience", icon: LayoutTemplate, label: "Experience Section" },
    { id: "language", icon: LayoutTemplate, label: "Languages Section" },
    { id: "contact", icon: LayoutTemplate, label: "Contact Section" },
  ];

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const visitDoc = await getDoc(doc(db, "metrics", "visits"));
        const clickDoc = await getDoc(doc(db, "metrics", "clicks"));
        
        setMetrics({
          visits: visitDoc.exists() ? visitDoc.data().count : 0,
          clicks: clickDoc.exists() ? clickDoc.data().count : 0,
        });
      } catch (err) {
        console.error("Failed to fetch metrics", err);
      } finally {
        setLoadingMetrics(false);
      }
    };
    fetchMetrics();
  }, []);

  const toggleSectionVisibility = async (sectionId: string) => {
    setLoadingId(`visibility-${sectionId}`);
    const existingSection = sections.find(s => s.id === sectionId);
    const newStatus = existingSection ? !existingSection.is_visible : false;
    
    if (existingSection) {
      setSections(prev => prev.map(s => s.id === sectionId ? { ...s, is_visible: newStatus } : s));
    } else {
      setSections(prev => [...prev, { id: sectionId, is_visible: newStatus }]);
    }

    try {
      const docRef = doc(db, "sections", sectionId);
      await setDoc(docRef, { is_visible: newStatus }, { merge: true });
      toast.success(`${sectionId} section is now ${newStatus ? 'visible' : 'hidden'}`);
    } catch (error) {
      console.error("Failed to update section", error);
      toast.error("Failed to update visibility");
    } finally {
      setLoadingId(null);
    }
  };

  const saveSectionData = async (sectionId: string, data: any) => {
    setLoadingId(`save-${sectionId}`);
    try {
      const docRef = doc(db, "sections", sectionId);
      await setDoc(docRef, data, { merge: true });
      
      setSections(prev => {
        const exists = prev.find(s => s.id === sectionId);
        if (exists) {
          return prev.map(s => s.id === sectionId ? { ...s, ...data } : s);
        }
        return [...prev, { id: sectionId, is_visible: true, ...data }];
      });

      toast.success(`${sectionId} content saved successfully!`);
    } catch (error) {
      console.error("Failed to save section data", error);
      toast.error("Failed to save content");
    } finally {
      setLoadingId(null);
    }
  };

  const toggleProjectVisibility = async (id: string, currentStatus: boolean) => {
    setLoadingId(`project-${id}`);
    const newStatus = !currentStatus;
    setProjects(prev => prev.map(p => p.id === id ? { ...p, is_visible: newStatus } : p));

    try {
      const docRef = doc(db, "projects", String(id));
      await updateDoc(docRef, { is_visible: newStatus });
      toast.success(`Project is now ${newStatus ? 'visible' : 'hidden'}`);
    } catch (error) {
      console.error("Failed to update visibility", error);
      toast.error("Failed to update project visibility");
      setProjects(prev => prev.map(p => p.id === id ? { ...p, is_visible: currentStatus } : p));
    } finally {
      setLoadingId(null);
    }
  };

  const handleDragEnd = async (result: DropResult) => {
    if (!result.destination) return;

    const items = Array.from(projects);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    const updatedItems = items.map((item, index) => ({ ...item, order_index: index }));
    setProjects(updatedItems);

    try {
      const batch = writeBatch(db);
      updatedItems.forEach((item) => {
        const docRef = doc(db, "projects", String(item.id));
        batch.update(docRef, { order_index: item.order_index });
      });
      await batch.commit();
      toast.success("Project order saved!");
    } catch (error) {
      console.error("Failed to save reorder", error);
      toast.error("Failed to save new order");
    }
  };

  const syncWithGitHub = async () => {
    setIsSyncing(true);
    try {
      const res = await fetch("/api/github");
      const githubData = await res.json();
      
      const batch = writeBatch(db);
      const newProjects = [...projects];

      githubData.forEach((ghRepo: any) => {
        const existingIndex = newProjects.findIndex(p => String(p.id) === String(ghRepo.id));
        const docRef = doc(db, "projects", String(ghRepo.id));

        if (existingIndex >= 0) {
          const updatedRepo = {
            ...newProjects[existingIndex],
            ...ghRepo,
            is_visible: newProjects[existingIndex].is_visible,
            order_index: newProjects[existingIndex].order_index
          };
          newProjects[existingIndex] = updatedRepo;
          batch.set(docRef, updatedRepo, { merge: true });
        } else {
          const newRepo = { ...ghRepo, is_visible: false, order_index: newProjects.length };
          newProjects.push(newRepo);
          batch.set(docRef, newRepo);
        }
      });

      newProjects.sort((a, b) => (a.order_index || 0) - (b.order_index || 0));
      setProjects(newProjects);
      await batch.commit();
      toast.success("Successfully synced with GitHub!");
    } catch (error) {
      console.error("Failed to sync", error);
      toast.error("Failed to sync with GitHub");
    } finally {
      setIsSyncing(false);
    }
  };

  const activeSectionData = sections.find(s => s.id === activeTab);
  const isSectionVisible = activeSectionData ? activeSectionData.is_visible : true;

  return (
    <div className="flex flex-col md:flex-row gap-8 h-full">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 flex-shrink-0 border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0 md:pr-6 space-y-2">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
              activeTab === tab.id 
                ? "bg-[var(--accent-green)]/10 text-[var(--accent-green)] border border-[var(--accent-green)]/20 shadow-[0_0_15px_rgba(46,213,115,0.1)]" 
                : "text-white/60 hover:bg-white/5 hover:text-white"
            }`}
          >
            <tab.icon size={18} />
            {tab.label || tab.id}
          </button>
        ))}
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0">
        {activeTab === "Home" && (
          <AnalyticsTab metrics={metrics} loadingMetrics={loadingMetrics} />
        )}

        {activeTab === "Projects" && (
          <ProjectsTab 
            projects={projects} 
            isSyncing={isSyncing} 
            loadingId={loadingId} 
            syncWithGitHub={syncWithGitHub} 
            handleDragEnd={handleDragEnd} 
            toggleProjectVisibility={toggleProjectVisibility} 
          />
        )}

        {["hero", "about", "experience", "language", "contact"].includes(activeTab) && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold flex items-center gap-2 capitalize">
                <span className="w-2 h-2 rounded-full bg-[var(--accent-green)]"></span>
                {activeTab} Section Content
              </h2>
              
              <button
                onClick={() => toggleSectionVisibility(activeTab)}
                disabled={loadingId === `visibility-${activeTab}`}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isSectionVisible 
                    ? 'bg-[var(--accent-green)]/10 text-[var(--accent-green)] border border-[var(--accent-green)]/20 shadow-[0_0_15px_rgba(46,213,115,0.1)]' 
                    : 'bg-white/5 text-white/40 border border-white/10 hover:bg-white/10 hover:text-white'
                }`}
              >
                {isSectionVisible ? <Eye size={16} /> : <EyeOff size={16} />}
                {isSectionVisible ? 'Section Visible' : 'Section Hidden'}
              </button>
            </div>

            {activeTab === "hero" && <HeroTab sectionData={activeSectionData} onSave={saveSectionData} isLoading={loadingId === "save-hero"} />}
            {activeTab === "about" && <AboutTab sectionData={activeSectionData} onSave={saveSectionData} isLoading={loadingId === "save-about"} />}
            {activeTab === "experience" && <ExperienceTab sectionData={activeSectionData} onSave={saveSectionData} isLoading={loadingId === "save-experience"} />}
            {activeTab === "language" && <LanguageTab sectionData={activeSectionData} onSave={saveSectionData} isLoading={loadingId === "save-language"} />}
            {activeTab === "contact" && <ContactTab sectionData={activeSectionData} onSave={saveSectionData} isLoading={loadingId === "save-contact"} />}
          </div>
        )}
      </div>
    </div>
  );
}
