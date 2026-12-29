import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { api } from '../../services/api';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { ShieldCheck, CheckCircle } from 'lucide-react';

export function AdminNgoApprovalsPage() {
  const { snapshot, refreshData } = useAppState();

  const pendingNgos = (snapshot.users || []).filter(
    (u) => u.role === 'ngo' && u.verification_status === 'pending'
  );

  const handleApprove = async (userId) => {
    try {
      await api.approveNgo(userId);
      await refreshData();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="flex-1 flex flex-col space-y-4 py-2">
      <div>
        <h2 className="font-bold text-base text-white">NGO Approvals</h2>
        <p className="text-xs text-slate-400">Verify new NGO registration requests</p>
      </div>

      {pendingNgos.length === 0 ? (
        <EmptyState
          title="No pending NGO approvals"
          description="All registered NGO accounts are verified."
        />
      ) : (
        <div className="space-y-3">
          {pendingNgos.map((ngo) => (
            <Card key={ngo.id} className="space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-sm text-white">{ngo.name}</h3>
                  <p className="text-xs text-slate-400">{ngo.organization}</p>
                </div>
                <Badge variant="warning">Pending</Badge>
              </div>

              <div className="text-xs text-slate-300 space-y-1 bg-slate-950/50 p-2.5 rounded-xl border border-slate-800">
                <p><span className="text-slate-400">Email:</span> {ngo.email}</p>
                <p><span className="text-slate-400">Phone:</span> {ngo.phone}</p>
              </div>

              <Button onClick={() => handleApprove(ngo.id)} className="text-xs py-2">
                <CheckCircle className="w-4 h-4 mr-1" />
                <span>Approve NGO Account</span>
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
