import React from "react";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Countdown } from "../ui/Countdown";
import { MapPin, Users, ChevronRight } from "lucide-react";
import { calculateDistance } from "../../utils/format";
import { useNavigate } from "react-router-dom";

export function ListingCard({ listing }) {
  const navigate = useNavigate();

  const hasCoords = listing.lat != null && listing.lng != null;
  const distance = hasCoords
    ? calculateDistance(23.0225, 72.5714, listing.lat, listing.lng)
    : null;

  const statusVariants = {
    live: "success",
    claimed: "warning",
    collected: "default",
    expired: "danger",
    cancelled: "danger",
  };

  return (
    <Card
      onClick={() => navigate(`/ngo/listing/${listing.id}`)}
      className="cursor-pointer hover:border-slate-700 transition-all group relative overflow-hidden"
    >
      <div className="flex items-start justify-between mb-2">
        <div>
          <span className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase">
            {listing.analysis?.category || "Prepared Food"}
          </span>
          <h3 className="font-semibold text-sm text-white group-hover:text-emerald-300 transition-colors">
            {listing.item}
          </h3>
        </div>
        <Badge variant={statusVariants[listing.status]}>{listing.status}</Badge>
      </div>

      <div className="flex items-center space-x-4 text-xs text-slate-400 mb-3">
        <div className="flex items-center space-x-1">
          <Users className="w-3.5 h-3.5 text-slate-500" />
          <span>
            ~{listing.quantity} {listing.unit}
          </span>
        </div>
        <div className="flex items-center space-x-1">
          <MapPin className="w-3.5 h-3.5 text-slate-500" />
          <span>
            {distance !== null
              ? `${Number(distance).toFixed(1)} km away`
              : listing.address || "Location unavailable"}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-1 mb-3">
        {listing.analysis?.tags?.map((tag, idx) => (
          <span
            key={idx}
            className="bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded-md"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
        <Countdown expiresAt={listing.expires_at} />
        <div className="flex items-center text-emerald-400 font-medium group-hover:translate-x-0.5 transition-transform">
          <span>View Details</span>
          <ChevronRight className="w-4 h-4 ml-0.5" />
        </div>
      </div>
    </Card>
  );
}
