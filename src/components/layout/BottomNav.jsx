import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAppState } from '../../context/AppStateContext';
import {
  Home,
  PlusCircle,
  LayoutList,
  ClipboardList,
  ShieldCheck,
  User,
  LogIn
} from 'lucide-react';

const itemClass = ({ isActive }) =>
  `relative flex flex-col items-center justify-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-semibold transition-all ${
    isActive
      ? 'text-emerald-300 bg-emerald-500/10'
      : 'text-slate-400 hover:text-slate-200'
  }`;

function NavItem({ to, icon: Icon, label, end = false }) {
  return (
    <NavLink to={to} end={end} className={itemClass}>
      {({ isActive }) => (
        <>
          {isActive && (
            <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full bg-emerald-400" />
          )}
          <Icon className="w-5 h-5" />
          <span>{label}</span>
        </>
      )}
    </NavLink>
  );
}

export function BottomNav() {
  const { currentUser } = useAppState();

  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-canvas/90 backdrop-blur-xl border-t border-hairline px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] flex items-center justify-around z-30 md:hidden"
      aria-label="Mobile navigation"
    >
      {!currentUser && (
        <>
          <NavItem to="/" icon={Home} label="Home" end />
          <NavItem to="/login" icon={LogIn} label="Login" />
        </>
      )}

      {currentUser?.role === 'donor' && (
        <>
          <NavItem to="/donor/dashboard" icon={LayoutList} label="Dashboard" />
          <NavItem to="/donor/new" icon={PlusCircle} label="Post Surplus" />
        </>
      )}

      {currentUser?.role === 'ngo' && (
        <>
          <NavItem to="/ngo/feed" icon={LayoutList} label="Feed & Map" />
          <NavItem to="/ngo/claims" icon={ClipboardList} label="My Claims" />
        </>
      )}

      {currentUser?.role === 'admin' && (
        <>
          <NavItem to="/admin/approvals" icon={ShieldCheck} label="Approvals" />
          <NavItem to="/admin/reports" icon={LayoutList} label="Reports" />
        </>
      )}

      {currentUser && <NavItem to="/profile" icon={User} label="Profile" />}
    </nav>
  );
}
