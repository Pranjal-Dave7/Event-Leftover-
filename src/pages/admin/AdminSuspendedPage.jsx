import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { api } from '../../services/api';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { PageHeader } from '../../components/ui/PageHeader';
import { ErrorBanner } from '../../components/ui/WarningBanner';
import { RefreshCw, ShieldCheck } from 'lucide-react';

export function AdminSuspendedPage() {
  const { snapshot, refreshData } = useAppState();
  const [error, setError] = useState('');
  const suspendedDonors = (snapshot.users || []).filter((u) => u.is_suspended);

  const handleRestore = async (userId) => {
    setError('');
    try {
      await api.restoreAccount(userId);
      await refreshData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Admin console"
        title="Suspended Accounts"
        subtitle="Restore donors once safety concerns have been reviewed."
      />

      <ErrorBanner>{error}</ErrorBanner>

      {suspendedDonors.length === 0 ? (
        <EmptyState
          title="No suspended accounts"
          description="All accounts are currently active."
          icon={ShieldCheck}
        />
      ) : (
        <div className="space-y-3">
          {suspendedDonors.map((d) => (
            <Card key={d.id} className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-sm text-ink">{d.name}</h3>
                  <p className="text-xs text-slate-400">{d.organization} · {d.email}</p>
                </div>
                <Badge variant="danger" dot>Suspended</Badge>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-slate-400">
                  Strike count: <strong className="text-red-400 tabular">{d.strike_count} / 3</strong>
                </span>
                <Button size="sm" onClick={() => handleRestore(d.id)}>
                  <RefreshCw className="w-3.5 h-3.5" />
                  Restore Account
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
