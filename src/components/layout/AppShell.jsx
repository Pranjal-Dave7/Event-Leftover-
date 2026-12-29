import React from "react";
import { BottomNav } from "./BottomNav";
import { RoleSwitcher } from "./RoleSwitcher";
import { useAppState } from "../../context/AppStateContext";
import { Utensils, ShieldAlert } from "lucide-react";

export function AppShell({ children }) {
  const { currentUser } = useAppState();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center pb-24">
      {/* Mobile container wrapper (max-w-md for mobile-first view, expands gracefully on desktop) */}
      <div className="w-full max-w-md bg-slate-900 min-h-screen shadow-2xl flex flex-col relative border-x border-slate-800">
        {/* Top Header */}
        <header className="px-4 py-3 bg-slate-900/90 backdrop-blur sticky top-0 z-30 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Utensils className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-sm tracking-tight text-white">
                Leftover Connector
              </h1>
              <p className="text-[10px] text-slate-400 capitalize">
                {currentUser
                  ? `${currentUser.role} • ${currentUser.name}`
                  : "Guest Mode"}
              </p>
            </div>
          </div>
          <RoleSwitcher />
        </header>

        {/* Suspension Banner if suspended */}
        {currentUser?.is_suspended && (
          <div className="bg-red-500/10 border-b border-red-500/30 p-3 flex items-center space-x-3 text-red-300 text-xs">
            <ShieldAlert className="w-5 h-5 shrink-0 text-red-400" />
            <span>
              Account suspended due to 3 safety strikes. Posting & claiming are
              disabled.
            </span>
          </div>
        )}

        {/* Main Content View */}
        <main className="flex-1 flex flex-col p-4 pb-24 overflow-y-auto">
          {children}
        </main>

        {/* Bottom Navigation */}
        <BottomNav />
      </div>
    </div>
  );
}
