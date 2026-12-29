import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { useNavigate } from 'react-router-dom';
import { User, Shield, AlertTriangle, LogOut } from 'lucide-react';

export function ProfilePage() {
  const { currentUser, handleSignOut } = useAppState();
  const navigate = useNavigate();

  if (!currentUser) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
        <p className="text-xs text-slate-400 mb-3">You are not logged in.</p>
        <Button onClick={() => navigate('/login')}>Log In</Button>
      </div>
    );
  }

  const logout = async () => {
    await handleSignOut();
    navigate('/');
  };

  return (
    <div className="flex-1 flex flex-col space-y-4 py-2">
      <div className="flex items-center space-x-3 bg-slate-900 border border-slate-800 rounded-2xl p-4">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
          <User className="w-6 h-6" />
        </div>
        <div>
          <h2 className="font-bold text-sm text-white">{currentUser.name}</h2>
          <p className="text-xs text-slate-400">{currentUser.organization}</p>
          <div className="flex items-center space-x-2 mt-1.5">
            <Badge variant="info" className="capitalize">{currentUser.role}</Badge>
            <Badge variant={currentUser.verification_status === 'approved' ? 'success' : 'warning'} className="capitalize">
              {currentUser.verification_status}
            </Badge>
          </div>
        </div>
      </div>

      <Card className="space-y-3 text-xs">
        <h3 className="font-semibold text-slate-200 border-b border-slate-800 pb-2 flex items-center space-x-1.5">
          <Shield className="w-4 h-4 text-emerald-400" />
          <span>Account Credentials & Compliance</span>
        </h3>
        <div className="flex justify-between py-1">
          <span className="text-slate-400">Email:</span>
          <span className="text-slate-200 font-medium">{currentUser.email}</span>
        </div>
        <div className="flex justify-between py-1">
          <span className="text-slate-400">Phone:</span>
          <span className="text-slate-200 font-medium">{currentUser.phone}</span>
        </div>
        {currentUser.role === 'donor' && (
          <div className="flex justify-between py-1 items-center">
            <span className="text-slate-400">Safety Strikes:</span>
            <span className={`font-semibold ${currentUser.strike_count > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
              {currentUser.strike_count} / 3 strikes
            </span>
          </div>
        )}
        {currentUser.is_suspended && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-2.5 text-red-300 flex items-center space-x-2 mt-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-red-400" />
            <span>Account is currently suspended due to safety reports.</span>
          </div>
        )}
      </Card>

      <div className="pt-2">
        <Button variant="danger" onClick={logout}>
          <LogOut className="w-4 h-4 mr-1.5" />
          <span>Sign Out</span>
        </Button>
      </div>
    </div>
  );
}
