import React from 'react';
import { AlertTriangle, Info, XCircle } from 'lucide-react';

const tones = {
  warning: {
    wrap: 'bg-amber-500/10 border-amber-500/25 text-amber-100',
    icon: 'text-amber-400',
    Icon: AlertTriangle
  },
  danger: {
    wrap: 'bg-red-500/10 border-red-500/25 text-red-100',
    icon: 'text-red-400',
    Icon: XCircle
  },
  info: {
    wrap: 'bg-sky-500/10 border-sky-500/25 text-sky-100',
    icon: 'text-sky-400',
    Icon: Info
  }
};

export function WarningBanner({ children, variant = 'warning', className = '' }) {
  const tone = tones[variant] || tones.warning;
  const Icon = tone.Icon;

  return (
    <div
      className={`flex items-start gap-3 rounded-xl border p-3.5 text-xs leading-relaxed ${tone.wrap} ${className}`}
      role={variant === 'danger' ? 'alert' : 'status'}
    >
      <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${tone.icon}`} />
      <div className="flex-1">{children}</div>
    </div>
  );
}

export function ErrorBanner({ children, className = '' }) {
  if (!children) return null;
  return <WarningBanner variant="danger" className={className}>{children}</WarningBanner>;
}
