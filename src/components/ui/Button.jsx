import React from 'react';

const sizes = {
  sm: 'py-1.5 px-3 text-xs rounded-lg gap-1.5',
  md: 'py-2.5 px-4 text-sm rounded-xl gap-2',
  lg: 'py-3 px-5 text-sm rounded-xl gap-2'
};

const variants = {
  primary:
    'bg-gradient-to-b from-emerald-500 to-emerald-600 text-white shadow-[0_8px_20px_-8px_rgba(16,185,129,0.65)] hover:from-emerald-400 hover:to-emerald-500 active:scale-[0.99]',
  secondary:
    'bg-surface-2 text-slate-200 border border-hairline hover:bg-[#1d2c3e] hover:border-slate-600 active:scale-[0.99]',
  danger:
    'bg-gradient-to-b from-red-500 to-red-600 text-white shadow-[0_8px_20px_-8px_rgba(239,68,68,0.55)] hover:from-red-400 hover:to-red-500 active:scale-[0.99]',
  outline:
    'bg-transparent border border-hairline text-slate-300 hover:bg-surface-2 hover:text-ink active:scale-[0.99]',
  ghost:
    'bg-transparent text-slate-300 hover:bg-surface-2 hover:text-ink'
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = true,
  className = '',
  ...props
}) {
  return (
    <button
      className={`inline-flex items-center justify-center font-semibold leading-none transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 ${
        fullWidth ? 'w-full' : 'w-auto'
      } ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
