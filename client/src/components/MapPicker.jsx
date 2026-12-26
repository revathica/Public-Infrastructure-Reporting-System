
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
    <div>
      <p className="font-medium mb-2">
        Select Complaint Location on Map
      </p>

      <MapContainer
        center={[10.8505, 76.2711]}
        zoom={7}
        style={{
          height: "350px",
          width: "100%",
          borderRadius: "12px",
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

      {loading && (
        <p className="text-blue-600 mt-3 text-sm">
          Finding location name...
        </p>
      )}

      {position && !loading && (
        <p className="text-green-700 mt-3 text-sm">
          Selected Location: {position.lat.toFixed(5)},{" "}
          {position.lng.toFixed(5)}
        </p>
      )}

      {!position && (
        <p className="text-gray-500 mt-3 text-sm">
          Click anywhere on the map to select a location.
        </p>
      )}
    </div>
  );
}
