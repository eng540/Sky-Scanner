import { useState, useEffect, useCallback, useRef } from 'react';
import axios from 'axios';
import type { Flight, FlightFilters } from '@/types/flight';

const OPENSKY_API = 'https://opensky-network.org/api/states/all';

// Bounding box covering Middle East, Arabian Peninsula, and North Africa
const DEFAULT_BBOX = {
  lamin: 8.0,
  lomin: 30.0,
  lamax: 35.0,
  lomax: 65.0,
};

function parseOpenSkyData(states: any[][]): Flight[] {
  if (!states || !Array.isArray(states)) return [];
  
  return states
    .filter(state => state[2] && state[5] !== null && state[6] !== null)
    .map(state => ({
      icao24: state[0] || '',
      callsign: (state[1] || '').trim(),
      originCountry: state[2] || '',
      longitude: state[5] || 0,
      latitude: state[6] || 0,
      altitude: state[7] || 0,
      velocity: state[9] || 0,
      heading: state[10] || 0,
      verticalRate: state[11] || 0,
      onGround: state[8] || false,
      lastUpdate: state[4] || Date.now() / 1000,
    }));
}

export function useFlights(filters: FlightFilters) {
  const [allFlights, setAllFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'disconnected' | 'error'>('connected');
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchFlights = useCallback(async () => {
    try {
      const params = new URLSearchParams({
        lamin: String(DEFAULT_BBOX.lamin),
        lomin: String(DEFAULT_BBOX.lomin),
        lamax: String(DEFAULT_BBOX.lamax),
        lomax: String(DEFAULT_BBOX.lomax),
      });

      const response = await axios.get(`${OPENSKY_API}?${params.toString()}`, {
        timeout: 15000,
      });

      if (response.data && response.data.states) {
        const parsed = parseOpenSkyData(response.data.states);
        setAllFlights(parsed);
        setLastUpdate(new Date());
        setConnectionStatus('connected');
        setError(null);
      }
    } catch (err: any) {
      console.error('Error fetching flights:', err);
      setConnectionStatus('error');
      setError('فشل في جلب البيانات');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFlights();
    intervalRef.current = setInterval(fetchFlights, 10000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchFlights]);

  const filteredFlights = allFlights.filter((flight) => {
    if (filters.search) {
      const search = filters.search.toLowerCase();
      const matchCallsign = flight.callsign.toLowerCase().includes(search);
      const matchIcao = flight.icao24.toLowerCase().includes(search);
      const matchCountry = flight.originCountry.toLowerCase().includes(search);
      if (!matchCallsign && !matchIcao && !matchCountry) return false;
    }

    if (filters.country && flight.originCountry !== filters.country) {
      return false;
    }

    if (filters.altitudeRange) {
      const alt = flight.altitude;
      if (filters.altitudeRange === '0-5000' && (alt < 0 || alt > 5000)) return false;
      if (filters.altitudeRange === '5000-15000' && (alt < 5000 || alt > 15000)) return false;
      if (filters.altitudeRange === '15000-30000' && (alt < 15000 || alt > 30000)) return false;
      if (filters.altitudeRange === '30000+' && alt < 30000) return false;
    }

    if (filters.speedRange) {
      const vel = flight.velocity * 1.94384; // Convert m/s to knots
      if (filters.speedRange === '0-200' && (vel < 0 || vel > 200)) return false;
      if (filters.speedRange === '200-400' && (vel < 200 || vel > 400)) return false;
      if (filters.speedRange === '400-600' && (vel < 400 || vel > 600)) return false;
      if (filters.speedRange === '600+' && vel < 600) return false;
    }

    return true;
  });

  const activeFlights = filteredFlights.filter(f => !f.onGround);
  const groundedFlights = filteredFlights.filter(f => f.onGround);

  return {
    flights: filteredFlights,
    activeFlights,
    groundedFlights,
    loading,
    error,
    lastUpdate,
    connectionStatus,
    refresh: fetchFlights,
  };
}
