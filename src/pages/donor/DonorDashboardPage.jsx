import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Countdown } from '../../components/ui/Countdown';
import { EmptyState } from '../../components/ui/EmptyState';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, Users, MapPin, ChevronRight, KeyRound } from 'lucide-react';

export function DonorDashboardPage() {
  const { currentUser, snapshot } = useAppState();
  const navigate = useNavigate();

  const myListings = (snapshot.listings || []).filter((l) => l.donor_id === currentUser?.id);
  const claims = snapshot.claims || [];

  return (
    <div className="flex-1 flex flex-col space-y-4 py-2">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-bold text-base text-white">Donor Dashboard</h2>
          <p className="text-xs text-slate-400">Manage your surplus food listings</p>
        </div>
        <Button onClick={() => navigate('/donor/new')} className="w-auto py-2 px-3 text-xs">
          <PlusCircle className="w-4 h-4 mr-1" />
          <span>New Listing</span>
        </Button>
      </div>

      {myListings.length === 0 ? (
        <EmptyState
          title="No listings yet"
          description="Post your event surplus food in 30 seconds to connect with nearby NGOs."
        />
      ) : (
        <div className="space-y-3">
          {myListings.map((l) => {
            const claim = claims.find((c) => c.listing_id === l.id && c.status === 'claimed');
            return (
              <Card 
                key={l.id} 
                onClick={() => navigate(`/donor/listing/${l.id}`)}
                className="cursor-pointer hover:border-slate-700 transition-all group"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <span className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase">
                      {l.analysis?.category || 'Prepared Food'}
                    </span>
                    <h3 className="font-semibold text-sm text-white group-hover:text-emerald-300 transition-colors">
                      {l.item}
                    </h3>
                  </div>
                  <Badge variant={l.status === 'live' ? 'success' : l.status === 'claimed' ? 'warning' : 'default'}>
                    {l.status}
                  </Badge>
                </div>

                <div className="flex items-center space-x-4 text-xs text-slate-400 mb-3">
                  <div className="flex items-center space-x-1">
                    <Users className="w-3.5 h-3.5 text-slate-500" />
                    <span>~{l.quantity} {l.unit}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>{l.address}</span>
                  </div>
                </div>

                {claim && (
                  <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-2.5 text-xs text-amber-200 mb-3 space-y-1">
                    <div className="flex items-center justify-between font-medium">
                      <span>Claimed by NGO Volunteer</span>
                      <span className="font-mono bg-amber-500/20 px-2 py-0.5 rounded text-amber-300">
                        OTP: {claim.otp?.code}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Pickup: {claim.pickup_name} ({claim.pickup_phone})
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                  <Countdown expires_at={l.expires_at} expiresAt={l.expires_at} />
                  <div className="flex items-center text-emerald-400 font-medium group-hover:translate-x-0.5 transition-transform">
                    <span>Manage / Enter OTP</span>
                    <ChevronRight className="w-4 h-4 ml-0.5" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
