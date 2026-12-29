import React from 'react';

export function Button({ children, variant = 'primary', className = '', ...props }) {
  const base = 'w-full py-2.5 px-4 rounded-xl font-medium text-sm transition-all flex items-center justify-center space-x-2 shadow-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-900/30',
    secondary: 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700',
    danger: 'bg-red-600 hover:bg-red-500 text-white shadow-red-900/30',
    outline: 'border border-slate-700 hover:bg-slate-800 text-slate-300'
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
