import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in React Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapProps {
  center: [number, number];
  zoom: number;
  onLocationSelect?: (lat: number, lng: number) => void;
  markers?: Array<{
    lat: number;
    lng: number;
    popup?: string;
    probability?: string;
  }>;
  overlayMode?: 'water' | 'depth' | 'satellite';
  className?: string;
}

const MapClickHandler: React.FC<{ onLocationSelect?: (lat: number, lng: number) => void }> = ({ onLocationSelect }) => {
  useMapEvents({
    click: (e) => {
      if (onLocationSelect) {
        onLocationSelect(e.latlng.lat, e.latlng.lng);
      }
    },
  });
  return null;
};

const Map: React.FC<MapProps> = ({ 
  center, 
  zoom, 
  onLocationSelect, 
  markers = [], 
  overlayMode = 'water',
  className = 'h-96 w-full rounded-xl' 
}) => {
  const getTileLayerUrl = () => {
    switch (overlayMode) {
      case 'satellite':
        return 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
      case 'depth':
        return 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png';
      default:
        return 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
    }
  };

  const getCircleColor = (probability?: string) => {
    if (!probability) return '#3b82f6';
    const prob = parseInt(probability);
    if (prob > 80) return '#10b981';
    if (prob > 60) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className={className}>
      <MapContainer
        center={center}
        zoom={zoom}
        className="h-full w-full rounded-xl"
        zoomControl={true}
      >
        <TileLayer
          url={getTileLayerUrl()}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        <MapClickHandler onLocationSelect={onLocationSelect} />
        
        {markers.map((marker, index) => (
          <React.Fragment key={index}>
            <Marker position={[marker.lat, marker.lng]}>
              <Popup>
                <div className="p-2">
                  <p className="font-semibold">Location Scan</p>
                  <p className="text-sm text-gray-600">
                    {marker.lat.toFixed(4)}, {marker.lng.toFixed(4)}
                  </p>
                  {marker.probability && (
                    <p className="text-sm">
                      Water Probability: <span className="font-medium">{marker.probability}</span>
                    </p>
                  )}
                </div>
              </Popup>
            </Marker>
            {marker.probability && (
              <Circle
                center={[marker.lat, marker.lng]}
                radius={1000}
                pathOptions={{
                  color: getCircleColor(marker.probability),
                  fillColor: getCircleColor(marker.probability),
                  fillOpacity: 0.2,
                  weight: 2
                }}
              />
            )}
          </React.Fragment>
        ))}
      </MapContainer>
    </div>
  );
};

export default Map;