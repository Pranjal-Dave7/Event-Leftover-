import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { api } from '../../services/api';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { PageHeader } from '../../components/ui/PageHeader';
import { ErrorBanner } from '../../components/ui/WarningBanner';
import { ShieldCheck, CheckCircle, Mail, Phone } from 'lucide-react';

export function AdminNgoApprovalsPage() {
  const { snapshot, refreshData } = useAppState();
  const [error, setError] = useState('');

  const pendingNgos = (snapshot.users || []).filter(
    (u) => u.role === 'ngo' && u.verification_status === 'pending'
  );

  const handleApprove = async (userId) => {
    setError('');
    try {
      await api.approveNgo(userId);
      await refreshData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Admin console"
        title="NGO Approvals"
        subtitle="Verify registration requests before granting feed and claim access."
      />

      <ErrorBanner>{error}</ErrorBanner>

      {pendingNgos.length === 0 ? (
        <EmptyState
          title="No pending NGO approvals"
          description="All registered NGO accounts are verified."
          icon={ShieldCheck}
        />
      ) : (
        <div className="space-y-3">
          {pendingNgos.map((ngo) => (
            <Card key={ngo.id} className="space-y-3.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-sm text-ink">{ngo.name}</h3>
                  <p className="text-xs text-slate-400">{ngo.organization}</p>
                </div>
                <Badge variant="warning" dot>Pending</Badge>
              </div>

              <div className="bg-canvas/70 border border-hairline rounded-xl p-3 text-xs text-slate-300 space-y-1.5">
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-emerald-400" />
                  {ngo.email}
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  {ngo.phone}
                </p>
              </div>

              <Button onClick={() => handleApprove(ngo.id)} size="sm" fullWidth={false}>
                <CheckCircle className="w-4 h-4" />
                Approve NGO Account
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
