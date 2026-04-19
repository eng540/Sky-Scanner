import React, { useState } from 'react';
import { Search, Filter, FileText, FileSpreadsheet, Camera, RotateCcw, ChevronDown, ChevronUp, PlaneTakeoff } from 'lucide-react';
import type { Flight, FlightFilters } from '@/types/flight';
import { ALTITUDE_RANGES, SPEED_RANGES, COUNTRY_NAMES_AR, ARAB_COUNTRIES } from '@/types/flight';
import { motion, AnimatePresence } from 'framer-motion';

interface SidebarProps {
  flights: Flight[];
  filters: FlightFilters;
  onFilterChange: (filters: FlightFilters) => void;
  selectedFlight: Flight | null;
  onFlightSelect: (flight: Flight) => void;
  onExportPDF: () => void;
  onExportExcel: () => void;
  onScreenshot: () => void;
  loading: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  flights,
  filters,
  onFilterChange,
  selectedFlight,
  onFlightSelect,
  onExportPDF,
  onExportExcel,
  onScreenshot,
  loading,
}) => {
  const [showFilters, setShowFilters] = useState(true);
  const [showFlights, setShowFlights] = useState(true);

  const activeFlights = flights.filter(f => !f.onGround);
  const sortedFlights = [...activeFlights].sort((a, b) => {
    if (selectedFlight) {
      if (a.icao24 === selectedFlight.icao24) return -1;
      if (b.icao24 === selectedFlight.icao24) return 1;
    }
    return b.altitude - a.altitude;
  });

  const handleReset = () => {
    onFilterChange({
      search: '',
      country: '',
      altitudeRange: '',
      speedRange: '',
    });
  };

  return (
    <motion.aside
      initial={{ x: 340, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed right-3 top-[76px] bottom-3 w-80 glass-panel rounded-xl z-40 flex flex-col overflow-hidden"
    >
      {/* Filter Section */}
      <div className="flex-shrink-0">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="w-full flex items-center justify-between p-3 border-b"
          style={{ borderColor: 'rgba(0,229,204,0.1)' }}
        >
          <div className="flex items-center gap-2">
            <Filter size={16} style={{ color: 'var(--radar-cyan)' }} />
            <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              فلاتر البحث
            </span>
          </div>
          {showFilters ? <ChevronUp size={16} style={{ color: 'var(--text-secondary)' }} /> : <ChevronDown size={16} style={{ color: 'var(--text-secondary)' }} />}
        </button>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="p-3 space-y-2.5">
                {/* Search */}
                <div className="relative">
                  <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    placeholder="البحث برقم الرحلة..."
                    value={filters.search}
                    onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
                    className="w-full pr-9 pl-3 py-2 rounded-lg text-sm outline-none transition-all"
                    style={{
                      backgroundColor: 'var(--space-900)',
                      border: '1px solid rgba(0,229,204,0.15)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                {/* Country */}
                <div className="relative">
                  <select
                    value={filters.country}
                    onChange={(e) => onFilterChange({ ...filters, country: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg text-sm outline-none appearance-none cursor-pointer transition-all"
                    style={{
                      backgroundColor: 'var(--space-900)',
                      border: '1px solid rgba(0,229,204,0.15)',
                      color: filters.country ? 'var(--text-primary)' : 'var(--text-muted)',
                    }}
                  >
                    <option value="">جميع الدول</option>
                    {ARAB_COUNTRIES.map(country => (
                      <option key={country} value={country}>
                        {COUNTRY_NAMES_AR[country] || country}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-muted)' }} />
                </div>

                {/* Altitude Range */}
                <div className="relative">
                  <select
                    value={filters.altitudeRange}
                    onChange={(e) => onFilterChange({ ...filters, altitudeRange: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg text-sm outline-none appearance-none cursor-pointer transition-all"
                    style={{
                      backgroundColor: 'var(--space-900)',
                      border: '1px solid rgba(0,229,204,0.15)',
                      color: filters.altitudeRange ? 'var(--text-primary)' : 'var(--text-muted)',
                    }}
                  >
                    {ALTITUDE_RANGES.map(range => (
                      <option key={range.value} value={range.value}>{range.label}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-muted)' }} />
                </div>

                {/* Speed Range */}
                <div className="relative">
                  <select
                    value={filters.speedRange}
                    onChange={(e) => onFilterChange({ ...filters, speedRange: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg text-sm outline-none appearance-none cursor-pointer transition-all"
                    style={{
                      backgroundColor: 'var(--space-900)',
                      border: '1px solid rgba(0,229,204,0.15)',
                      color: filters.speedRange ? 'var(--text-primary)' : 'var(--text-muted)',
                    }}
                  >
                    {SPEED_RANGES.map(range => (
                      <option key={range.value} value={range.value}>{range.label}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-muted)' }} />
                </div>

                {/* Reset Button */}
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1.5 text-xs py-1 px-2 rounded transition-colors hover:opacity-80"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <RotateCcw size={12} />
                  إعادة تعيين
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Flights List */}
      <div className="flex-1 flex flex-col min-h-0">
        <button
          onClick={() => setShowFlights(!showFlights)}
          className="flex-shrink-0 w-full flex items-center justify-between p-3 border-y"
          style={{ borderColor: 'rgba(0,229,204,0.1)' }}
        >
          <div className="flex items-center gap-2">
            <PlaneTakeoff size={16} style={{ color: 'var(--radar-cyan)' }} />
            <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              الرحلات النشطة
            </span>
            <span
              className="text-xs px-2 py-0.5 rounded-full font-mono-data"
              style={{
                backgroundColor: 'rgba(0,229,204,0.15)',
                color: 'var(--radar-cyan)',
              }}
            >
              {activeFlights.length}
            </span>
          </div>
          {showFlights ? <ChevronUp size={16} style={{ color: 'var(--text-secondary)' }} /> : <ChevronDown size={16} style={{ color: 'var(--text-secondary)' }} />}
        </button>

        <AnimatePresence>
          {showFlights && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex-1 overflow-hidden flex flex-col"
            >
              {loading ? (
                <div className="flex-1 flex items-center justify-center">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: 'var(--radar-cyan)', borderTopColor: 'transparent' }} />
                    <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>جاري التحميل...</span>
                  </div>
                </div>
              ) : sortedFlights.length === 0 ? (
                <div className="flex-1 flex items-center justify-center p-4">
                  <span className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
                    لا توجد رحلات مطابقة للفلاتر
                  </span>
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto scrollbar-custom">
                  {sortedFlights.map((flight, index) => {
                    const isSelected = selectedFlight?.icao24 === flight.icao24;
                    const speedKts = (flight.velocity * 1.94384).toFixed(0);
                    const countryAr = COUNTRY_NAMES_AR[flight.originCountry] || flight.originCountry;
                    const isClimbing = flight.verticalRate > 1;
                    const isDescending = flight.verticalRate < -1;

                    return (
                      <motion.div
                        key={flight.icao24}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: Math.min(index * 0.03, 0.5) }}
                        onClick={() => onFlightSelect(flight)}
                        className="p-3 cursor-pointer transition-all border-b"
                        style={{
                          borderColor: 'rgba(0,229,204,0.05)',
                          backgroundColor: isSelected ? 'rgba(0,229,204,0.1)' : 'transparent',
                        }}
                        onMouseEnter={(e) => {
                          if (!isSelected) e.currentTarget.style.backgroundColor = 'rgba(0,229,204,0.05)';
                        }}
                        onMouseLeave={(e) => {
                          if (!isSelected) e.currentTarget.style.backgroundColor = 'transparent';
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm font-mono-data" style={{ color: isSelected ? 'var(--radar-cyan)' : 'var(--text-primary)' }}>
                              {flight.callsign || flight.icao24.toUpperCase()}
                            </span>
                            <div className="flex flex-col">
                              {isClimbing && <ChevronUp size={12} style={{ color: 'var(--success)' }} />}
                              {isDescending && <ChevronDown size={12} style={{ color: 'var(--alert-coral)' }} />}
                            </div>
                          </div>
                          <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>
                            {countryAr}
                          </span>
                        </div>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-[11px] font-mono-data" style={{ color: 'var(--text-muted)' }}>
                            {flight.altitude.toFixed(0)} قدم
                          </span>
                          <span className="text-[11px] font-mono-data" style={{ color: 'var(--text-muted)' }}>
                            {speedKts} عقدة
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Export Buttons */}
      <div className="flex-shrink-0 p-3 border-t flex flex-col gap-2" style={{ borderColor: 'rgba(0,229,204,0.1)' }}>
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={onExportPDF}
            className="flex flex-col items-center gap-1 py-2 px-1 rounded-lg transition-all hover:brightness-125"
            style={{
              backgroundColor: 'rgba(255,77,106,0.15)',
              border: '1px solid rgba(255,77,106,0.2)',
            }}
          >
            <FileText size={16} style={{ color: 'var(--alert-coral)' }} />
            <span className="text-[10px] font-medium" style={{ color: 'var(--alert-coral)' }}>PDF</span>
          </button>
          <button
            onClick={onExportExcel}
            className="flex flex-col items-center gap-1 py-2 px-1 rounded-lg transition-all hover:brightness-125"
            style={{
              backgroundColor: 'rgba(57,255,20,0.1)',
              border: '1px solid rgba(57,255,20,0.2)',
            }}
          >
            <FileSpreadsheet size={16} style={{ color: 'var(--success)' }} />
            <span className="text-[10px] font-medium" style={{ color: 'var(--success)' }}>Excel</span>
          </button>
          <button
            onClick={onScreenshot}
            className="flex flex-col items-center gap-1 py-2 px-1 rounded-lg transition-all hover:brightness-125"
            style={{
              backgroundColor: 'rgba(0,229,204,0.1)',
              border: '1px solid rgba(0,229,204,0.2)',
            }}
          >
            <Camera size={16} style={{ color: 'var(--radar-cyan)' }} />
            <span className="text-[10px] font-medium" style={{ color: 'var(--radar-cyan)' }}>صورة</span>
          </button>
        </div>
      </div>
    </motion.aside>
  );
};
