import React from 'react';
import { PackageOpen } from 'lucide-react';

export function EmptyState({
  title = 'No items found',
  description = 'Check back later for new listings.',
  icon: Icon = PackageOpen,
  action
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 py-10 rounded-2xl border border-dashed border-hairline bg-surface/50 animate-rise">
      <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4 shadow-[0_0_30px_-10px_rgba(16,185,129,0.35)]">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="font-bold text-sm text-slate-100 mb-1">{title}</h3>
      <p className="text-xs text-slate-400 max-w-xs leading-relaxed">{description}</p>
      {action && <div className="mt-5 w-full max-w-[220px]">{action}</div>}
    </div>
  );
}
