import React from 'react';

const variants = {
  default: 'bg-slate-500/10 text-slate-300 border-slate-500/20',
  success: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
  warning: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
  danger: 'bg-red-500/10 text-red-300 border-red-500/25',
  info: 'bg-sky-500/10 text-sky-300 border-sky-500/25'
};

export function Badge({ children, variant = 'default', dot = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide border capitalize whitespace-nowrap ${variants[variant]} ${className}`}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            variant === 'success'
              ? 'bg-emerald-400'
              : variant === 'warning'
                ? 'bg-amber-400'
                : variant === 'danger'
                  ? 'bg-red-400'
                  : variant === 'info'
                    ? 'bg-sky-400'
                    : 'bg-slate-400'
          }`}
        />
      )}
      {children}
    </span>
  );
}

export function statusVariant(status) {
  switch (status) {
    case 'live':
    case 'collected':
    case 'approved':
      return 'success';
    case 'claimed':
    case 'pending':
      return 'warning';
    case 'expired':
    case 'cancelled':
    case 'released':
    case 'suspended':
      return 'danger';
    default:
      return 'default';
  }
}
