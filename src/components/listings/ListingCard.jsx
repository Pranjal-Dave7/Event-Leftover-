import React from 'react';
import { Card } from '../ui/Card';
import { Badge, statusVariant } from '../ui/Badge';
import { Countdown } from '../ui/Countdown';
import { MapPin, Users, ChevronRight, Sparkles } from 'lucide-react';
import { calculateDistance } from '../../utils/format';
import { useNavigate } from 'react-router-dom';

const REFERENCE_POINT = [37.7749, -122.4194];

export function ListingCard({ listing }) {
  const navigate = useNavigate();
  const distance = calculateDistance(REFERENCE_POINT[0], REFERENCE_POINT[1], listing.lat, listing.lng);
  const isLive = listing.status === 'live';

  return (
    <Card
      interactive
      onClick={() => navigate(`/ngo/listing/${listing.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigate(`/ngo/listing/${listing.id}`);
        }
      }}
      className="group relative overflow-hidden"
    >
      {isLive && (
        <span className="absolute left-0 top-4 bottom-4 w-[3px] rounded-r-full bg-gradient-to-b from-emerald-400 to-emerald-600" />
      )}

      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 mb-1">
            <Sparkles className="w-3 h-3 text-emerald-400 shrink-0" />
            <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-400 truncate">
              {listing.analysis?.category || 'Prepared Food'}
            </span>
          </div>
          <h3 className="font-bold text-[15px] text-ink group-hover:text-emerald-200 transition-colors leading-snug">
            {listing.item}
          </h3>
        </div>
        <Badge variant={statusVariant(listing.status)} dot>
          {listing.status}
        </Badge>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-canvas/70 border border-hairline text-[11px] font-medium text-slate-300">
          <Users className="w-3.5 h-3.5 text-emerald-400" />
          ~{listing.quantity} {listing.unit}
        </span>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-canvas/70 border border-hairline text-[11px] font-medium text-slate-300">
          <MapPin className="w-3.5 h-3.5 text-emerald-400" />
          {distance} km away
        </span>
      </div>

      {listing.analysis?.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {listing.analysis.tags.map((tag, idx) => (
            <span
              key={idx}
              className="bg-surface-2 text-slate-400 text-[10px] font-medium px-2 py-0.5 rounded-md border border-hairline/70"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between gap-2 pt-3 border-t border-hairline/80">
        <Countdown expiresAt={listing.expires_at} />
        <span className="inline-flex items-center text-[11px] font-bold text-emerald-400 group-hover:gap-2.5 gap-1.5 transition-all">
          View details
          <ChevronRight className="w-4 h-4" />
        </span>
      </div>
    </Card>
  );
}
