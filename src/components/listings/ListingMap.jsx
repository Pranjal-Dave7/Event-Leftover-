import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export function ListingMap({ listings = [], center = [37.7749, -122.4194] }) {
  return (
    <div className="w-full h-64 rounded-2xl overflow-hidden border border-slate-800 shadow-inner relative z-0">
      <MapContainer center={center} zoom={13} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {listings.map((l) => (
          <Marker key={l.id} position={[l.lat || center[0], l.lng || center[1]]}>
            <Popup>
              <div className="text-slate-900 text-xs">
                <p className="font-bold">{l.item}</p>
                <p className="text-[11px]">~{l.quantity} {l.unit}</p>
                <p className="text-[10px] text-slate-500">{l.address}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
