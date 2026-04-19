import React from 'react';

interface AircraftIconProps {
  heading: number;
  size?: number;
  isActive?: boolean;
  isGrounded?: boolean;
  onClick?: () => void;
}

export const AircraftIcon: React.FC<AircraftIconProps> = ({
  heading,
  size = 20,
  isActive = false,
  isGrounded = false,
}) => {
  const color = isGrounded ? '#5F8A8B' : isActive ? '#FF4D6A' : '#00E5CC';
  const glowColor = isGrounded ? 'rgba(95,138,139,0.3)' : isActive ? 'rgba(255,77,106,0.4)' : 'rgba(0,229,204,0.4)';

  return (
    <div
      className="relative flex items-center justify-center"
      style={{
        width: size + 8,
        height: size + 8,
        transform: `rotate(${heading}deg)`,
        transition: 'transform 1s linear',
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id={`glow-${isActive ? 'active' : isGrounded ? 'ground' : 'normal'}`}>
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M12 2L14 9H20L12 22L4 9H10L12 2Z"
          fill={color}
          filter={`url(#glow-${isActive ? 'active' : isGrounded ? 'ground' : 'normal'})`}
        />
      </svg>
      {isActive && (
        <div
          className="absolute inset-0 rounded-full animate-ping"
          style={{
            border: `1px solid ${color}`,
            backgroundColor: glowColor,
          }}
        />
      )}
    </div>
  );
};

export const RadarLogo: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <div className="relative" style={{ width: size, height: size }}>
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="20" stroke="#00E5CC" strokeWidth="1.5" opacity="0.3" />
      <circle cx="24" cy="24" r="14" stroke="#00E5CC" strokeWidth="1.5" opacity="0.5" />
      <circle cx="24" cy="24" r="8" stroke="#00E5CC" strokeWidth="1.5" opacity="0.7" />
      <circle cx="24" cy="24" r="2" fill="#00E5CC" />
      <line
        x1="24"
        y1="24"
        x2="24"
        y2="4"
        stroke="#00E5CC"
        strokeWidth="2"
        strokeLinecap="round"
        className="animate-radar-sweep"
        style={{ transformOrigin: '24px 24px' }}
      />
    </svg>
  </div>
);

export const ConnectionDot: React.FC<{ status: 'connected' | 'disconnected' | 'error' }> = ({ status }) => {
  const color = status === 'connected' ? '#39FF14' : status === 'error' ? '#FF4D6A' : '#FFB800';
  
  return (
    <div className="flex items-center gap-2">
      <div
        className={`w-2.5 h-2.5 rounded-full ${status === 'connected' ? 'animate-connection-pulse' : ''}`}
        style={{ backgroundColor: color }}
      />
      <span className="text-xs font-medium" style={{ color }}>
        {status === 'connected' ? 'متصل' : status === 'error' ? 'خطأ' : 'غير متصل'}
      </span>
    </div>
  );
};
