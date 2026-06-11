"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase/config";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { getProjects, getSections } from "./actions";
import DashboardClient from "@/components/dashboard/dashboard-client";

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [projects, setProjects] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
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
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-[var(--accent-green)] font-mono">
        $ loading dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-6 sm:p-12 font-mono">
      <div className="w-full max-w-[95%] mx-auto">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between mb-12 gap-4 border-b border-white/10 pb-6">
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

        <main>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 min-h-[70vh]">
            <DashboardClient initialProjects={projects} initialSections={sections} />
          </div>
        </main>
      </div>
    </div>
  );
}
