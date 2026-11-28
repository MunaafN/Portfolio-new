import React from 'react';

const DUST_MOTES = [
  { left: '34%', top: '28%', size: 2, delay: '0s', duration: '9s' },
  { left: '42%', top: '62%', size: 1.5, delay: '1.4s', duration: '11s' },
  { left: '48%', top: '36%', size: 2, delay: '2.8s', duration: '8.5s' },
  { left: '55%', top: '54%', size: 1.5, delay: '0.7s', duration: '10s' },
  { left: '61%', top: '32%', size: 2, delay: '3.5s', duration: '9.5s' },
  { left: '38%', top: '48%', size: 1.5, delay: '4.1s', duration: '12s' },
  { left: '52%', top: '24%', size: 1.5, delay: '2.1s', duration: '10.5s' },
  { left: '64%', top: '46%', size: 2, delay: '1.1s', duration: '8.8s' },
  { left: '45%', top: '70%', size: 1.5, delay: '5.0s', duration: '11.5s' },
  { left: '58%', top: '66%', size: 1.5, delay: '3.0s', duration: '9.2s' },
];

/**
 * Static Night-Time Architect's Desk Background (z-0, pointer-events-none).
 * Normal steady warm night-time desk lamp glow with rising coffee steam and dust motes.
 */
export const DeskBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
      style={{
        background: 'linear-gradient(145deg, #050608 0%, #080A0D 52%, #0A0C10 100%)',
      }}
    >
      {/* Mobile (< 900px): Dark night-time cutting-mat grid */}
      <div
        className="min-[900px]:hidden absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to right, rgba(255, 255, 255, 0.025) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.025) 1px, transparent 1px)
          `,
          backgroundSize: '120px 120px, 120px 120px, 24px 24px, 24px 24px',
        }}
      />

      {/* Desktop / Tablet (>= 900px): Night-time desk background */}
      <img
        src="/assets/desk-bg.jpg"
        alt=""
        draggable={false}
        className="hidden min-[900px]:block absolute inset-0 w-full h-full object-fill brightness-[0.68] contrast-[1.08]"
      />

      {/* Rising Coffee Mug Steam Wisps (Top-Left Corner, Desktop) */}
      <div
        className="hidden min-[900px]:block absolute top-[4%] left-[4%] w-28 h-28"
        style={{ contain: 'layout style paint' }}
      >
        {[
          { left: '22%', delay: '0s', duration: '4.6s', width: 22, height: 42 },
          { left: '38%', delay: '1.2s', duration: '5.2s', width: 28, height: 48 },
          { left: '50%', delay: '2.5s', duration: '4.9s', width: 20, height: 40 },
          { left: '30%', delay: '3.6s', duration: '5.6s', width: 26, height: 46 },
        ].map((wisp, idx) => (
          <div
            key={idx}
            className="absolute bottom-6 rounded-full will-change-transform"
            style={{
              left: wisp.left,
              width: `${wisp.width}px`,
              height: `${wisp.height}px`,
              background:
                'radial-gradient(ellipse at center, rgba(235, 228, 215, 0.36) 0%, rgba(235, 228, 215, 0) 72%)',
              filter: 'blur(9px)',
              animation: `steamRise ${wisp.duration} ease-in-out ${wisp.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* Steady Warm Night-Time Overhead Desk Lamp Glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(255, 224, 170, 0.2) 0%, rgba(255, 208, 140, 0.08) 40%, rgba(5, 6, 8, 0) 68%)',
        }}
      />

      {/* Subtle Floating Dust Motes in the Lamp Beam */}
      <div
        className="hidden min-[900px]:block absolute inset-0"
        style={{
          maskImage:
            'radial-gradient(circle at 50% 44%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 56%)',
          WebkitMaskImage:
            'radial-gradient(circle at 50% 44%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 56%)',
        }}
      >
        {DUST_MOTES.map((mote, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#FFE8C3]"
            style={{
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              animation: `dustFloat ${mote.duration} linear ${mote.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* Night-Time Edge Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, transparent 48%, rgba(2, 3, 5, 0.68) 100%)',
        }}
      />
    </div>
  );
};
