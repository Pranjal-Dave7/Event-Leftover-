import { useState, useEffect } from 'react';
import { formatTimeLeft } from '../utils/format';
import { useAppState } from '../context/AppStateContext';

export function useCountdown(expiresAt) {
  const { tick } = useAppState();
  const [timeLeftStr, setTimeLeftStr] = useState('');
  const [isExpired, setIsExpired] = useState(false);
  const [minutesLeft, setMinutesLeft] = useState(Infinity);

  useEffect(() => {
    const diff = new Date(expiresAt).getTime() - Date.now();
    setIsExpired(diff <= 0);
    setMinutesLeft(diff / 60000);
    setTimeLeftStr(formatTimeLeft(expiresAt));
  }, [expiresAt, tick]);

  return { timeLeftStr, isExpired, minutesLeft };
}
