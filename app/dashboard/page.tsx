"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase/config";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { getProjects, getSections } from "./actions";
import DashboardClient from "@/components/dashboard/dashboard-client";

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
   
  const [projects, setProjects] = useState<any[]>([]);
   
  const [sections, setSections] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.push("/login");
      } else {
        const [projData, secData] = await Promise.all([getProjects(), getSections()]);
        setProjects(projData);
        setSections(secData);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleSignOut = async () => {
    await signOut(auth);
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="h-screen overflow-hidden bg-[#0a0a0a] p-6 sm:p-12 flex flex-col">
        <div className="w-full max-w-[95%] mx-auto flex flex-col h-full">
          <header className="flex-shrink-0 flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4 border-b border-white/10 pb-6">
            <div className="space-y-3">
              <div className="h-8 w-48 bg-white/10 rounded-lg animate-pulse" />
              <div className="h-4 w-40 bg-white/5 rounded-md animate-pulse" />
            </div>
            <div className="h-9 w-24 bg-white/10 rounded-lg animate-pulse" />
          </header>

          <main className="flex-1 min-h-0 overflow-hidden flex flex-col pb-6">
            <div className="flex-1 min-h-0 overflow-hidden bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row gap-8">
              {/* Sidebar Skeleton */}
              <div className="w-full md:w-64 flex-shrink-0 border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0 md:pr-6 space-y-2">
                {[...Array(7)].map((_, i) => (
                  <div key={i} className="h-11 w-full bg-white/5 rounded-xl animate-pulse" />
                ))}
              </div>
              
              {/* Content Skeleton */}
              <div className="flex-1 min-w-0 flex flex-col space-y-6 pt-2">
                <div className="flex justify-between items-center">
                  <div className="h-7 w-48 bg-white/10 rounded-lg animate-pulse" />
                  <div className="h-9 w-40 bg-white/5 rounded-lg animate-pulse" />
                </div>
                <div className="space-y-4 pt-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-24 w-full bg-white/5 border border-white/5 rounded-xl animate-pulse" />
                  ))}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden bg-[#0a0a0a] text-white p-6 sm:p-12 font-mono flex flex-col">
      <div className="w-full max-w-[95%] mx-auto flex flex-col h-full">
        <header className="flex-shrink-0 flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4 border-b border-white/10 pb-6">
          <div>
            <h1 className="text-3xl font-bold font-display text-[var(--accent-green)]">Dashboard</h1>
            <p className="text-sm text-white/50 mt-1">Manage portfolio visibility</p>
          </div>
          
          <button 
            onClick={handleSignOut}
            className="px-4 py-2 text-xs rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors"
          >
            Sign Out
          </button>
        </header>

        <main className="flex-1 min-h-0 overflow-hidden flex flex-col pb-6">
          <div className="flex-1 min-h-0 overflow-hidden bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col">
            <DashboardClient initialProjects={projects} initialSections={sections} />
          </div>
        </main>
      </div>
    </div>
  );
}
