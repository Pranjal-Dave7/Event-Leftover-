import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { MapPin } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

export function ListingMap({ listings = [], center = [37.7749, -122.4194] }) {
  return (
    <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-hairline shadow-[0_16px_36px_-20px_rgba(0,0,0,0.8)] relative z-0">
      <MapContainer center={center} zoom={13} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {listings.map((l) => (
          <Marker key={l.id} position={[l.lat || center[0], l.lng || center[1]]}>
            <Popup>
              <div className="text-xs min-w-[150px]">
                <p className="font-bold text-ink">{l.item}</p>
                <p className="text-[11px] text-emerald-400">~{l.quantity} {l.unit}</p>
                <p className="text-[10px] text-slate-400 mt-1">{l.address}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      <div className="absolute top-3 left-3 z-[400] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-canvas/85 backdrop-blur-md border border-hairline text-[11px] font-semibold text-slate-200 shadow-lg pointer-events-none">
        <MapPin className="w-3.5 h-3.5 text-emerald-400" />
        {listings.length} pickup {listings.length === 1 ? 'spot' : 'spots'}
      </div>
    </div>
  );
}
