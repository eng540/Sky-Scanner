import React from 'react';
import { X, Navigation, TrendingUp, TrendingDown, MapPin, Gauge, Clock, Plane } from 'lucide-react';
import type { Flight } from '@/types/flight';
import { COUNTRY_NAMES_AR } from '@/types/flight';
import { motion, AnimatePresence } from 'framer-motion';

interface FlightDetailsProps {
  flight: Flight | null;
  onClose: () => void;
}

export const FlightDetails: React.FC<FlightDetailsProps> = ({ flight, onClose }) => {
  if (!flight) return null;

  const speedKts = (flight.velocity * 1.94384).toFixed(0);
  const altFt = flight.altitude > 0 ? flight.altitude.toFixed(0) : '0';
  const countryAr = COUNTRY_NAMES_AR[flight.originCountry] || flight.originCountry;
  const headingStr = flight.heading.toFixed(0);
  const isClimbing = flight.verticalRate > 1;
  const isDescending = flight.verticalRate < -1;
  
  // Determine heading direction
  const heading = flight.heading;
  let direction = '';
  if (heading >= 337.5 || heading < 22.5) direction = 'شمال';
  else if (heading >= 22.5 && heading < 67.5) direction = 'شمال شرق';
  else if (heading >= 67.5 && heading < 112.5) direction = 'شرق';
  else if (heading >= 112.5 && heading < 157.5) direction = 'جنوب شرق';
  else if (heading >= 157.5 && heading < 202.5) direction = 'جنوب';
  else if (heading >= 202.5 && heading < 247.5) direction = 'جنوب غرب';
  else if (heading >= 247.5 && heading < 292.5) direction = 'غرب';
  else direction = 'شمال غرب';

  const statusColor = flight.onGround ? '#5F8A8B' : isClimbing ? 'var(--success)' : isDescending ? 'var(--alert-coral)' : 'var(--radar-cyan)';
  const statusText = flight.onGround ? 'على الأرض' : isClimbing ? 'صاعد' : isDescending ? 'هابط' : 'مستوي';

  return (
    <AnimatePresence>
      <motion.div
        key={flight.icao24}
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.9 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className="fixed bottom-4 left-4 z-45 w-96 glass-panel-strong rounded-2xl overflow-hidden"
        style={{ boxShadow: '0 16px 48px rgba(0,0,0,0.5)' }}
      >
        {/* Status Bar */}
        <div className="h-1.5 w-full" style={{ backgroundColor: statusColor }} />
        
        {/* Header */}
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${statusColor}20` }}
            >
              <Plane size={20} style={{ color: statusColor }} />
            </div>
            <div>
              <h3 className="font-bold text-lg font-mono-data" style={{ color: 'var(--text-primary)' }}>
                {flight.callsign || flight.icao24.toUpperCase()}
              </h3>
              <div className="flex items-center gap-2">
                <span className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  {countryAr}
                </span>
                <span
                  className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                  style={{ backgroundColor: `${statusColor}25`, color: statusColor }}
                >
                  {statusText}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
            style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,77,106,0.2)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'}
          >
            <X size={16} style={{ color: 'var(--text-secondary)' }} />
          </button>
        </div>

        {/* Data Grid */}
        <div className="px-4 pb-3">
          <div className="grid grid-cols-2 gap-2.5">
            {/* Altitude */}
            <div
              className="p-3 rounded-xl"
              style={{ backgroundColor: 'rgba(0,229,204,0.08)', border: '1px solid rgba(0,229,204,0.1)' }}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <TrendingUp size={12} style={{ color: 'var(--radar-cyan)' }} />
                <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>الارتفاع</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-mono-data text-lg font-semibold" style={{ color: 'var(--radar-cyan)' }}>
                  {Number(altFt).toLocaleString()}
                </span>
                <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>قدم</span>
              </div>
            </div>

            {/* Speed */}
            <div
              className="p-3 rounded-xl"
              style={{ backgroundColor: 'rgba(0,229,204,0.08)', border: '1px solid rgba(0,229,204,0.1)' }}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Gauge size={12} style={{ color: 'var(--radar-cyan)' }} />
                <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>السرعة</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-mono-data text-lg font-semibold" style={{ color: 'var(--radar-cyan)' }}>
                  {speedKts}
                </span>
                <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>عقدة</span>
              </div>
            </div>

            {/* Heading */}
            <div
              className="p-3 rounded-xl"
              style={{ backgroundColor: 'rgba(0,229,204,0.08)', border: '1px solid rgba(0,229,204,0.1)' }}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Navigation size={12} style={{ color: 'var(--radar-cyan)' }} />
                <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>الاتجاه</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-mono-data text-lg font-semibold" style={{ color: 'var(--radar-cyan)' }}>
                  {headingStr}°
                </span>
                <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{direction}</span>
              </div>
            </div>

            {/* Coordinates */}
            <div
              className="p-3 rounded-xl"
              style={{ backgroundColor: 'rgba(0,229,204,0.08)', border: '1px solid rgba(0,229,204,0.1)' }}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <MapPin size={12} style={{ color: 'var(--radar-cyan)' }} />
                <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>الإحداثيات</span>
              </div>
              <div className="flex flex-col">
                <span className="font-mono-data text-[11px] font-medium" style={{ color: 'var(--radar-cyan)' }}>
                  {flight.latitude.toFixed(4)}°N
                </span>
                <span className="font-mono-data text-[11px] font-medium" style={{ color: 'var(--radar-cyan)' }}>
                  {flight.longitude.toFixed(4)}°E
                </span>
              </div>
            </div>
          </div>

          {/* Vertical Rate */}
          <div className="mt-2.5 flex items-center gap-2 p-2.5 rounded-lg" style={{ backgroundColor: 'rgba(0,0,0,0.2)' }}>
            {isClimbing ? (
              <TrendingUp size={14} style={{ color: 'var(--success)' }} />
            ) : isDescending ? (
              <TrendingDown size={14} style={{ color: 'var(--alert-coral)' }} />
            ) : (
              <TrendingUp size={14} style={{ color: 'var(--text-muted)' }} />
            )}
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              معدل التغير الرأسي:
            </span>
            <span
              className="font-mono-data text-sm font-medium"
              style={{ color: isClimbing ? 'var(--success)' : isDescending ? 'var(--alert-coral)' : 'var(--text-secondary)' }}
            >
              {flight.verticalRate > 0 ? '+' : ''}{flight.verticalRate.toFixed(0)} قدم/دقيقة
            </span>
          </div>

          {/* Flight Path Visual */}
          <div className="mt-3 p-3 rounded-xl" style={{ backgroundColor: 'rgba(0,0,0,0.2)', border: '1px solid rgba(0,229,204,0.08)' }}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex flex-col items-center">
                <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>المصدر</span>
                <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {flight.originCountry}
                </span>
              </div>
              <div className="flex-1 flex items-center gap-1 px-3">
                <div className="flex-1 h-px" style={{ backgroundColor: 'rgba(0,229,204,0.2)' }} />
                <Plane size={14} style={{ color: 'var(--radar-cyan)', transform: 'rotate(-45deg)' }} />
                <div className="flex-1 h-px" style={{ backgroundColor: 'rgba(0,229,204,0.2)' }} />
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>الاتجاه</span>
                <span className="text-xs font-medium" style={{ color: 'var(--radar-cyan)' }}>
                  {direction}
                </span>
              </div>
            </div>
          </div>

          {/* ICAO & Last Update */}
          <div className="mt-3 flex items-center justify-between text-[10px]" style={{ color: 'var(--text-muted)' }}>
            <div className="flex items-center gap-1">
              <Clock size={10} />
              <span>تحديث: {new Date(flight.lastUpdate * 1000).toLocaleTimeString('ar-EG', { hour12: false })}</span>
            </div>
            <span className="font-mono-data">ICAO: {flight.icao24.toUpperCase()}</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
