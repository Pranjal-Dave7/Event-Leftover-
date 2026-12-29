import React from 'react';

export function Card({ children, className = '', ...props }) {
  return (
    <div className={`bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-sm ${className}`} {...props}>
      {children}
    </div>
  );
}
