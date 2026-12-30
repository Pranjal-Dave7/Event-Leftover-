import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Card } from '../../components/ui/Card';
import { Badge, statusVariant } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Countdown } from '../../components/ui/Countdown';
import { EmptyState } from '../../components/ui/EmptyState';
import { PageHeader } from '../../components/ui/PageHeader';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, Users, MapPin, ChevronRight, KeyRound, Sparkles } from 'lucide-react';

export function DonorDashboardPage() {
  const { currentUser, snapshot } = useAppState();
  const navigate = useNavigate();

  const myListings = (snapshot.listings || []).filter((l) => l.donor_id === currentUser?.id);
  const claims = snapshot.claims || [];
  const activeCount = myListings.filter((l) => l.status === 'live' || l.status === 'claimed').length;
  const collectedCount = myListings.filter((l) => l.status === 'collected').length;

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Donor workspace"
        title="Your Surplus Listings"
        subtitle="Track pickups and confirm handovers with the donor OTP."
        action={
          <Button onClick={() => navigate('/donor/new')} size="sm" fullWidth={false}>
            <PlusCircle className="w-4 h-4" />
            New Listing
          </Button>
        }
      />

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-2.5">
        {[
          { label: 'Total posted', value: myListings.length, tone: 'text-ink' },
          { label: 'Active', value: activeCount, tone: 'text-emerald-400' },
          { label: 'Collected', value: collectedCount, tone: 'text-sky-400' }
        ].map((stat) => (
          <div key={stat.label} className="surface-panel rounded-xl p-3 sm:p-4 text-center">
            <p className={`text-xl font-extrabold tabular ${stat.tone}`}>{stat.value}</p>
            <p className="text-[10px] font-medium text-slate-400 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {myListings.length === 0 ? (
        <EmptyState
          title="No listings yet"
          description="Post your event surplus food in 30 seconds to connect with nearby NGOs."
          action={
            <Button onClick={() => navigate('/donor/new')} size="sm">
              <PlusCircle className="w-4 h-4" />
              Post Surplus
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {myListings.map((l) => {
            const claim = claims.find((c) => c.listing_id === l.id && c.status === 'claimed');
            return (
              <Card
                key={l.id}
                interactive
                onClick={() => navigate(`/donor/listing/${l.id}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/donor/listing/${l.id}`);
                  }
                }}
                className="group relative overflow-hidden"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Sparkles className="w-3 h-3 text-emerald-400" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-400 truncate">
                        {l.analysis?.category || 'Prepared Food'}
                      </span>
                    </div>
                    <h3 className="font-bold text-[15px] text-ink group-hover:text-emerald-200 transition-colors leading-snug">
                      {l.item}
                    </h3>
                  </div>
                  <Badge variant={statusVariant(l.status)} dot>
                    {l.status}
                  </Badge>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-canvas/70 border border-hairline text-[11px] text-slate-300">
                    <Users className="w-3.5 h-3.5 text-emerald-400" />
                    ~{l.quantity} {l.unit}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-canvas/70 border border-hairline text-[11px] text-slate-300 min-w-0">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate max-w-[200px] sm:max-w-none">{l.address}</span>
                  </span>
                </div>

                {claim && (
                  <div className="bg-amber-500/10 border border-amber-500/25 rounded-xl p-3 mb-3 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-200">
                        <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                        Claimed by NGO Volunteer
                      </span>
                      <span className="font-mono font-bold text-sm tracking-widest bg-amber-500/20 border border-amber-500/30 px-2.5 py-0.5 rounded-lg text-amber-200 tabular">
                        {claim.otp?.code}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Pickup: <span className="text-slate-200">{claim.pickup_name}</span> ({claim.pickup_phone})
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-hairline/80">
                  <Countdown expiresAt={l.expires_at} />
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-400">
                    {claim ? 'Enter OTP' : 'Manage listing'}
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
