import { Users, MousePointerClick } from "lucide-react";

interface AnalyticsTabProps {
  metrics: { visits: number; clicks: number };
  loadingMetrics: boolean;
}

export function AnalyticsTab({ metrics, loadingMetrics }: AnalyticsTabProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[var(--accent-green)]"></span>
        Analytics Overview
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-6 bg-black/20 border border-white/5 rounded-2xl flex items-center gap-4">
          <div className="p-4 bg-blue-500/10 text-blue-400 rounded-xl">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm text-white/40 mb-1">Total Page Visits</p>
            <p className="text-3xl font-bold font-mono">
              {loadingMetrics ? "..." : metrics.visits.toLocaleString()}
            </p>
          </div>
        </div>
        
        <div className="p-6 bg-black/20 border border-white/5 rounded-2xl flex items-center gap-4">
          <div className="p-4 bg-purple-500/10 text-purple-400 rounded-xl">
            <MousePointerClick size={24} />
          </div>
          <div>
            <p className="text-sm text-white/40 mb-1">Total Button Clicks</p>
            <p className="text-3xl font-bold font-mono">
              {loadingMetrics ? "..." : metrics.clicks.toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
