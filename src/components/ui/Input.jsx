import React, { useId } from 'react';

const fieldClass = (error) =>
  `w-full bg-canvas/80 border ${
    error
      ? 'border-red-500/60 focus:border-red-400'
      : 'border-hairline hover:border-slate-600 focus:border-emerald-400/70'
  } rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.25)_inset]`;

export function Input({ label, error, hint, className = '', id, ...props }) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-semibold text-slate-300">
          {label}
        </label>
      )}
      <input id={inputId} className={`${fieldClass(error)} ${className}`} {...props} />
      {error ? (
        <p className="text-[11px] text-red-400 font-medium">{error}</p>
      ) : hint ? (
        <p className="text-[11px] text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
}
