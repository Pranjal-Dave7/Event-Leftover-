import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAppState } from '../../context/AppStateContext';

export function RoleGuard({ allowedRoles, children }) {
  const { currentUser, loading } = useAppState();

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 text-slate-400 text-sm">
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
