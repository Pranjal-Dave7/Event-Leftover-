import React from 'react';

export function Card({ children, className = '', interactive = false, ...props }) {
  return (
    <div
      className={`surface-panel rounded-2xl p-4 sm:p-5 ${
        interactive
          ? 'cursor-pointer transition-all duration-200 hover:border-emerald-500/35 hover:shadow-[0_16px_36px_-20px_rgba(16,185,129,0.35)] hover:-translate-y-0.5'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
