import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { api } from '../../services/api';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { PageHeader } from '../../components/ui/PageHeader';
import { ErrorBanner } from '../../components/ui/WarningBanner';
import { ShieldAlert, RefreshCw, ShieldCheck } from 'lucide-react';

export function AdminReportsPage() {
  const { snapshot, refreshData } = useAppState();
  const [error, setError] = useState('');

  const reports = (snapshot.reports || []).filter((r) => r.status === 'pending');
  const users = snapshot.users || [];
  const suspendedDonors = users.filter((u) => u.is_suspended);

  const runAction = async (fn) => {
    setError('');
    try {
      await fn();
      await refreshData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Admin console"
        title="Reports & Strikes"
        subtitle="Review quality reports, dismiss false claims, and manage suspended donors."
      />

      <ErrorBanner>{error}</ErrorBanner>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-ink">Pending Reports</h3>
          <Badge variant={reports.length ? 'danger' : 'default'}>{reports.length} pending</Badge>
        </div>

        {reports.length === 0 ? (
          <EmptyState
            title="No pending reports"
            description="All pickup food quality reports have been reviewed."
            icon={ShieldCheck}
          />
        ) : (
          <div className="space-y-3">
            {reports.map((rep) => {
              const donor = users.find((u) => u.id === rep.donor_id);
              return (
                <Card key={rep.id} className="space-y-3 border-red-500/25">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 shrink-0">
                        <ShieldAlert className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-ink">
                          Donor: {donor?.name || 'Unknown'}
                        </h4>
                        <p className="text-[11px] text-slate-400">{donor?.organization}</p>
                      </div>
                    </div>
                    <Badge variant="danger">Strike added</Badge>
                  </div>

                  <p className="text-xs text-slate-300 bg-canvas/70 border border-hairline p-3 rounded-xl italic leading-relaxed">
                    &ldquo;{rep.reason}&rdquo;
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-slate-400">
                      Current strikes:{' '}
                      <strong className="text-red-400 tabular">{donor?.strike_count || 0} / 3</strong>
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => runAction(() => api.dismissReport(rep.id))}
                      className="text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/10"
                    >
                      Dismiss &amp; Remove Strike
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      <section className="space-y-3 pt-5 border-t border-hairline">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-ink">Suspended Accounts</h3>
          <Badge variant={suspendedDonors.length ? 'warning' : 'default'}>
            {suspendedDonors.length} suspended
          </Badge>
        </div>

        {suspendedDonors.length === 0 ? (
          <EmptyState
            title="No suspended accounts"
            description="All donor accounts are in good standing."
            icon={ShieldCheck}
          />
        ) : (
          <div className="space-y-3">
            {suspendedDonors.map((d) => (
              <Card key={d.id} className="space-y-3 border-amber-500/25">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-bold text-sm text-ink">{d.name}</h4>
                    <p className="text-xs text-slate-400">{d.organization}</p>
                  </div>
                  <Badge variant="danger" dot>Suspended</Badge>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-slate-400">
                    Strikes: <strong className="text-red-400 tabular">{d.strike_count} / 3</strong>
                  </span>
                  <Button
                    size="sm"
                    onClick={() => runAction(() => api.restoreAccount(d.id))}
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Restore Account
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
