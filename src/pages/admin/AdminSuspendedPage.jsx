import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { api } from '../../services/api';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { RefreshCw } from 'lucide-react';

export function AdminSuspendedPage() {
  const { snapshot, refreshData } = useAppState();
  const suspendedDonors = (snapshot.users || []).filter((u) => u.is_suspended);

  const handleRestore = async (userId) => {
    try {
      await api.restoreAccount(userId);
      await refreshData();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="flex-1 flex flex-col space-y-4 py-2">
      <div>
        <h2 className="font-bold text-base text-white">Suspended Accounts</h2>
        <p className="text-xs text-slate-400">Manage accounts suspended due to safety strikes</p>
      </div>

      {suspendedDonors.length === 0 ? (
        <EmptyState
          title="No suspended accounts"
          description="All accounts are currently active."
        />
      ) : (
        <div className="space-y-3">
          {suspendedDonors.map((d) => (
            <Card key={d.id} className="space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-sm text-white">{d.name}</h3>
                  <p className="text-xs text-slate-400">{d.organization} • {d.email}</p>
                </div>
                <Badge variant="danger">Suspended</Badge>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-slate-400">Strike Count: <strong className="text-red-400">{d.strike_count} / 3</strong></span>
                <Button onClick={() => handleRestore(d.id)} className="text-xs py-1.5 px-3 w-auto">
                  <RefreshCw className="w-3.5 h-3.5 mr-1" />
                  <span>Restore Account</span>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
