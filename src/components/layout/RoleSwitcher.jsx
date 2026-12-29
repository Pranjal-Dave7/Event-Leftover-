import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function RoleSwitcher() {
  const { currentUser, snapshot, handleSwitchUser } = useAppState();
  const navigate = useNavigate();

  const users = snapshot.users || [];

  const handleChange = async (e) => {
    const userId = e.target.value;
    if (!userId) return;
    await handleSwitchUser(userId);
    
    // Auto-navigate to appropriate default page for role
    const targetUser = users.find((u) => u.id === userId);
    if (targetUser?.role === 'donor') navigate('/donor/dashboard');
    else if (targetUser?.role === 'ngo') navigate('/ngo/feed');
    else if (targetUser?.role === 'admin') navigate('/admin/approvals');
    else navigate('/');
  };

  return (
    <div className="flex items-center space-x-1 bg-slate-800 border border-slate-700/80 rounded-lg px-2 py-1 shadow-inner">
      <Users className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
      <select
        value={currentUser?.id || ''}
        onChange={handleChange}
        className="bg-transparent text-xs text-slate-200 focus:outline-none cursor-pointer pr-1"
        title="Quick Role Switcher for Teammates"
      >
        {users.map((u) => (
          <option key={u.id} value={u.id} className="bg-slate-900 text-slate-100">
            {u.name} ({u.role}{u.strike_count > 0 ? ` • ${u.strike_count} strike` : ''})
          </option>
        ))}
      </select>
    </div>
  );
}
