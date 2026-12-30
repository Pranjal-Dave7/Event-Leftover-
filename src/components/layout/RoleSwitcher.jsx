import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Users, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function RoleSwitcher() {
  const { currentUser, snapshot, handleSwitchUser } = useAppState();
  const navigate = useNavigate();

  const users = snapshot.users || [];

  const handleChange = async (e) => {
    const userId = e.target.value;
    if (!userId) return;
    await handleSwitchUser(userId);

    const targetUser = users.find((u) => u.id === userId);
    if (targetUser?.role === 'donor') navigate('/donor/dashboard');
    else if (targetUser?.role === 'ngo') navigate('/ngo/feed');
    else if (targetUser?.role === 'admin') navigate('/admin/approvals');
    else navigate('/');
  };

  return (
    <div
      className="flex items-center gap-1.5 bg-surface-2/90 border border-hairline rounded-xl px-2 py-1.5 shadow-sm"
      title="Quick Role Switcher for Teammates"
    >
      <Users className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
      <select
        value={currentUser?.id || ''}
        onChange={handleChange}
        aria-label="Switch demo role"
        className="bg-transparent text-[11px] font-medium text-slate-200 focus:outline-none focus:ring-0 cursor-pointer max-w-[76px] sm:max-w-[170px] truncate"
      >
        {users.map((u) => (
          <option key={u.id} value={u.id} className="bg-surface text-slate-100">
            {u.name} ({u.role}{u.strike_count > 0 ? ` · ${u.strike_count} strike` : ''})
          </option>
        ))}
      </select>
      <ChevronDown className="w-3 h-3 text-slate-500 shrink-0 pointer-events-none" />
    </div>
  );
}
