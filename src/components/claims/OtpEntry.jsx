import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { KeyRound, ShieldCheck } from 'lucide-react';

export function OtpEntry({ onVerify, loading }) {
  const [otp, setOtp] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (otp.length !== 4) return;
    onVerify(otp);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="surface-panel rounded-2xl p-5 space-y-4 border-emerald-500/20"
    >
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
          <KeyRound className="w-4 h-4" />
        </div>
        <div>
          <h4 className="font-bold text-sm text-ink">Donor Handover Verification</h4>
          <p className="text-[11px] text-slate-400">Confirm the 4-digit OTP from the pickup volunteer</p>
        </div>
      </div>

      <div className="flex justify-center py-1">
        <input
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={4}
          placeholder="0000"
          aria-label="4-digit pickup OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
          className="w-44 text-center tracking-[0.45em] text-3xl font-extrabold tabular bg-canvas border border-hairline rounded-xl py-3.5 pl-3 text-emerald-300 focus:border-emerald-400/70 focus:outline-none placeholder:text-slate-500"
          required
        />
      </div>

      <p className="text-[11px] text-slate-500 text-center">
        5 incorrect attempts lock entry for 15 minutes.
      </p>

      <Button type="submit" disabled={loading || otp.length !== 4}>
        <ShieldCheck className="w-4 h-4" />
        {loading ? 'Verifying OTP...' : 'Confirm Collection'}
      </Button>
    </form>
  );
}
