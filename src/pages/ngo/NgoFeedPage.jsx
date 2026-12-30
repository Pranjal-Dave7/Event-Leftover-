import React, { useState } from "react";
import { useAppState } from "../../context/AppStateContext";
import { ListingCard } from "../../components/listings/ListingCard";
import { ListingMap } from "../../components/listings/ListingMap";
import { EmptyState } from "../../components/ui/EmptyState";
import { Select } from "../../components/ui/Select";
import { calculateDistance } from "../../utils/format";
import { LayoutList, Map as MapIcon, ShieldAlert } from "lucide-react";

const NGO_CENTER = { lat: 23.0225, lng: 72.5714 }; // Ahmedabad

export function NgoFeedPage() {
  const { currentUser, snapshot } = useAppState();
  const [viewMode, setViewMode] = useState("feed"); // 'feed' | 'map'
  const [radiusKm, setRadiusKm] = useState("10");

  if (currentUser?.verification_status !== "approved") {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-3">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <h2 className="text-base font-bold text-white mb-1">
          Approval Pending
        </h2>
        <p className="text-xs text-slate-400 max-w-xs">
          Your NGO account is currently pending admin approval. You will gain
          access to live surplus listings and map coordinates once verified.
        </p>
      </div>
    );
  }

  const now = Date.now();
  const maxRadius = Number(radiusKm);

  const listings = (snapshot.listings || []).filter((l) => {
    const expiryTime = new Date(l.expires_at || l.pickup_by).getTime();
    const isLive =
      l.status === "live" && (!isNaN(expiryTime) ? expiryTime > now : true);
    if (!isLive) return false;

    // Filter by radius if the listing has coordinates
    if (l.lat != null && l.lng != null) {
      const dist = Number(
        calculateDistance(NGO_CENTER.lat, NGO_CENTER.lng, l.lat, l.lng),
      );
      return dist <= maxRadius;
    }

    return true;
  });

  return (
    <div className="flex-1 flex flex-col space-y-4 py-2">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-bold text-base text-white">Live Surplus Feed</h2>
          <p className="text-xs text-slate-400">
            Verified nearby food rescue listings
          </p>
        </div>
        <div className="flex items-center space-x-1 bg-slate-900 border border-slate-800 rounded-xl p-1">
          <button
            onClick={() => setViewMode("feed")}
            className={`p-1.5 rounded-lg text-xs transition-colors cursor-pointer ${viewMode === "feed" ? "bg-emerald-500 text-white" : "text-slate-400 hover:text-white"}`}
            title="List View"
          >
            <LayoutList className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode("map")}
            className={`p-1.5 rounded-lg text-xs transition-colors cursor-pointer ${viewMode === "map" ? "bg-emerald-500 text-white" : "text-slate-400 hover:text-white"}`}
            title="Map View"
          >
            <MapIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <span className="text-xs text-slate-400 shrink-0">Radius:</span>
        <Select
          value={radiusKm}
          onChange={(e) => setRadiusKm(e.target.value)}
          className="py-1 text-xs"
        >
          <option value="5">Within 5 km</option>
          <option value="8">Within 8 km</option>
          <option value="10">Within 10 km</option>
        </Select>
      </div>

      {viewMode === "map" && (
        <ListingMap
          listings={listings}
          center={[NGO_CENTER.lat, NGO_CENTER.lng]}
        />
      )}

      {listings.length === 0 ? (
        <EmptyState
          title="No live surplus right now"
          description="Check back shortly or adjust your radius filter for new food rescue listings."
        />
      ) : (
        <div className="space-y-3">
          {listings.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      )}
    </div>
  );
}
