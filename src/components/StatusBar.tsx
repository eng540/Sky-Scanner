import React from 'react';
import { Wind, Plane } from 'lucide-react';
import { RadarLogo, ConnectionDot } from './AircraftIcon';

interface StatusBarProps {
  flightCount: number;
  activeCount: number;
  lastUpdate: Date;
  connectionStatus: 'connected' | 'disconnected' | 'error';
}

export const StatusBar: React.FC<StatusBarProps> = ({
  flightCount,
  activeCount,
  lastUpdate,
  connectionStatus,
}) => {
  const timeStr = lastUpdate.toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  return (
    <header className="glass-panel h-16 px-5 flex items-center justify-between fixed top-0 left-0 right-0 z-50">
      {/* Right: Logo & Title */}
      <div className="flex items-center gap-3">
        <RadarLogo size={36} />
        <div className="flex flex-col">
          <h1 className="text-lg font-extrabold tracking-wider text-glow-cyan" style={{ color: 'var(--radar-cyan)' }}>
            SKY-SCANNER
          </h1>
          <span className="text-[10px] font-medium -mt-1" style={{ color: 'var(--text-secondary)' }}>
            نظام الرادار الذكي
          </span>
        </div>
      </div>

      {/* Center: Quick Stats */}
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Plane size={18} style={{ color: 'var(--radar-cyan)' }} />
            <div className="flex flex-col items-start">
              <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>الطائرات النشطة</span>
              <span className="font-mono-data text-lg font-semibold text-glow-cyan" style={{ color: 'var(--radar-cyan)' }}>
                {activeCount}
              </span>
            </div>
          </div>
        </div>

        <div className="w-px h-8" style={{ backgroundColor: 'rgba(0,229,204,0.15)' }} />

        <div className="flex items-center gap-2">
          <Wind size={18} style={{ color: 'var(--text-secondary)' }} />
          <div className="flex flex-col items-start">
            <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>إجمالي الرحلات</span>
            <span className="font-mono-data text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
              {flightCount}
            </span>
          </div>
        </div>

        <div className="w-px h-8" style={{ backgroundColor: 'rgba(0,229,204,0.15)' }} />

        <div className="flex items-center gap-2">
          <div className="flex flex-col items-start">
            <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>الوقت المحلي</span>
            <span className="font-mono-data text-lg font-medium" style={{ color: 'var(--radar-cyan)' }}>
              {timeStr}
            </span>
          </div>
        </div>
      </div>

      {/* Left: Connection Status */}
      <div className="flex items-center gap-4">
        <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
          آخر تحديث: {lastUpdate.toLocaleTimeString('ar-EG', { hour12: false })}
        </span>
        <ConnectionDot status={connectionStatus} />
      </div>
    </header>
  );
};
