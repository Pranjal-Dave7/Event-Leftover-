import React from 'react';
import { Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

export function RoleGuard({ allowedRoles, children }) {
  const { currentUser, loading } = useAppState();

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-slate-400 text-xs font-medium">
        <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
        Loading session...
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    // Redirect based on user role if unauthorized
    if (currentUser.role === 'donor') return <Navigate to="/donor/dashboard" replace />;
    if (currentUser.role === 'ngo') return <Navigate to="/ngo/feed" replace />;
    if (currentUser.role === 'admin') return <Navigate to="/admin/approvals" replace />;
    return <Navigate to="/" replace />;
  }

  return children;
}
