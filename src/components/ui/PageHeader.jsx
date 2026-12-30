import React from 'react';

export function PageHeader({ title, subtitle, eyebrow, action, className = '' }) {
  return (
    <div className={`flex items-start justify-between gap-3 ${className}`}>
      <div className="min-w-0">
        {eyebrow && (
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-400 mb-1">
            {eyebrow}
          </p>
        )}
        <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-ink leading-tight">
          {title}
        </h2>
        {subtitle && <p className="text-xs text-slate-400 mt-1 leading-relaxed">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
