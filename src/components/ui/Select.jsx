import React, { useId } from 'react';

export function Select({ label, error, hint, children, className = '', id, ...props }) {
  const generatedId = useId();
  const selectId = id || generatedId;

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label htmlFor={selectId} className="block text-xs font-semibold text-slate-300">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={`w-full bg-canvas/80 border ${
          error
            ? 'border-red-500/60'
            : 'border-hairline hover:border-slate-600 focus:border-emerald-400/70'
        } rounded-xl px-3.5 py-2.5 text-sm text-slate-100 transition-colors cursor-pointer ${
          label ? '' : 'py-1.5 text-xs'
        } ${className}`}
        {...props}
      >
        {children}
      </select>
      {error ? (
        <p className="text-[11px] text-red-400 font-medium">{error}</p>
      ) : hint ? (
        <p className="text-[11px] text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
}
