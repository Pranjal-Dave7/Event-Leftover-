import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { WarningBanner } from '../../components/ui/WarningBanner';
import { useNavigate } from 'react-router-dom';
import { Shield, LogOut, Mail, Phone, Building2, AlertTriangle } from 'lucide-react';

export function ProfilePage() {
  const { currentUser, handleSignOut } = useAppState();
  const navigate = useNavigate();

  if (!currentUser) {
    return (
      <div className="surface-panel rounded-2xl p-8 flex flex-col items-center justify-center text-center">
        <p className="text-xs text-slate-400 mb-4">You are not logged in.</p>
        <Button onClick={() => navigate('/login')} size="sm" fullWidth={false}>Log In</Button>
      </div>
    );
  }

  const logout = async () => {
    await handleSignOut();
    navigate('/');
  };

  const initials = currentUser.name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="space-y-5">
      {/* Identity header */}
      <div className="surface-panel rounded-2xl p-5 flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-extrabold text-lg shadow-[0_10px_24px_-10px_rgba(16,185,129,0.8)] shrink-0">
          {initials}
        </div>
        <div className="min-w-0">
          <h2 className="font-extrabold text-base text-ink truncate">{currentUser.name}</h2>
          <p className="text-xs text-slate-400 truncate">{currentUser.organization}</p>
          <div className="flex flex-wrap items-center gap-1.5 mt-2">
            <Badge variant="info" className="capitalize">{currentUser.role}</Badge>
            <Badge
              variant={currentUser.verification_status === 'approved' ? 'success' : 'warning'}
              className="capitalize"
              dot
            >
              {currentUser.verification_status}
            </Badge>
          </div>
        </div>
      </div>

      <Card className="space-y-3">
        <h3 className="font-bold text-xs text-ink flex items-center gap-2 border-b border-hairline pb-3">
          <Shield className="w-4 h-4 text-emerald-400" />
          Account &amp; Compliance
        </h3>

        <div className="space-y-2.5 text-xs">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-slate-400">
              <Mail className="w-3.5 h-3.5" /> Email
            </span>
            <span className="font-semibold text-slate-100 truncate">{currentUser.email}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-slate-400">
              <Phone className="w-3.5 h-3.5" /> Phone
            </span>
            <span className="font-semibold text-slate-100">{currentUser.phone}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-slate-400">
              <Building2 className="w-3.5 h-3.5" /> Organization
            </span>
            <span className="font-semibold text-slate-100 truncate">{currentUser.organization}</span>
          </div>
          {currentUser.role === 'donor' && (
            <>
              <div className="border-t border-hairline my-1" />
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-400">Safety strikes</span>
                <span className="inline-flex items-center gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className={`w-2.5 h-2.5 rounded-full ${
                        i < (currentUser.strike_count || 0)
                          ? 'bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.6)]'
                          : 'bg-hairline'
                      }`}
                    />
                  ))}
                  <span
                    className={`ml-1 font-bold tabular ${
                      currentUser.strike_count > 0 ? 'text-red-400' : 'text-emerald-400'
                    }`}
                  >
                    {currentUser.strike_count} / 3
                  </span>
                </span>
              </div>
            </>
          )}
        </div>

        {currentUser.is_suspended && (
          <WarningBanner variant="danger" className="mt-3">
            <AlertTriangle className="w-3.5 h-3.5 inline mr-1 -mt-0.5" />
            Account is suspended due to safety reports. Posting and claiming are disabled.
          </WarningBanner>
        )}
      </Card>

      <Button variant="danger" onClick={logout} size="sm" fullWidth={false} className="px-5">
        <LogOut className="w-4 h-4" />
        Sign Out
      </Button>
    </div>
  );
}
