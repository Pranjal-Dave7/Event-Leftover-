import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAppState } from '../../context/AppStateContext';
import { Home, PlusCircle, LayoutList, Map, ShieldCheck, User, LogIn } from 'lucide-react';

export function BottomNav() {
  const { currentUser } = useAppState();

  if (!currentUser) {
    return (
      <nav className="absolute bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 p-3 flex justify-around items-center z-30">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex flex-col items-center text-xs ${isActive ? 'text-emerald-400 font-medium' : 'text-slate-400 hover:text-slate-200'}`
          }
        >
          <Home className="w-5 h-5 mb-1" />
          <span>Home</span>
        </NavLink>
        <NavLink
          to="/login"
          className={({ isActive }) =>
            `flex flex-col items-center text-xs ${isActive ? 'text-emerald-400 font-medium' : 'text-slate-400 hover:text-slate-200'}`
          }
        >
          <LogIn className="w-5 h-5 mb-1" />
          <span>Login</span>
        </NavLink>
      </nav>
    );
  }

  const role = currentUser.role;

  return (
    <nav className="absolute bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 px-2 py-2 flex justify-around items-center z-30">
      {role === 'donor' && (
        <>
          <NavLink
            to="/donor/dashboard"
            className={({ isActive }) =>
              `flex flex-col items-center text-[11px] ${isActive ? 'text-emerald-400 font-medium' : 'text-slate-400 hover:text-slate-200'}`
            }
          >
            <LayoutList className="w-5 h-5 mb-0.5" />
            <span>Dashboard</span>
          </NavLink>
          <NavLink
            to="/donor/new"
            className={({ isActive }) =>
              `flex flex-col items-center text-[11px] ${isActive ? 'text-emerald-400 font-medium' : 'text-slate-400 hover:text-slate-200'}`
            }
          >
            <PlusCircle className="w-5 h-5 mb-0.5" />
            <span>Post Surplus</span>
          </NavLink>
        </>
      )}

      {role === 'ngo' && (
        <>
          <NavLink
            to="/ngo/feed"
            className={({ isActive }) =>
              `flex flex-col items-center text-[11px] ${isActive ? 'text-emerald-400 font-medium' : 'text-slate-400 hover:text-slate-200'}`
            }
          >
            <LayoutList className="w-5 h-5 mb-0.5" />
            <span>Feed & Map</span>
          </NavLink>
          <NavLink
            to="/ngo/claims"
            className={({ isActive }) =>
              `flex flex-col items-center text-[11px] ${isActive ? 'text-emerald-400 font-medium' : 'text-slate-400 hover:text-slate-200'}`
            }
          >
            <Map className="w-5 h-5 mb-0.5" />
            <span>My Claims</span>
          </NavLink>
        </>
      )}

      {role === 'admin' && (
        <>
          <NavLink
            to="/admin/approvals"
            className={({ isActive }) =>
              `flex flex-col items-center text-[11px] ${isActive ? 'text-emerald-400 font-medium' : 'text-slate-400 hover:text-slate-200'}`
            }
          >
            <ShieldCheck className="w-5 h-5 mb-0.5" />
            <span>Approvals</span>
          </NavLink>
          <NavLink
            to="/admin/reports"
            className={({ isActive }) =>
              `flex flex-col items-center text-[11px] ${isActive ? 'text-emerald-400 font-medium' : 'text-slate-400 hover:text-slate-200'}`
            }
          >
            <LayoutList className="w-5 h-5 mb-0.5" />
            <span>Reports & Strikes</span>
          </NavLink>
        </>
      )}

      <NavLink
        to="/profile"
        className={({ isActive }) =>
          `flex flex-col items-center text-[11px] ${isActive ? 'text-emerald-400 font-medium' : 'text-slate-400 hover:text-slate-200'}`
        }
      >
        <User className="w-5 h-5 mb-0.5" />
        <span>Profile</span>
      </NavLink>
    </nav>
  );
}
