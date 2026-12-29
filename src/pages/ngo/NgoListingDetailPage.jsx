import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppState } from '../../context/AppStateContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Countdown } from '../../components/ui/Countdown';
import { ArrowLeft, MapPin, Users, Info } from 'lucide-react';

export function NgoListingDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { snapshot } = useAppState();

  const listing = (snapshot.listings || []).find((l) => l.id === id);

  if (!listing) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        <p className="text-xs text-slate-400 mb-3">Listing not found.</p>
        <Button onClick={() => navigate('/ngo/feed')}>Back to Feed</Button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col space-y-4 py-2">
      <button
        onClick={() => navigate('/ngo/feed')}
        className="flex items-center text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        <span>Back to Feed</span>
      </button>

      <Card className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <span className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase">
              {listing.analysis?.category}
            </span>
            <h2 className="font-bold text-base text-white">{listing.item}</h2>
          </div>
          <Badge variant={listing.status === 'live' ? 'success' : 'warning'}>
            {listing.status}
          </Badge>
        </div>

        <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3 text-xs text-slate-300 space-y-2">
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4 text-emerald-400" />
            <span>Estimated Servings: ~{listing.quantity} {listing.unit} ({listing.diet})</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-emerald-400" />
            <span>Pickup Address: {listing.address}</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs pt-1">
          <span className="text-slate-400">Time Left to Claim:</span>
          <Countdown expiresAt={listing.expires_at} />
        </div>

        <div className="flex flex-wrap gap-1 pt-1">
          {listing.analysis?.tags?.map((t, idx) => (
            <span key={idx} className="bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded-md">
              {t}
            </span>
          ))}
        </div>

        <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-3 text-[11px] text-blue-200 flex items-start space-x-2">
          <Info className="w-4 h-4 shrink-0 text-blue-400 mt-0.5" />
          <span>Note: Food safety guidelines apply. NGOs must inspect food condition upon arrival. All claims require volunteer contact details.</span>
        </div>
      </Card>

      {listing.status === 'live' && (
        <Button onClick={() => navigate(`/ngo/claim/${listing.id}`)}>
          Proceed to Claim Listing
        </Button>
      )}
    </div>
  );
}
