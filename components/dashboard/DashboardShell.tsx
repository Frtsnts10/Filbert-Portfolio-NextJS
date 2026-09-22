"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { Home, LayoutTemplate, FolderGit2, TrendingUp } from "lucide-react";

import { auth, db } from "@/lib/firebase/config";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Overview", icon: Home },
  { href: "/dashboard/projects", label: "Projects", icon: FolderGit2 },
  { href: "/dashboard/progress", label: "Progress Section", icon: TrendingUp },
  { href: "/dashboard/hero", label: "Hero Section", icon: LayoutTemplate },
  { href: "/dashboard/about", label: "About Section", icon: LayoutTemplate },
  { href: "/dashboard/experience", label: "Experience Section", icon: LayoutTemplate },
  { href: "/dashboard/language", label: "Languages Section", icon: LayoutTemplate },
  { href: "/dashboard/contact", label: "Contact Section", icon: LayoutTemplate },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.push("/login");
        return;
      }

      // Defense-in-depth: the login page already gates on this same
      // admins/{uid} allowlist, but re-check here too in case a session
      // predates that check or /dashboard is reached directly.
      const adminDoc = await getDoc(doc(db, "admins", user.uid));
      if (!adminDoc.exists()) {
        await signOut(auth);
        router.push("/login");
        return;
      }

      setCheckingAuth(false);
    });

    return () => unsubscribe();
  }, [router]);

  const handleSignOut = async () => {
    await signOut(auth);
    router.push("/login");
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-[var(--accent-green)] font-mono text-sm">
        $ loading dashboard...
      </div>
    );
  }

  const activeItem = NAV_ITEMS.find((item) => item.href === pathname);

  return (
    <div className="h-screen overflow-hidden bg-[#0a0a0a] text-white p-6 sm:p-12 font-mono flex flex-col">
      <div className="w-full max-w-[95%] mx-auto flex flex-col h-full">
        <header className="flex-shrink-0 flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4 border-b border-white/10 pb-6">
          <div>
            <h1 className="text-3xl font-bold font-display text-[var(--accent-green)]">Dashboard</h1>
            <p className="text-sm text-white/50 mt-1">{activeItem?.label ?? "Manage portfolio visibility"}</p>
          </div>

          <button
            onClick={handleSignOut}
            className="px-4 py-2 text-xs rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors"
          >
            Sign Out
          </button>
        </header>

        <main className="flex-1 min-h-0 overflow-hidden flex flex-col pb-6">
          <div className="min-h-0 max-h-full overflow-y-auto bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row gap-8">
            {/* Sidebar Navigation — horizontal scrollable pills on mobile, vertical list on desktop */}
            <aside className="w-full md:w-64 flex-shrink-0 border-b md:border-b-0 md:border-r border-white/10 pb-3 md:pb-0 md:pr-6 flex flex-row md:flex-col gap-2 md:space-y-2 overflow-x-auto md:overflow-x-visible md:overflow-y-auto no-scrollbar">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex-shrink-0 md:w-full flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2 md:py-3 rounded-xl transition-all text-xs md:text-sm font-medium whitespace-nowrap ${
                      isActive
                        ? "bg-[var(--accent-green)]/10 text-[var(--accent-green)] border border-[var(--accent-green)]/20 shadow-[0_0_15px_rgba(46,213,115,0.1)]"
                        : "text-white/60 hover:bg-white/5 hover:text-white border border-transparent"
                    }`}
                  >
                    <item.icon size={16} className="md:w-[18px] md:h-[18px]" />
                    {item.label}
                  </Link>
                );
              })}
            </aside>

            {/* Route Content */}
            <div className="flex-1 min-w-0 flex flex-col overflow-hidden">{children}</div>
          </div>
        </main>
      </div>
    </div>
  );
}
