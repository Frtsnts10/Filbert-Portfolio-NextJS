"use client";

import { useState, useEffect } from "react";
import { doc, getDoc, collection, query, orderBy, limit, getDocs } from "firebase/firestore";
import { Users, MousePointerClick, FolderGit2, Layers, TrendingUp, RefreshCw } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

import { db } from "@/lib/firebase/config";
import type { Project, Section } from "@/app/dashboard/actions";

// Reads the last 7 dailyMetrics docs (id = "YYYY-MM-DD", written by
// components/ui/tracker.tsx on every real visit/click) and returns them in
// chronological order. Fewer than 7 days of history just means fewer points
// — no padding with fake data.
async function fetchWeeklyActivity() {
  const q = query(collection(db, "dailyMetrics"), orderBy("__name__", "desc"), limit(7));
  const snapshot = await getDocs(q);

  return snapshot.docs
    .map((d) => ({
      date: new Date(`${d.id}T00:00:00Z`).toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" }),
      visits: d.data().visits ?? 0,
      clicks: d.data().clicks ?? 0,
    }))
    .reverse();
}

export function OverviewPanel({
  initialProjects,
  initialSections,
}: {
  initialProjects: Project[];
  initialSections: Section[];
}) {
  const [isMounted, setIsMounted] = useState(false);
  const [chartData, setChartData] = useState<any[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [metrics, setMetrics] = useState({ visits: 0, clicks: 0 });
  const [loadingMetrics, setLoadingMetrics] = useState(true);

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
    setIsMounted(true);
    fetchMetrics();
    fetchWeeklyActivity()
      .then(setChartData)
      .catch((err) => console.error("Failed to fetch weekly activity", err));
  }, []);

  const handleSync = async () => {
    setIsSyncing(true);
    await Promise.all([
      fetchMetrics(),
      fetchWeeklyActivity()
        .then(setChartData)
        .catch((err) => console.error("Failed to fetch weekly activity", err)),
    ]);
    setIsSyncing(false);
  };

  const visibleProjects = initialProjects.filter((p) => p.is_visible).length;

  return (
    <div className="space-y-6 pb-12">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--accent-green)]"></span>
          Analytics & Portfolio Overview
        </h2>
        <button
          onClick={handleSync}
          disabled={loadingMetrics || isSyncing}
          className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm text-white transition-colors disabled:opacity-50"
        >
          <RefreshCw size={16} className={isSyncing || loadingMetrics ? "animate-spin" : ""} />
          Sync
        </button>
      </div>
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
              {visibleProjects} <span className="text-sm text-white/30 font-sans">/ {initialProjects.length}</span>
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
            <p className="text-3xl font-bold font-mono">{initialSections.length}</p>
          </div>
        </div>
      </div>

      {/* Activity Graph */}
      <div className="mt-8 bg-black/20 border border-white/5 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-6">
          <div className="p-2 bg-[var(--accent-green)]/10 text-[var(--accent-green)] rounded-lg">
            <TrendingUp size={18} />
          </div>
          <h3 className="text-lg font-bold">Activity Trend (Last 7 Days)</h3>
        </div>

        <div className="h-[300px] w-full relative">
          {isMounted && chartData.length === 0 && (
            <div className="h-full w-full flex items-center justify-center text-sm text-white/30 font-mono">
              No activity tracked yet — check back after your first visitor.
            </div>
          )}
          {isMounted && chartData.length > 0 && (
            <ResponsiveContainer width="99%" height={300}>
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis
                dataKey="date"
                stroke="rgba(255,255,255,0.3)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="rgba(255,255,255,0.3)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(val) => `${val}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#111',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  color: '#fff'
                }}
                itemStyle={{ color: '#fff' }}
              />
              <Area
                type="monotone"
                dataKey="visits"
                stroke="#3b82f6"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorVisits)"
                name="Page Visits"
              />
              <Area
                type="monotone"
                dataKey="clicks"
                stroke="#a855f7"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorClicks)"
                name="Button Clicks"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
        </div>
        <div className="mt-4 text-xs text-white/40 text-center flex items-center justify-center gap-2">
          <span>Live data from Firestore — one point per day since tracking started.</span>
        </div>
      </div>
    </div>
  );
}
