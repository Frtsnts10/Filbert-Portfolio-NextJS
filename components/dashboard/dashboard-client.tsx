"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase/config";
import { doc, writeBatch, setDoc, getDoc } from "firebase/firestore";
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

import type { Project, Section } from "@/app/dashboard/actions";

export default function DashboardClient({ initialProjects, initialSections }: { initialProjects: Project[], initialSections: Section[] }) {
  const [projects, setProjects] = useState(initialProjects);
  const [sections, setSections] = useState(initialSections);
  const [activeTab, setActiveTab] = useState("Home");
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

  const fetchMetrics = async () => {
    setLoadingMetrics(true);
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

  useEffect(() => {
    fetchMetrics();

    // Auto-fetch GitHub projects and merge with Firestore preferences
    const fetchGitHub = async () => {
      try {
        const res = await fetch("/api/github");
        const githubData = await res.json();
        
        const merged = githubData.map((ghRepo: any) => {
          const existing = initialProjects.find(p => String(p.id) === String(ghRepo.id));
          return existing ? { ...ghRepo, ...existing } : { ...ghRepo, is_visible: false, order_index: 999 };
        });
        
        merged.sort((a: any, b: any) => (a.order_index || 0) - (b.order_index || 0));
        setProjects(merged);
      } catch (err) {
        console.error("Failed to fetch GitHub projects", err);
      }
    };
    fetchGitHub();
  // eslint-disable-next-line react-hooks/exhaustive-deps -- initialProjects is intentional seed data; adding it as dep would overwrite user drag-and-drop edits
  }, []);

  const toggleSectionVisibility = async (sectionId: string) => {
    setLoadingId(`visibility-${sectionId}`);
    const existingSection = sections.find(s => s.id === sectionId);
    const currentStatus = existingSection?.is_visible ?? true;
    const newStatus = !currentStatus;
    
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
    
    const savePromise = (async () => {
      const docRef = doc(db, "sections", sectionId);
      await setDoc(docRef, data, { merge: true });
      
      setSections(prev => {
        const exists = prev.find(s => s.id === sectionId);
        if (exists) {
          return prev.map(s => s.id === sectionId ? { ...s, ...data } : s);
        }
        return [...prev, { id: sectionId, is_visible: true, ...data }];
      });
    })();

    const sectionName = sectionId.charAt(0).toUpperCase() + sectionId.slice(1);
    toast.promise(savePromise, {
      loading: `Saving ${sectionName} content...`,
      success: `${sectionName} content saved successfully!`,
      error: "Failed to save content",
    });

    try {
      await savePromise;
    } catch (error) {
      console.error("Failed to save section data", error);
    } finally {
      setLoadingId(null);
    }
  };

  const toggleProjectVisibility = async (id: string, currentStatus: boolean) => {
    const newStatus = !currentStatus;
    setProjects(prev => prev.map(p => p.id === id ? { ...p, is_visible: newStatus } : p));
  };

  const handleDragEnd = async (result: DropResult) => {
    if (!result.destination) return;

    const items = Array.from(projects);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    const updatedItems = items.map((item, index) => ({ ...item, order_index: index }));
    setProjects(updatedItems);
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
          order_index: item.order_index 
        };
        // Remove undefined fields to prevent Firestore errors
        const cleanData = Object.fromEntries(
          Object.entries(data).filter(([_, v]) => v !== undefined)
        );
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

  const activeSectionData = sections.find(s => s.id === activeTab);
  const isSectionVisible = activeSectionData?.is_visible ?? true;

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
      <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
        {activeTab === "Home" && (
          <AnalyticsTab 
            metrics={metrics} 
            loadingMetrics={loadingMetrics} 
            projects={projects}
            sections={sections}
            onRefresh={fetchMetrics}
          />
        )}

        {activeTab === "Projects" && (
          <ProjectsTab 
            projects={projects} 
            isSyncing={isSyncing} 
            loadingId={loadingId} 
            syncWithGitHub={savePreferences} 
            handleDragEnd={handleDragEnd} 
            toggleProjectVisibility={toggleProjectVisibility} 
          />
        )}

        {["hero", "about", "experience", "language", "contact"].includes(activeTab) && (
          <div className="flex flex-col h-full overflow-hidden">
            <div className="flex justify-between items-center flex-shrink-0 mb-6">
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

            <div className="flex-1 overflow-hidden pb-4">
              {activeTab === "hero" && <HeroTab sectionData={activeSectionData} onSave={saveSectionData} isLoading={loadingId === "save-hero"} />}
              {activeTab === "about" && <AboutTab sectionData={activeSectionData} onSave={saveSectionData} isLoading={loadingId === "save-about"} />}
              {activeTab === "experience" && <ExperienceTab sectionData={activeSectionData} onSave={saveSectionData} isLoading={loadingId === "save-experience"} />}
              {activeTab === "language" && <LanguageTab sectionData={activeSectionData} onSave={saveSectionData} isLoading={loadingId === "save-language"} />}
              {activeTab === "contact" && <ContactTab sectionData={activeSectionData} onSave={saveSectionData} isLoading={loadingId === "save-contact"} />}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
