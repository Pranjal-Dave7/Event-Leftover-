import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppState } from '../../context/AppStateContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, statusVariant } from '../../components/ui/Badge';
import { Countdown } from '../../components/ui/Countdown';
import { WarningBanner } from '../../components/ui/WarningBanner';
import { MapPin, Users, Info, CalendarClock, Sparkles, KeyRound } from 'lucide-react';
import { BackLink } from '../../components/ui/BackLink';

export function NgoListingDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { snapshot } = useAppState();

  const listing = (snapshot.listings || []).find((l) => l.id === id);

  if (!listing) {
    return (
      <div className="surface-panel rounded-2xl p-8 flex flex-col items-center justify-center text-center">
        <p className="text-xs text-slate-400 mb-4">Listing not found.</p>
        <Button onClick={() => navigate('/ngo/feed')} size="sm" fullWidth={false}>Back to Feed</Button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <BackLink onClick={() => navigate('/ngo/feed')}>Back to Feed</BackLink>

      <Card className="space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <Sparkles className="w-3 h-3 text-emerald-400" />
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-400">
                {listing.analysis?.category || 'Prepared Food'}
              </span>
            </div>
            <h1 className="text-xl font-extrabold text-ink tracking-tight leading-snug">
              {listing.item}
            </h1>
          </div>
          <Badge variant={statusVariant(listing.status)} dot>
            {listing.status}
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="flex items-center gap-2.5 bg-canvas/70 border border-hairline rounded-xl p-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wide font-semibold">Quantity</p>
              <p className="text-xs font-bold text-slate-100">
                ~{listing.quantity} {listing.unit} · {listing.diet}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 bg-canvas/70 border border-hairline rounded-xl p-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] text-slate-500 uppercase tracking-wide font-semibold">Pickup address</p>
              <p className="text-xs font-bold text-slate-100 truncate sm:whitespace-normal">
                {listing.address}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 bg-canvas/70 border border-hairline rounded-xl px-3.5 py-2.5">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-400">
            <CalendarClock className="w-4 h-4 text-emerald-400" />
            Time left to claim
          </span>
          <Countdown expiresAt={listing.expires_at} />
        </div>

        {listing.analysis?.tags?.length > 0 && (
          <div className="space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">
              Food tags
            </p>
            <div className="flex flex-wrap gap-1.5">
              {listing.analysis.tags.map((t, idx) => (
                <span
                  key={idx}
                  className="bg-surface-2 text-slate-300 text-[11px] font-medium px-2.5 py-1 rounded-lg border border-hairline"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}

        <WarningBanner variant="info">
          <Info className="w-3.5 h-3.5 inline mr-1 -mt-0.5" />
          NGOs must inspect food condition upon arrival. Claims require volunteer contact details and
          generate a 4-digit handover OTP.
        </WarningBanner>
      </Card>

      {listing.status === 'live' && (
        <Button onClick={() => navigate(`/ngo/claim/${listing.id}`)} size="lg">
          <KeyRound className="w-4 h-4" />
          Proceed to Claim Listing
        </Button>
      )}
    </div>
  );
}
