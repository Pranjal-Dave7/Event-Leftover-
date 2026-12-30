import React from 'react';
import { NavLink } from 'react-router-dom';
import { BottomNav } from './BottomNav';
import { RoleSwitcher } from './RoleSwitcher';
import { ThemeToggle } from './ThemeToggle';
import { useAppState } from '../../context/AppStateContext';
import { Utensils, ShieldAlert } from 'lucide-react';

const desktopLinkClass = ({ isActive }) =>
  `relative px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
    isActive
      ? 'text-emerald-300 bg-emerald-500/10 border border-emerald-500/20'
      : 'text-slate-400 hover:text-ink hover:bg-slate-500/10 border border-transparent'
  }`;

export function AppShell({ children }) {
  const { currentUser } = useAppState();
  const role = currentUser?.role;

  return (
    <div className="min-h-screen flex flex-col items-center">
      <div className="w-full max-w-md md:max-w-4xl lg:max-w-6xl min-h-screen bg-surface/70 md:border-x border-hairline shadow-[0_0_80px_-30px_rgba(0,0,0,0.9)] flex flex-col relative">
        {/* Top Header */}
        <header className="sticky top-0 z-30 px-4 sm:px-5 md:px-8 py-3 bg-canvas/85 backdrop-blur-xl border-b border-hairline flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white shadow-[0_8px_20px_-8px_rgba(16,185,129,0.8)] shrink-0">
              <Utensils className="w-[18px] h-[18px]" />
            </div>
            <div className="min-w-0">
              <h1 className="font-extrabold text-sm tracking-tight text-ink leading-tight truncate">
                Leftover<span className="hidden sm:inline"> Connector</span>
              </h1>
              <p className="text-[10px] text-slate-400 truncate">
                {currentUser ? (
                  <>
                    <span className="text-emerald-400 font-semibold capitalize">{currentUser.role}</span>
                    {' · '}
                    {currentUser.name}
                  </>
                ) : (
                  'Guest Mode'
                )}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {!currentUser && (
              <>
                <NavLink to="/" end className={desktopLinkClass}>Home</NavLink>
                <NavLink to="/login" className={desktopLinkClass}>Login</NavLink>
              </>
            )}

            {role === 'donor' && (
              <>
                <NavLink to="/donor/dashboard" className={desktopLinkClass}>Dashboard</NavLink>
                <NavLink to="/donor/new" className={desktopLinkClass}>Post Surplus</NavLink>
              </>
            )}

            {role === 'ngo' && (
              <>
                <NavLink to="/ngo/feed" className={desktopLinkClass}>Feed & Map</NavLink>
                <NavLink to="/ngo/claims" className={desktopLinkClass}>My Claims</NavLink>
              </>
            )}

            {role === 'admin' && (
              <>
                <NavLink to="/admin/approvals" className={desktopLinkClass}>Approvals</NavLink>
                <NavLink to="/admin/reports" className={desktopLinkClass}>Reports & Strikes</NavLink>
              </>
            )}

            {currentUser && (
              <NavLink to="/profile" className={desktopLinkClass}>Profile</NavLink>
            )}
          </nav>

          <div className="flex items-center gap-1.5 shrink-0">
            <ThemeToggle />
            <RoleSwitcher />
          </div>
        </header>

        {/* Suspension Banner if suspended */}
        {currentUser?.is_suspended && (
          <div className="bg-red-500/10 border-b border-red-500/25 px-4 md:px-8 py-3 flex items-center gap-3 text-red-200 text-xs">
            <ShieldAlert className="w-5 h-5 shrink-0 text-red-400" />
            <span>
              <strong className="font-semibold">Account suspended.</strong> Posting and claiming are
              disabled due to 3 safety strikes.
            </span>
          </div>
        )}

        {/* Main Content View */}
        <main className="flex-1 w-full px-4 sm:px-5 md:px-8 py-5 pb-28 md:pb-10">
          <div className="w-full max-w-4xl mx-auto animate-rise">{children}</div>
        </main>

        {/* Bottom Navigation (mobile only) */}
        <BottomNav />
      </div>
    </div>
  );
}
