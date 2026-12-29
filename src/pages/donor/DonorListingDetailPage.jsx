import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppState } from '../../context/AppStateContext';
import { api } from '../../services/api';
import { OtpEntry } from '../../components/claims/OtpEntry';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Countdown } from '../../components/ui/Countdown';
import { ArrowLeft, Users, MapPin, AlertTriangle } from 'lucide-react';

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
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        <p className="text-xs text-slate-400 mb-3">Listing not found.</p>
        <Button onClick={() => navigate('/donor/dashboard')}>Back to Dashboard</Button>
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
    <div className="flex-1 flex flex-col space-y-4 py-2">
      <button
        onClick={() => navigate('/donor/dashboard')}
        className="flex items-center text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        <span>Back to Dashboard</span>
      </button>

      {error && <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-xs p-3 rounded-xl">{error}</div>}

      <Card className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <span className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase">
              {listing.analysis?.category}
            </span>
            <h2 className="font-bold text-base text-white">{listing.item}</h2>
          </div>
          <Badge variant={listing.status === 'live' ? 'success' : listing.status === 'claimed' ? 'warning' : 'default'}>
            {listing.status}
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 bg-slate-950/50 p-3 rounded-xl border border-slate-800">
          <div className="flex items-center space-x-1.5">
            <Users className="w-4 h-4 text-slate-500" />
            <span>~{listing.quantity} {listing.unit} ({listing.diet})</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <MapPin className="w-4 h-4 text-slate-500" />
            <span>{listing.address}</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs pt-1">
          <span className="text-slate-400">Time Left:</span>
          <Countdown expiresAt={listing.expires_at} />
        </div>

        <div className="flex flex-wrap gap-1 pt-1">
          {listing.analysis?.tags?.map((t, idx) => (
            <span key={idx} className="bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded-md">
              {t}
            </span>
          ))}
        </div>
      </Card>

      {claim && listing.status === 'claimed' && (
        <OtpEntry onVerify={handleVerifyOtp} loading={loading} />
      )}

      {listing.status === 'live' && (
        <div className="space-y-2">
          {!showCancelInput ? (
            <Button variant="outline" onClick={() => setShowCancelInput(true)} className="text-red-400 border-red-500/30 hover:bg-red-500/10">
              Cancel Listing
            </Button>
          ) : (
            <div className="bg-slate-900 border border-red-500/30 rounded-xl p-3 space-y-3">
              <input
                type="text"
                placeholder="Reason for cancellation..."
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-red-500"
              />
              <div className="flex space-x-2">
                <Button variant="danger" onClick={handleCancel} disabled={loading}>
                  Confirm Cancellation
                </Button>
                <Button variant="secondary" onClick={() => setShowCancelInput(false)}>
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
