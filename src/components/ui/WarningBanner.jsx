import React from 'react';
import { AlertTriangle } from 'lucide-react';

export function WarningBanner({ children, className = '' }) {
  return (
    <div className={`bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 flex items-start space-x-3 text-amber-200 text-xs ${className}`}>
      <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
      <div className="flex-1 leading-relaxed">{children}</div>
    </div>
  );
}
