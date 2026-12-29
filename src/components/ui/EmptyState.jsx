import React from 'react';
import { PackageOpen } from 'lucide-react';

export function EmptyState({ title = 'No items found', description = 'Check back later for new listings.' }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-slate-900/50 border border-slate-800/80 rounded-2xl my-4">
      <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-400 mb-3">
        <PackageOpen className="w-6 h-6" />
      </div>
      <h3 className="font-semibold text-sm text-slate-200 mb-1">{title}</h3>
      <p className="text-xs text-slate-400 max-w-xs">{description}</p>
    </div>
  );
}
