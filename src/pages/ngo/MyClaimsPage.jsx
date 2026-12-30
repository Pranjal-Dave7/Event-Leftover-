import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAppState } from '../../context/AppStateContext';
import { Card } from '../../components/ui/Card';
import { Badge, statusVariant } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { PageHeader } from '../../components/ui/PageHeader';
import { ErrorBanner, WarningBanner } from '../../components/ui/WarningBanner';
import { useNavigate } from 'react-router-dom';
import { api } from '../../services/api';
import { KeyRound, MapPin, ClipboardList, CheckCircle2, Flag, Sparkles } from 'lucide-react';

export function MyClaimsPage() {
  const { currentUser, snapshot, refreshData } = useAppState();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState('');

  const myClaims = (snapshot.claims || []).filter((c) => c.ngo_id === currentUser?.id);
  const listings = snapshot.listings || [];

  const handleRelease = async (claimId) => {
    setError('');
    try {
      await api.releaseClaim(claimId);
      await refreshData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="NGO workspace"
        title="My Claims & Pickups"
        subtitle="Track active claims, collection OTPs, and report any quality issues."
      />

      {location.state?.notice && <WarningBanner variant="info">{location.state.notice}</WarningBanner>}
      <ErrorBanner>{error}</ErrorBanner>

      {myClaims.length === 0 ? (
        <EmptyState
          title="No claims yet"
          description="Browse live listings on the feed to claim surplus food for your organization."
          icon={ClipboardList}
          action={
            <Button onClick={() => navigate('/ngo/feed')} size="sm">
              Browse Feed
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {myClaims.map((claim) => {
            const listing = listings.find((l) => l.id === claim.listing_id);
            if (!listing) return null;

            return (
              <Card key={claim.id} className="space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Sparkles className="w-3 h-3 text-emerald-400" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-400">
                        {listing.analysis?.category || 'Prepared Food'}
                      </span>
                    </div>
                    <h3 className="font-bold text-[15px] text-ink leading-snug">{listing.item}</h3>
                  </div>
                  <Badge variant={statusVariant(claim.status)} dot>
                    {claim.status}
                  </Badge>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-300 bg-canvas/70 p-2.5 rounded-xl border border-hairline">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="truncate">{listing.address}</span>
                </div>

                {claim.status === 'claimed' && claim.otp && (
                  <div className="bg-emerald-500/10 border border-emerald-500/25 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-200">
                      <KeyRound className="w-4 h-4 text-emerald-400" />
                      Collection OTP for donor gate
                    </div>
                    <span className="font-mono text-lg font-extrabold tracking-[0.2em] bg-emerald-500/20 border border-emerald-500/30 px-3 py-1 rounded-lg text-emerald-200 tabular">
                      {claim.otp.code}
                    </span>
                  </div>
                )}

                {claim.status === 'collected' && (
                  <div className="bg-canvas/70 border border-hairline rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold text-emerald-300">
                      <CheckCircle2 className="w-4 h-4" />
                      Successfully Collected
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate(`/ngo/report/${claim.id}`)}
                    >
                      <Flag className="w-3.5 h-3.5" />
                      Report Issue
                    </Button>
                  </div>
                )}

                {claim.status === 'claimed' && (
                  <div className="pt-0.5">
                    <Button
                      variant="outline"
                      size="sm"
                      fullWidth={false}
                      onClick={() => handleRelease(claim.id)}
                      className="text-amber-300 border-amber-500/30 hover:bg-amber-500/10 hover:text-amber-200"
                    >
                      Release Claim
                    </Button>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
