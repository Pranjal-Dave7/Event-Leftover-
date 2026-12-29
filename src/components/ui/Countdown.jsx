import React from 'react';
import { useCountdown } from '../../hooks/useCountdown';
import { Clock } from 'lucide-react';

export function Countdown({ expiresAt, className = '' }) {
  const { timeLeftStr, isExpired } = useCountdown(expiresAt);

  return (
    <div className={`inline-flex items-center space-x-1.5 text-xs font-medium ${isExpired ? 'text-red-400' : 'text-amber-400'} ${className}`}>
      <Clock className="w-3.5 h-3.5 shrink-0" />
      <span>{timeLeftStr}</span>
    </div>
  );
}
