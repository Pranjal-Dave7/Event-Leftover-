import React from "react";
import { NavLink } from "react-router-dom";
import { BottomNav } from "./BottomNav";
import { RoleSwitcher } from "./RoleSwitcher";
import { useAppState } from "../../context/AppStateContext";
import { Utensils, ShieldAlert } from "lucide-react";

const desktopLinkClass = ({ isActive }) =>
  `text-sm transition-colors ${
    isActive
      ? "text-emerald-400 font-medium"
      : "text-slate-400 hover:text-slate-100"
  }`;

export function AppShell({ children }) {
  const { currentUser } = useAppState();
  const role = currentUser?.role;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center">
      {/* Expands from mobile (max-w-md) to laptop/desktop (max-w-4xl / max-w-6xl) */}
      <div className="w-full max-w-md md:max-w-4xl lg:max-w-6xl bg-slate-900 min-h-screen shadow-2xl flex flex-col relative md:border-x border-slate-800">
        {/* Top Header */}
        <header className="px-4 md:px-6 py-3 bg-slate-900/90 backdrop-blur sticky top-0 z-30 border-b border-slate-800 flex items-center justify-between gap-4">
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

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {!currentUser && (
              <>
                <NavLink to="/" className={desktopLinkClass}>
                  Home
                </NavLink>
                <NavLink to="/login" className={desktopLinkClass}>
                  Login
                </NavLink>
              </>
            )}

            {role === "donor" && (
              <>
                <NavLink to="/donor/dashboard" className={desktopLinkClass}>
                  Dashboard
                </NavLink>
                <NavLink to="/donor/new" className={desktopLinkClass}>
                  Post Surplus
                </NavLink>
              </>
            )}

            {role === "ngo" && (
              <>
                <NavLink to="/ngo/feed" className={desktopLinkClass}>
                  Feed & Map
                </NavLink>
                <NavLink to="/ngo/claims" className={desktopLinkClass}>
                  My Claims
                </NavLink>
              </>
            )}

            {role === "admin" && (
              <>
                <NavLink to="/admin/approvals" className={desktopLinkClass}>
                  Approvals
                </NavLink>
                <NavLink to="/admin/reports" className={desktopLinkClass}>
                  Reports & Strikes
                </NavLink>
              </>
            )}

            {currentUser && (
              <NavLink to="/profile" className={desktopLinkClass}>
                Profile
              </NavLink>
            )}
          </nav>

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
        <main className="flex-1 w-full px-4 md:px-6 py-4 pb-24 md:pb-8">
          {children}
        </main>

        {/* Bottom Navigation (mobile only) */}
        <BottomNav />
      </div>
    </div>
  );
}
