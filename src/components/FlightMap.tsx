import React, { useEffect, useState, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { Flight } from '@/types/flight';
import 'leaflet/dist/leaflet.css';
import { COUNTRY_NAMES_AR } from '@/types/flight';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: '',
  iconUrl: '',
  shadowUrl: '',
});

interface FlightMapProps {
  flights: Flight[];
  selectedFlight: Flight | null;
  onFlightSelect: (flight: Flight) => void;
}

function createAircraftIcon(heading: number, isSelected: boolean, isGrounded: boolean): L.DivIcon {
  const color = isGrounded ? '#5F8A8B' : isSelected ? '#FF4D6A' : '#00E5CC';
  const size = isSelected ? 28 : 20;
  
  return L.divIcon({
    className: 'aircraft-marker',
    html: `
      <div style="
        width: ${size}px;
        height: ${size}px;
        transform: rotate(${heading}deg);
        transition: transform 1s linear;
        filter: drop-shadow(0 0 4px ${color}80);
      ">
        <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L14.5 9.5H21L12 22L3 9.5H9.5L12 2Z" fill="${color}"/>
        </svg>
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });
}

function MapController({ selectedFlight }: { selectedFlight: Flight | null }) {
  const map = useMap();
  
  useEffect(() => {
    if (selectedFlight) {
      map.flyTo([selectedFlight.latitude, selectedFlight.longitude], 9, {
        duration: 1.5,
        easeLinearity: 0.25,
      });
    }
  }, [selectedFlight, map]);

  return null;
}

export const FlightMap: React.FC<FlightMapProps> = ({ flights, selectedFlight, onFlightSelect }) => {
  const [mapReady, setMapReady] = useState(false);

  const center: [number, number] = [20, 45];
  const zoom = 6;

  const flightMarkers = useMemo(() => {
    return flights.map((flight) => {
      const isSelected = selectedFlight?.icao24 === flight.icao24;
      const icon = createAircraftIcon(flight.heading, isSelected, flight.onGround);
      const speedKts = (flight.velocity * 1.94384).toFixed(0);
      const altFt = flight.altitude > 0 ? flight.altitude.toFixed(0) : '0';
      const countryAr = COUNTRY_NAMES_AR[flight.originCountry] || flight.originCountry;

      return (
        <Marker
          key={flight.icao24}
          position={[flight.latitude, flight.longitude]}
          icon={icon}
          eventHandlers={{
            click: () => onFlightSelect(flight),
          }}
        >
          <Popup className="flight-popup">
            <div className="p-1" style={{ minWidth: '180px' }}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-sm" style={{ color: 'var(--radar-cyan)' }}>
                  {flight.callsign || flight.icao24.toUpperCase()}
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ 
                  backgroundColor: flight.onGround ? 'rgba(95,138,139,0.3)' : 'rgba(0,229,204,0.2)',
                  color: flight.onGround ? '#5F8A8B' : 'var(--radar-cyan)'
                }}>
                  {flight.onGround ? 'أرض' : 'جو'}
                </span>
              </div>
              <div className="space-y-1 text-[11px]">
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-secondary)' }}>الدولة:</span>
                  <span>{countryAr}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-secondary)' }}>الارتفاع:</span>
                  <span className="font-mono-data">{altFt} قدم</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-secondary)' }}>السرعة:</span>
                  <span className="font-mono-data">{speedKts} عقدة</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-secondary)' }}>الاتجاه:</span>
                  <span className="font-mono-data">{flight.heading.toFixed(0)}°</span>
                </div>
              </div>
              <button
                onClick={() => onFlightSelect(flight)}
                className="w-full mt-2 py-1 rounded text-[11px] font-medium transition-all hover:opacity-80"
                style={{ 
                  backgroundColor: 'rgba(0,229,204,0.2)',
                  color: 'var(--radar-cyan)',
                  border: '1px solid rgba(0,229,204,0.3)'
                }}
              >
                عرض التفاصيل
              </button>
            </div>
          </Popup>
        </Marker>
      );
    });
  }, [flights, selectedFlight, onFlightSelect]);

  return (
    <div className="absolute inset-0 z-0" style={{ top: '64px' }}>
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ width: '100%', height: '100%' }}
        zoomControl={false}
        whenReady={() => setMapReady(true)}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        {mapReady && flightMarkers}
        <MapController selectedFlight={selectedFlight} />
      </MapContainer>
    </div>
  );
};
