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
      <img
        src="/assets/binder-clip.png"
        alt=""
        draggable={false}
        className={`${
          orientation === 'left' ? 'w-14 h-auto' : 'w-11 h-auto -rotate-90'
        } drop-shadow-[2px_4px_4px_rgba(0,0,0,0.75)]`}
      />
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
      style={{
        transform: `rotate(${rotation}deg)`,
        maskImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 180 70' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='stampWear'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.52' numOctaves='3' seed='7'/%3E%3CfeComponentTransfer%3E%3CfeFuncA type='linear' slope='2.6' intercept='-0.42'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23stampWear)'/%3E%3C/svg%3E")`,
        WebkitMaskImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 180 70' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='stampWear'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.52' numOctaves='3' seed='7'/%3E%3CfeComponentTransfer%3E%3CfeFuncA type='linear' slope='2.6' intercept='-0.42'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23stampWear)'/%3E%3C/svg%3E")`,
      }}
      className={`rubber-stamp inline-block font-bold uppercase select-none pointer-events-none opacity-85 ${colorClasses} ${sizeClasses} ${className}`}
    >
      {text}
    </div>
  );
};
