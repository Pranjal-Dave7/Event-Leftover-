import React from 'react';
import { ArrowLeft } from 'lucide-react';

export function BackLink({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-emerald-300 transition-colors cursor-pointer w-fit"
    >
      <ArrowLeft className="w-4 h-4" />
      {children}
    </button>
  );
}
