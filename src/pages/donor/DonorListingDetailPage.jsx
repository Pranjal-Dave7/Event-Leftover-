import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppState } from '../../context/AppStateContext';
import { api } from '../../services/api';
import { OtpEntry } from '../../components/claims/OtpEntry';
import { Card } from '../../components/ui/Card';
import { Badge, statusVariant } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Countdown } from '../../components/ui/Countdown';
import { ErrorBanner } from '../../components/ui/WarningBanner';
import { BackLink } from '../../components/ui/BackLink';
import { Users, MapPin, Sparkles, CalendarClock } from 'lucide-react';

export function DonorListingDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { snapshot, refreshData } = useAppState();

  const listing = (snapshot.listings || []).find((l) => l.id === id);
  const claim = (snapshot.claims || []).find((c) => c.listing_id === id && c.status === 'claimed');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [cancelReason, setCancelReason] = useState('');
  const [showCancelInput, setShowCancelInput] = useState(false);

  if (!listing) {
    return (
      <div className="surface-panel rounded-2xl p-8 flex flex-col items-center justify-center text-center">
        <p className="text-xs text-slate-400 mb-4">Listing not found.</p>
        <Button onClick={() => navigate('/donor/dashboard')} size="sm" fullWidth={false}>
          Back to Dashboard
        </Button>
      </div>
    );
  }

  const handleVerifyOtp = async (enteredOtp) => {
    if (!claim) return;
    setError('');
    setLoading(true);
    try {
      await api.verifyOtp(claim.id, enteredOtp);
      await refreshData();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async () => {
    if (!cancelReason.trim()) {
      setError('Please provide a cancellation reason.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await api.cancelListing(listing.id, cancelReason);
      await refreshData();
      navigate('/donor/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <BackLink onClick={() => navigate('/donor/dashboard')}>Back to Dashboard</BackLink>

      <ErrorBanner>{error}</ErrorBanner>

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
            Time left for pickup
          </span>
          <Countdown expiresAt={listing.expires_at} />
        </div>

        {listing.analysis?.tags?.length > 0 && (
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
        )}
      </Card>

      {claim && listing.status === 'claimed' && (
        <OtpEntry onVerify={handleVerifyOtp} loading={loading} />
      )}

      {listing.status === 'live' && (
        <div>
          {!showCancelInput ? (
            <Button
              variant="outline"
              onClick={() => setShowCancelInput(true)}
              className="text-red-300 border-red-500/30 hover:bg-red-500/10 hover:border-red-500/50"
              size="sm"
              fullWidth={false}
            >
              Cancel Listing
            </Button>
          ) : (
            <div className="surface-panel rounded-2xl p-4 border-red-500/25 space-y-3">
              <label htmlFor="cancel-reason" className="block text-xs font-semibold text-slate-300">
                Reason for cancellation
              </label>
              <input
                id="cancel-reason"
                type="text"
                placeholder="Tell us why this listing is being cancelled..."
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full bg-canvas/80 border border-hairline rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:border-red-400/70 focus:outline-none"
              />
              <div className="flex gap-2">
                <Button variant="danger" onClick={handleCancel} disabled={loading} size="sm">
                  Confirm Cancellation
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => setShowCancelInput(false)}
                  size="sm"
                  fullWidth={false}
                >
                  Back
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
