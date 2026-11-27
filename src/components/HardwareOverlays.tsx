import React from 'react';

interface BinderClipProps {
  className?: string;
  orientation?: 'left' | 'top';
}

export const BinderClip: React.FC<BinderClipProps> = ({
  className = '',
  orientation = 'left',
}) => {
  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        width={orientation === 'left' ? '44' : '38'}
        height={orientation === 'left' ? '34' : '44'}
        viewBox="0 0 44 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_6px_8px_rgba(0,0,0,0.65)]"
      >
        {/* Wire handles */}
        <path
          d="M12 10 C3 10, 2 3, 10 3 L20 3"
          stroke="#A8AEB5"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M12 24 C3 24, 2 31, 10 31 L20 31"
          stroke="#7C828A"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Main triangular gunmetal clamp body */}
        <path
          d="M14 6 L39 4 C41 4 42 5.5 42 7.5 L42 26.5 C42 28.5 41 30 39 30 L14 28 C12 27.8 11 26 11 24 L11 10 C11 8 12 6.2 14 6 Z"
          fill="url(#clipGrad)"
          stroke="#111214"
          strokeWidth="1"
        />
        {/* Metallic specular ridge */}
        <rect
          x="14"
          y="8.5"
          width="25"
          height="2.5"
          rx="1"
          fill="rgba(255,255,255,0.18)"
        />
        <rect
          x="14"
          y="23"
          width="25"
          height="1.8"
          rx="1"
          fill="rgba(0,0,0,0.45)"
        />
        <defs>
          <linearGradient id="clipGrad" x1="11" y1="4" x2="42" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B3E42" />
            <stop offset="45%" stopColor="#222426" />
            <stop offset="100%" stopColor="#121315" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export const Paperclip: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="26"
    height="54"
    viewBox="0 0 26 54"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none drop-shadow-[1px_3px_2px_rgba(0,0,0,0.35)] ${className}`}
    aria-hidden="true"
  >
    <path
      d="M8 15 V40 C8 46.5 18 46.5 18 40 V11 C18 4.5 6 4.5 6 11 V37 C6 41.2 13.5 41.2 13.5 37 V16"
      stroke="url(#silverWire)"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <defs>
      <linearGradient id="silverWire" x1="6" y1="5" x2="20" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E4E7EB" />
        <stop offset="45%" stopColor="#9CA3AF" />
        <stop offset="100%" stopColor="#525860" />
      </linearGradient>
    </defs>
  </svg>
);

interface RubberStampProps {
  text: string;
  tone?: 'red' | 'black';
  rotation?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const RubberStamp: React.FC<RubberStampProps> = ({
  text,
  tone = 'red',
  rotation = -10,
  size = 'md',
  className = '',
}) => {
  const colorClasses =
    tone === 'red'
      ? 'text-[#8B2626] border-[#8B2626]/85'
      : 'text-[#1E1E1E] border-[#1E1E1E]/85';

  const sizeClasses =
    size === 'sm'
      ? 'text-[10px] px-2 py-0.5 border-[1.5px]'
      : size === 'lg'
        ? 'text-lg sm:text-xl px-3.5 py-1 border-[2.5px]'
        : 'text-xs sm:text-sm px-2.5 py-0.5 border-2';

  return (
    <div
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`rubber-stamp inline-block font-bold uppercase select-none pointer-events-none opacity-80 ${colorClasses} ${sizeClasses} ${className}`}
    >
      {text}
    </div>
  );
};
