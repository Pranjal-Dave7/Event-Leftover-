import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix missing marker icons when bundling with Vite
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

export function ListingMap({ listings = [], center = [23.0225, 72.5714] }) {
  return (
    <div className="w-full h-64 rounded-2xl overflow-hidden border border-slate-800 shadow-inner relative z-0">
      <MapContainer
        center={center}
        zoom={13}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {listings.map((l, idx) => {
          // Use real lat/lng if present, otherwise offset slightly so pins don't overlap
          const lat = l.lat ?? center[0] + idx * 0.002;
          const lng = l.lng ?? center[1] + idx * 0.002;

          return (
            <Marker key={l.id} position={[lat, lng]}>
              <Popup>
                <div className="text-slate-900 text-xs">
                  <p className="font-bold">{l.item}</p>
                  <p className="text-[11px]">
                    ~{l.quantity} {l.unit}
                  </p>
                  <p className="text-[10px] text-slate-500">{l.address}</p>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
