import React from "react";
import { useAppState } from "../../context/AppStateContext";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { EmptyState } from "../../components/ui/EmptyState";
import { useNavigate } from "react-router-dom";
import { api } from "../../services/api";
import { KeyRound, MapPin, AlertCircle, CheckCircle2 } from "lucide-react";

export function MyClaimsPage() {
  const { currentUser, snapshot, refreshData } = useAppState();
  const navigate = useNavigate();

  const myClaims = (snapshot.claims || []).filter(
    (c) => c.ngo_id === currentUser?.id,
  );
  const listings = snapshot.listings || [];

  const handleRelease = async (claimId) => {
    try {
      await api.releaseClaim(claimId);
      await refreshData();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="flex-1 flex flex-col space-y-4 py-2">
      <div>
        <h2 className="font-bold text-base text-white">My Claims & Pickups</h2>
        <p className="text-xs text-slate-400">
          Track active claims and collection OTPs
        </p>
      </div>

      {myClaims.length === 0 ? (
        <EmptyState
          title="No claims yet"
          description="Browse live listings on the feed to claim surplus food for your organization."
        />
      ) : (
        <div className="space-y-3">
          {myClaims.map((claim) => {
            const listing = listings.find((l) => l.id === claim.listing_id);
            if (!listing) return null;

            return (
              <Card key={claim.id} className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase">
                      {listing.analysis?.category}
                    </span>
                    <h3 className="font-semibold text-sm text-white">
                      {listing.item}
                    </h3>
                  </div>
                  <Badge
                    variant={
                      claim.status === "claimed"
                        ? "warning"
                        : claim.status === "collected"
                          ? "success"
                          : "default"
                    }
                  >
                    {claim.status}
                  </Badge>
                </div>

                <div className="flex items-center space-x-2 text-xs text-slate-300 bg-slate-950/50 p-2.5 rounded-xl border border-slate-800">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{listing.address}</span>
                </div>

                {claim.status === "claimed" && claim.otp && (
                  <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3 flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-xs text-emerald-300">
                      <KeyRound className="w-4 h-4 text-emerald-400" />
                      <span>Collection OTP for Donor Gate:</span>
                    </div>
                    <span className="font-mono text-base font-bold bg-emerald-500/20 px-2.5 py-0.5 rounded text-emerald-300">
                      {claim.otp.code}
                    </span>
                  </div>
                )}

                {claim.status === "collected" && (
                  <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3 flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-1.5 text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Successfully Collected</span>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => navigate(`/ngo/report/${claim.id}`)}
                      className="text-xs py-1 px-2.5 w-auto"
                    >
                      Report Issue
                    </Button>
                  </div>
                )}

                {claim.status === "claimed" && (
                  <div className="flex space-x-2 pt-1">
                    <Button
                      variant="outline"
                      onClick={() => handleRelease(claim.id)}
                      className="flex-1 text-xs py-1.5 text-amber-400 border-amber-500/30 hover:bg-amber-500/10"
                    >
                      Release Claim
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => navigate(`/ngo/report/${claim.id}`)}
                      className="flex-1 text-xs py-1.5 text-red-400 border-red-500/30 hover:bg-red-500/10 flex items-center justify-center space-x-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>Report Issue</span>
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
