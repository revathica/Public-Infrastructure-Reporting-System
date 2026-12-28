
import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

const markerIcon = new L.Icon({
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function LocationMarker({ position, setPosition }) {
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
    },
  });

  return position ? (
    <Marker position={position} icon={markerIcon} />
  ) : null;
}

export default function MapPicker({ onLocationSelect }) {
  const [position, setPosition] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSelect = async (latlng) => {
    setPosition(latlng);
    setLoading(true);

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latlng.lat}&lon=${latlng.lng}&accept-language=en`
      );

      if (!response.ok) {
        throw new Error("Location lookup failed");
      }

      const data = await response.json();
      const address = data.address || {};

      const placeName =
        address.village ||
        address.town ||
        address.city ||
        address.suburb ||
        address.municipality ||
        address.county ||
        data.display_name ||
        "Location not found";

      onLocationSelect({
        latitude: latlng.lat,
        longitude: latlng.lng,
        location: placeName,
      });
    } catch (error) {
      console.error("Location fetching failed:", error);

      onLocationSelect({
        latitude: latlng.lat,
        longitude: latlng.lng,
        location: `${latlng.lat.toFixed(5)}, ${latlng.lng.toFixed(5)}`,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-w-0">

      {/* Map Heading */}
      <div className="mb-3">
        <p className="font-semibold text-slate-700 text-sm sm:text-base">
          Select Complaint Location on Map
        </p>

        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Tap or click on the map to select the exact location.
        </p>
      </div>

      {/* Responsive Map */}
      <div className="w-full h-[280px] sm:h-[350px] lg:h-[400px] overflow-hidden rounded-xl border border-slate-200 shadow-sm">

        <MapContainer
          center={[10.8505, 76.2711]}
          zoom={7}
          scrollWheelZoom={true}
          style={{
            height: "100%",
            width: "100%",
          }}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <LocationMarker
            position={position}
            setPosition={handleSelect}
          />

        </MapContainer>

      </div>

      {/* Location Status */}
      <div className="mt-3">

        {loading && (
          <div className="bg-blue-50 text-blue-700 p-3 rounded-lg text-sm">
            Finding location name...
          </div>
        )}

        {position && !loading && (
          <div className="bg-green-50 text-green-700 p-3 rounded-lg text-sm break-words">

            <p className="font-semibold mb-1">
              ✓ Location Selected
            </p>

            <p>
              Latitude: {position.lat.toFixed(5)}
            </p>

            <p>
              Longitude: {position.lng.toFixed(5)}
            </p>

          </div>
        )}

        {!position && (
          <div className="bg-slate-50 text-slate-500 p-3 rounded-lg text-xs sm:text-sm">
            Click anywhere on the map to select a location.
          </div>
        )}

      </div>

    </div>
  );
}
