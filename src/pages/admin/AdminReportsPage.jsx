import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { api } from '../../services/api';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { ShieldAlert, RefreshCw } from 'lucide-react';

export function AdminReportsPage() {
  const { snapshot, refreshData } = useAppState();

  const reports = (snapshot.reports || []).filter((r) => r.status === 'pending');
  const users = snapshot.users || [];

  const handleDismiss = async (reportId) => {
    try {
      await api.dismissReport(reportId);
      await refreshData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleRestore = async (userId) => {
    try {
      await api.restoreAccount(userId);
      await refreshData();
    } catch (err) {
      alert(err.message);
    }
  };

  const suspendedDonors = users.filter((u) => u.is_suspended);

  return (
    <div className="flex-1 flex flex-col space-y-6 py-2">
      <div className="space-y-4">
        <div>
          <h2 className="font-bold text-base text-white">Pending Reports & Strikes</h2>
          <p className="text-xs text-slate-400">Review quality reports and dismiss false claims</p>
        </div>

        {reports.length === 0 ? (
          <EmptyState
            title="No pending reports"
            description="All pickup food quality reports have been reviewed."
          />
        ) : (
          <div className="space-y-3">
            {reports.map((rep) => {
              const donor = users.find((u) => u.id === rep.donor_id);
              return (
                <Card key={rep.id} className="space-y-3 border-red-500/30">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2">
                      <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
                      <div>
                        <h3 className="font-semibold text-sm text-white">Donor: {donor?.name || 'Unknown'}</h3>
                        <p className="text-[11px] text-slate-400">{donor?.organization}</p>
                      </div>
                    </div>
                    <Badge variant="danger">Strike Added</Badge>
                  </div>

                  <p className="text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                    "{rep.reason}"
                  </p>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-slate-400">Current Strikes: <strong className="text-red-400">{donor?.strike_count || 0}</strong></span>
                    <Button variant="outline" onClick={() => handleDismiss(rep.id)} className="text-xs py-1.5 px-3 w-auto text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/10">
                      Dismiss Report & Remove Strike
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      <div className="space-y-4 pt-4 border-t border-slate-800">
        <div>
          <h2 className="font-bold text-base text-white">Suspended Accounts (3 Strikes)</h2>
          <p className="text-xs text-slate-400">Manage accounts suspended due to safety strikes</p>
        </div>

        {suspendedDonors.length === 0 ? (
          <EmptyState
            title="No suspended accounts"
            description="All donor accounts are in good standing."
          />
        ) : (
          <div className="space-y-3">
            {suspendedDonors.map((d) => (
              <Card key={d.id} className="space-y-3 border-amber-500/30">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-sm text-white">{d.name}</h3>
                    <p className="text-xs text-slate-400">{d.organization}</p>
                  </div>
                  <Badge variant="danger">Suspended</Badge>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-slate-400">Strikes: <strong className="text-red-400">{d.strike_count}</strong></span>
                  <Button onClick={() => handleRestore(d.id)} className="text-xs py-1.5 px-3 w-auto bg-emerald-600 hover:bg-emerald-500">
                    <RefreshCw className="w-3.5 h-3.5 mr-1" />
                    <span>Restore Account</span>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
