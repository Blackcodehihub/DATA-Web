import React, { useMemo } from 'react';
import { MapContainer, Marker, Polyline, Popup, TileLayer } from 'react-leaflet';
import L from 'leaflet';

function createNumberedIcon(label, active = true) {
  return L.divIcon({
    className: 'data-map-marker',
    html: `<div style="width:32px;height:32px;border-radius:9999px;background:${
      active ? '#123B32' : '#24745C'
    };color:#FFFFFF;border:2px solid #FFFFFF;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;box-shadow:0 4px 10px rgba(18,59,50,0.3);">${label}</div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
}

export default function MiniLeafletMap({ points = [], heightClass = 'h-60', showRoute = false }) {
  const validPoints = useMemo(
    () => points.filter((p) => typeof p.latitude === 'number' && typeof p.longitude === 'number'),
    [points]
  );

  const center = useMemo(() => {
    if (validPoints.length === 0) return [9.78, 123.5];
    const lat = validPoints.reduce((acc, p) => acc + p.latitude, 0) / validPoints.length;
    const lng = validPoints.reduce((acc, p) => acc + p.longitude, 0) / validPoints.length;
    return [lat, lng];
  }, [validPoints]);

  const routePositions = useMemo(
    () => validPoints.map((p) => [p.latitude, p.longitude]),
    [validPoints]
  );

  return (
    <div className={`relative ${heightClass} w-full rounded-lg border border-border overflow-hidden`}>
      <MapContainer
        key={validPoints.map((p) => p.id).join(',')}
        center={center}
        zoom={validPoints.length === 1 ? 13 : 12}
        scrollWheelZoom={false}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {showRoute && routePositions.length > 1 && (
          <Polyline
            positions={routePositions}
            pathOptions={{ color: '#24745C', weight: 3, dashArray: '6 6' }}
          />
        )}
        {validPoints.map((point, idx) => (
          <Marker
            key={point.id || idx}
            position={[point.latitude, point.longitude]}
            icon={createNumberedIcon(showRoute ? idx + 1 : '●', idx === 0)}
          >
            <Popup>
              <div className="p-md font-body">
                <p className="font-label text-label-md text-forest-green">{point.name}</p>
                {point.area && (
                  <p className="text-body-sm text-neutral-40">{point.area}, Dalaguete</p>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
