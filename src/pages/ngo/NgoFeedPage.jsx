import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ListingCard } from '../../components/listings/ListingCard';
import { ListingMap } from '../../components/listings/ListingMap';
import { EmptyState } from '../../components/ui/EmptyState';
import { Select } from '../../components/ui/Select';
import { PageHeader } from '../../components/ui/PageHeader';
import { calculateDistance } from '../../utils/format';
import { LayoutList, Map as MapIcon, ShieldAlert, SlidersHorizontal } from 'lucide-react';

const REFERENCE_POINT = [37.7749, -122.4194];

export function NgoFeedPage() {
  const { currentUser, snapshot } = useAppState();
  const [viewMode, setViewMode] = useState('feed');
  const [radiusKm, setRadiusKm] = useState('10');

  if (currentUser?.verification_status !== 'approved') {
    return (
      <div className="surface-panel rounded-2xl p-8 flex flex-col items-center justify-center text-center animate-rise">
        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400 mb-4">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <h2 className="text-base font-extrabold text-ink mb-1.5">Approval Pending</h2>
        <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
          Your NGO account is awaiting admin verification. Live surplus listings and map coordinates
          unlock as soon as you&apos;re approved.
        </p>
      </div>
    );
  }

  const allLive = (snapshot.listings || []).filter((l) => l.status === 'live');
  const listings = allLive.filter(
    (l) =>
      calculateDistance(REFERENCE_POINT[0], REFERENCE_POINT[1], l.lat, l.lng) <= Number(radiusKm)
  );

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Verified NGO"
        title="Live Surplus Feed"
        subtitle="Nearby food rescue listings, sorted by pickup urgency."
        action={
          <div className="inline-flex items-center gap-1 bg-canvas/80 border border-hairline rounded-xl p-1" role="group" aria-label="View mode">
            <button
              type="button"
              onClick={() => setViewMode('feed')}
              aria-pressed={viewMode === 'feed'}
              className={`p-2 rounded-lg transition-all cursor-pointer ${
                viewMode === 'feed'
                  ? 'bg-emerald-500 text-white shadow-[0_4px_12px_-4px_rgba(16,185,129,0.7)]'
                  : 'text-slate-400 hover:text-ink'
              }`}
              title="List View"
            >
              <LayoutList className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              aria-pressed={viewMode === 'map'}
              className={`p-2 rounded-lg transition-all cursor-pointer ${
                viewMode === 'map'
                  ? 'bg-emerald-500 text-white shadow-[0_4px_12px_-4px_rgba(16,185,129,0.7)]'
                  : 'text-slate-400 hover:text-ink'
              }`}
              title="Map View"
            >
              <MapIcon className="w-4 h-4" />
            </button>
          </div>
        }
      />

      {/* Filter bar */}
      <div className="surface-panel rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400" />
          <span>
            <strong className="text-ink tabular">{listings.length}</strong> live within {radiusKm} km
          </span>
        </div>
        <div className="w-32 shrink-0">
          <Select value={radiusKm} onChange={(e) => setRadiusKm(e.target.value)} aria-label="Search radius">
            <option value="5">Within 5 km</option>
            <option value="8">Within 8 km</option>
            <option value="10">Within 10 km</option>
          </Select>
        </div>
      </div>

      {viewMode === 'map' && <ListingMap listings={listings} />}

      {listings.length === 0 ? (
        <EmptyState
          title="No live surplus right now"
          description="Check back shortly or widen your radius to see more food rescue listings."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {listings.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      )}
    </div>
  );
}
