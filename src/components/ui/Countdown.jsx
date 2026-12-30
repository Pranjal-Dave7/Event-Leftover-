import React from 'react';
import { useCountdown } from '../../hooks/useCountdown';
import { Clock } from 'lucide-react';

export function Countdown({ expiresAt, className = '', showIcon = true }) {
  const { timeLeftStr, isExpired, minutesLeft } = useCountdown(expiresAt);
  const urgent = !isExpired && minutesLeft < 60;

  const tone = isExpired
    ? 'bg-red-500/10 text-red-300 border-red-500/25'
    : urgent
      ? 'bg-amber-500/10 text-amber-300 border-amber-500/25'
      : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold tabular ${tone} ${className}`}
      title={isExpired ? 'Pickup window has closed' : 'Time remaining for pickup'}
    >
      {showIcon && <Clock className="w-3.5 h-3.5 shrink-0" />}
      <span>{timeLeftStr}</span>
    </span>
  );
}
