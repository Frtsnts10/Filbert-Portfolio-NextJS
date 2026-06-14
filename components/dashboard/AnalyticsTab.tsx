import { Users, MousePointerClick, FolderGit2, Layers } from "lucide-react";

interface AnalyticsTabProps {
  metrics: { visits: number; clicks: number };
  loadingMetrics: boolean;
  projects?: any[];
  sections?: any[];
}

export function AnalyticsTab({ metrics, loadingMetrics, projects = [], sections = [] }: AnalyticsTabProps) {
  const visibleProjects = projects.filter(p => p.is_visible).length;
  
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[var(--accent-green)]"></span>
        Analytics & Portfolio Overview
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Visits */}
        <div className="p-6 bg-black/20 border border-white/5 rounded-2xl flex items-center gap-4">
          <div className="p-4 bg-blue-500/10 text-blue-400 rounded-xl">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm text-white/40 mb-1">Total Page Visits</p>
            <p className="text-3xl font-bold font-mono">
              {loadingMetrics ? "..." : (metrics?.visits || 0).toLocaleString()}
            </p>
          </div>
        </div>
        
        {/* Metric 2: Clicks */}
        <div className="p-6 bg-black/20 border border-white/5 rounded-2xl flex items-center gap-4">
          <div className="p-4 bg-purple-500/10 text-purple-400 rounded-xl">
            <MousePointerClick size={24} />
          </div>
          <div>
            <p className="text-sm text-white/40 mb-1">Total Button Clicks</p>
            <p className="text-3xl font-bold font-mono">
              {loadingMetrics ? "..." : (metrics?.clicks || 0).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Metric 3: Projects */}
        <div className="p-6 bg-black/20 border border-white/5 rounded-2xl flex items-center gap-4">
          <div className="p-4 bg-[var(--accent-green)]/10 text-[var(--accent-green)] rounded-xl">
            <FolderGit2 size={24} />
          </div>
          <div>
            <p className="text-sm text-white/40 mb-1">Visible Projects</p>
            <p className="text-3xl font-bold font-mono">
              {visibleProjects} <span className="text-sm text-white/30 font-sans">/ {projects.length}</span>
            </p>
          </div>
        </div>

        {/* Metric 4: Sections */}
        <div className="p-6 bg-black/20 border border-white/5 rounded-2xl flex items-center gap-4">
          <div className="p-4 bg-orange-500/10 text-orange-400 rounded-xl">
            <Layers size={24} />
          </div>
          <div>
            <p className="text-sm text-white/40 mb-1">Configured Sections</p>
            <p className="text-3xl font-bold font-mono">
              {sections.length}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
