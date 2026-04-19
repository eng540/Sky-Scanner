import { useState, useCallback, useRef } from 'react';
import type { Flight, FlightFilters } from '@/types/flight';
import { DEFAULT_FILTERS, COUNTRY_NAMES_AR } from '@/types/flight';
import { useFlights } from '@/hooks/useFlights';
import { StatusBar } from '@/components/StatusBar';
import { FlightMap } from '@/components/FlightMap';
import { Sidebar } from '@/components/Sidebar';
import { FlightDetails } from '@/components/FlightDetails';
import html2canvas from 'html2canvas';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import 'leaflet/dist/leaflet.css';

function App() {
  const [filters, setFilters] = useState<FlightFilters>(DEFAULT_FILTERS);
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  const { flights, activeFlights, loading, lastUpdate, connectionStatus } = useFlights(filters);

  const handleFlightSelect = useCallback((flight: Flight) => {
    setSelectedFlight(prev => prev?.icao24 === flight.icao24 ? null : flight);
  }, []);

  const handleCloseDetails = useCallback(() => {
    setSelectedFlight(null);
  }, []);

  const handleExportPDF = useCallback(() => {
    if (flights.length === 0) return;
    
    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    doc.setFontSize(18);
    doc.setTextColor(0, 229, 204);
    doc.text('Sky-Scanner Pro - تقرير حركة الملاحة الجوية', 140, 15, { align: 'center' });
    
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`تاريخ التقرير: ${new Date().toLocaleString('ar-EG')}`, 140, 22, { align: 'center' });
    doc.text(`إجمالي الرحلات: ${flights.length} | الرحلات النشطة: ${activeFlights.length}`, 140, 27, { align: 'center' });

    const headers = ['رقم الرحلة', 'ICAO24', 'الدولة', 'خط الطول', 'خط العرض', 'الارتفاع (قدم)', 'السرعة (عقدة)', 'الاتجاه°', 'الحالة'];
    const colWidths = [35, 25, 30, 30, 30, 30, 30, 25, 25];
    
    let y = 38;
    doc.setFillColor(8, 18, 33);
    doc.rect(10, y - 5, 270, 8, 'F');
    doc.setTextColor(0, 229, 204);
    doc.setFontSize(9);
    
    let x = 10;
    headers.forEach((h, i) => {
      doc.text(h, x + colWidths[i] / 2, y, { align: 'center' });
      x += colWidths[i];
    });

    y += 8;
    doc.setTextColor(50, 50, 50);
    
    flights.slice(0, 50).forEach((flight, idx) => {
      if (y > 185) {
        doc.addPage();
        y = 15;
      }
      
      if (idx % 2 === 0) {
        doc.setFillColor(240, 248, 248);
        doc.rect(10, y - 4, 270, 6, 'F');
      }
      
      const row = [
        flight.callsign || '-',
        flight.icao24.toUpperCase(),
        COUNTRY_NAMES_AR[flight.originCountry] || flight.originCountry,
        flight.longitude.toFixed(4),
        flight.latitude.toFixed(4),
        flight.altitude > 0 ? flight.altitude.toFixed(0) : '0',
        (flight.velocity * 1.94384).toFixed(0),
        flight.heading.toFixed(0),
        flight.onGround ? 'أرض' : 'جو',
      ];
      
      x = 10;
      row.forEach((cell, i) => {
        doc.text(String(cell), x + colWidths[i] / 2, y, { align: 'center' });
        x += colWidths[i];
      });
      y += 6;
    });

    doc.save(`sky-scanner-report-${Date.now()}.pdf`);
  }, [flights, activeFlights]);

  const handleExportExcel = useCallback(() => {
    if (flights.length === 0) return;

    const data = flights.map(f => ({
      'رقم الرحلة': f.callsign || '-',
      'ICAO24': f.icao24.toUpperCase(),
      'الدولة': COUNTRY_NAMES_AR[f.originCountry] || f.originCountry,
      'خط الطول': f.longitude,
      'خط العرض': f.latitude,
      'الارتفاع (متر)': f.altitude.toFixed(0),
      'السرعة (م/ث)': f.velocity.toFixed(1),
      'السرعة (عقدة)': (f.velocity * 1.94384).toFixed(0),
      'الاتجاه (درجة)': f.heading.toFixed(0),
      'معدل الصعود (م/ث)': f.verticalRate.toFixed(1),
      'على الأرض': f.onGround ? 'نعم' : 'لا',
      'آخر تحديث': new Date(f.lastUpdate * 1000).toLocaleString('ar-EG'),
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'الرحلات');
    
    // Set column widths
    const colWidths = [
      { wch: 15 }, { wch: 12 }, { wch: 15 }, { wch: 12 },
      { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 12 },
      { wch: 12 }, { wch: 15 }, { wch: 10 }, { wch: 20 },
    ];
    ws['!cols'] = colWidths;

    XLSX.writeFile(wb, `sky-scanner-data-${Date.now()}.xlsx`);
  }, [flights]);

  const handleScreenshot = useCallback(async () => {
    const mapElement = document.querySelector('.leaflet-container');
    if (!mapElement) return;
    
    try {
      const canvas = await html2canvas(mapElement as HTMLElement, {
        backgroundColor: '#050D1A',
        scale: 2,
      });
      const link = document.createElement('a');
      link.download = `sky-scanner-map-${Date.now()}.png`;
      link.href = canvas.toDataURL();
      link.click();
    } catch (err) {
      console.error('Screenshot failed:', err);
    }
  }, []);

  return (
    <div className="w-screen h-screen overflow-hidden" style={{ backgroundColor: 'var(--space-950)' }}>
      {/* Status Bar */}
      <StatusBar
        flightCount={flights.length}
        activeCount={activeFlights.length}
        lastUpdate={lastUpdate}
        connectionStatus={connectionStatus}
      />

      {/* Map Area */}
      <div ref={mapRef} className="absolute inset-0" style={{ top: '64px' }}>
        <FlightMap
          flights={flights}
          selectedFlight={selectedFlight}
          onFlightSelect={handleFlightSelect}
        />
      </div>

      {/* Sidebar */}
      <Sidebar
        flights={flights}
        filters={filters}
        onFilterChange={setFilters}
        selectedFlight={selectedFlight}
        onFlightSelect={handleFlightSelect}
        onExportPDF={handleExportPDF}
        onExportExcel={handleExportExcel}
        onScreenshot={handleScreenshot}
        loading={loading}
      />

      {/* Flight Details */}
      <FlightDetails
        flight={selectedFlight}
        onClose={handleCloseDetails}
      />

      {/* Map Legend - Bottom Left */}
      <div
        className="fixed bottom-4 right-[340px] z-30 glass-panel rounded-lg px-3 py-2 flex items-center gap-4"
      >
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--radar-cyan)', boxShadow: '0 0 6px rgba(0,229,204,0.5)' }} />
          <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>نشط</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--alert-coral)', boxShadow: '0 0 6px rgba(255,77,106,0.5)' }} />
          <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>محدد</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#5F8A8B' }} />
          <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>أرض</span>
        </div>
      </div>

      {/* Refresh Indicator */}
      {loading && (
        <div className="fixed top-20 left-4 z-50 glass-panel rounded-lg px-3 py-1.5 flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: 'var(--radar-cyan)', borderTopColor: 'transparent' }} />
          <span className="text-xs" style={{ color: 'var(--radar-cyan)' }}>جاري التحديث...</span>
        </div>
      )}
    </div>
  );
}

export default App;
