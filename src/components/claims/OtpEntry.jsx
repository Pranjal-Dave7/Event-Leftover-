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
    <form onSubmit={handleSubmit} className="space-y-4 bg-slate-950/40 border border-slate-800 rounded-2xl p-4">
      <div className="flex items-center space-x-2 text-emerald-400">
        <KeyRound className="w-5 h-5" />
        <h4 className="font-semibold text-sm text-white">Donor Handover Verification</h4>
      </div>
      <p className="text-xs text-slate-400">
        Enter the 4-digit OTP provided by the pickup volunteer to confirm successful collection. (5 incorrect attempts lock entry for 15 minutes).
      </p>

      <div className="flex justify-center my-2">
        <input
          type="text"
          maxLength={4}
          placeholder="••••"
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
          className="w-36 text-center tracking-[1em] text-2xl font-mono bg-slate-900 border border-slate-700 rounded-xl py-3 text-emerald-400 focus:outline-none focus:border-emerald-500 placeholder:tracking-normal placeholder:text-slate-600"
          required
        />
      </div>

      <Button type="submit" disabled={loading || otp.length !== 4}>
        <ShieldCheck className="w-4 h-4 mr-1.5" />
        {loading ? 'Verifying OTP...' : 'Confirm Collection'}
      </Button>
    </form>
  );
}
