import React from 'react';

/**
 * Atmospheric top-down Architect's Desk Background.
 * Fixed full-viewport layer (z-0, pointer-events-none) behind the portfolio.
 */
export const DeskBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
      style={{
        background: 'linear-gradient(145deg, #0C0E12 0%, #101318 52%, #12151B 100%)',
      }}
    >
      {/* Precision Cutting-Mat Grid: Minor 24px + Major 120px */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.065) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.065) 1px, transparent 1px),
            linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '120px 120px, 120px 120px, 24px 24px, 24px 24px',
        }}
      />

      {/* Subtle Matte Rubber Grain Texture (SVG fractalNoise, opacity 0.04) */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='matGrain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23matGrain)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Overhead Desk Lamp Warm Radial Spotlight */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255, 232, 195, 0.07) 0%, rgba(12, 14, 18, 0) 58%)',
        }}
      />

      {/* Deep Edge Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, transparent 52%, rgba(4, 5, 7, 0.78) 100%)',
        }}
      />

      {/* Physical Desk Props (Hidden < 900px, scaled 0.82 on 900-1279px, full on >= 1280px) */}
      <div className="hidden min-[900px]:block absolute inset-0">
        {/* 1. TOP-LEFT CORNER: Coffee Mug on Cork Coaster */}
        <div className="absolute -top-3 -left-3 xl:top-5 xl:left-6 origin-top-left scale-[0.82] xl:scale-100">
          <svg
            width="175"
            height="175"
            viewBox="0 0 175 175"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              filter:
                'drop-shadow(6px 8px 6px rgba(0,0,0,0.65)) drop-shadow(16px 22px 24px rgba(0,0,0,0.55))',
            }}
          >
            <defs>
              <radialGradient id="corkGrad" cx="42%" cy="38%" r="60%">
                <stop offset="0%" stopColor="#463527" />
                <stop offset="72%" stopColor="#3A2C20" />
                <stop offset="100%" stopColor="#261C14" />
              </radialGradient>
              <radialGradient id="mugRim" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#2C3037" />
                <stop offset="55%" stopColor="#1C1E22" />
                <stop offset="100%" stopColor="#101215" />
              </radialGradient>
              <radialGradient id="coffeeLiquid" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#2A1B12" />
                <stop offset="65%" stopColor="#170E09" />
                <stop offset="100%" stopColor="#0D0805" />
              </radialGradient>
              <filter id="corkNoise">
                <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" />
                <feColorMatrix type="saturate" values="0.3" />
              </filter>
              <clipPath id="corkClip">
                <circle cx="84" cy="88" r="66" />
              </clipPath>
            </defs>

            {/* Cork Coaster */}
            <circle cx="84" cy="88" r="68" fill="url(#corkGrad)" stroke="#221911" strokeWidth="2" />
            <circle
              cx="84"
              cy="88"
              r="66"
              fill="#000"
              opacity="0.16"
              filter="url(#corkNoise)"
              clipPath="url(#corkClip)"
            />
            <circle cx="84" cy="88" r="61" stroke="rgba(255,220,180,0.06)" strokeWidth="1" />

            {/* Mug Handle pointing ~2 o'clock */}
            <path
              d="M126 56 C152 40, 162 56, 138 78"
              stroke="#1C1E22"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M126 55 C148 41, 158 54, 138 74"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Mug Body & Rim */}
            <circle
              cx="84"
              cy="86"
              r="50"
              fill="url(#mugRim)"
              style={{ filter: 'drop-shadow(5px 7px 6px rgba(0,0,0,0.7))' }}
            />
            <circle cx="84" cy="86" r="44" fill="#121417" />
            {/* Espresso Liquid */}
            <circle cx="84" cy="86" r="41" fill="url(#coffeeLiquid)" />
            {/* Glossy Liquid Meniscus Highlight */}
            <path
              d="M54 70 A34 34 0 0 1 102 56"
              stroke="rgba(255,240,220,0.14)"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
            <ellipse
              cx="69"
              cy="71"
              rx="8"
              ry="3.5"
              transform="rotate(-28 69 71)"
              fill="rgba(255,245,230,0.08)"
            />
          </svg>
        </div>

        {/* 2. LEFT EDGE (MID-TO-LOWER): Architect's Ruler, Matte Pen & Paperclips */}
        <div className="absolute bottom-6 -left-4 xl:bottom-10 xl:left-4 origin-bottom-left scale-[0.82] xl:scale-100">
          <svg
            width="270"
            height="340"
            viewBox="0 0 270 340"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              filter:
                'drop-shadow(5px 7px 5px rgba(0,0,0,0.68)) drop-shadow(14px 18px 22px rgba(0,0,0,0.55))',
            }}
          >
            <defs>
              <linearGradient id="rulerMetal" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#2A2E35" />
                <stop offset="35%" stopColor="#1E2126" />
                <stop offset="100%" stopColor="#14161A" />
              </linearGradient>
              <linearGradient id="penBarrel" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#2A2D32" />
                <stop offset="30%" stopColor="#17191C" />
                <stop offset="100%" stopColor="#0D0E10" />
              </linearGradient>
            </defs>

            {/* Dark Metal Ruler (-10deg, clear on far left) */}
            <g transform="translate(14, 22) rotate(-10)">
              <rect
                x="0"
                y="0"
                width="36"
                height="280"
                rx="2"
                fill="url(#rulerMetal)"
                stroke="#0B0C0E"
                strokeWidth="1"
              />
              {/* Bevel highlight */}
              <line x1="1" y1="1" x2="1" y2="279" stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
              {/* Engraved mm/cm ticks */}
              {Array.from({ length: 45 }).map((_, i) => {
                const y = 12 + i * 5.8;
                const isMajor = i % 5 === 0;
                return (
                  <g key={i}>
                    <line
                      x1="35"
                      y1={y}
                      x2={isMajor ? 22 : 28}
                      y2={y}
                      stroke="rgba(215, 222, 232, 0.24)"
                      strokeWidth={isMajor ? 1 : 0.7}
                    />
                    {isMajor && i > 0 && (
                      <text
                        x="18"
                        y={y + 2.5}
                        fill="rgba(215, 222, 232, 0.25)"
                        fontSize="6"
                        fontFamily="monospace"
                        textAnchor="end"
                      >
                        {i / 5}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>

            {/* Matte Black Pen (10deg, positioned near lower-left edge of the file) */}
            <g transform="translate(200, 81) rotate(10)">
              {/* Pen Barrel */}
              <rect x="0" y="18" width="11" height="170" rx="4" fill="url(#penBarrel)" />
              {/* Tapered Tip */}
              <polygon points="1,188 10,188 5.5,208" fill="#1C1E22" />
              <circle cx="5.5" cy="208" r="1.2" fill="#8C939E" />
              {/* Metallic Pocket Clip */}
              <rect x="10" y="34" width="2.5" height="44" rx="1" fill="#6F7680" />
              <rect x="2.5" y="16" width="6" height="3" rx="1" fill="#525760" />
              {/* Cylindrical Specular Highlight */}
              <line
                x1="3"
                y1="22"
                x2="3"
                y2="184"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1.2"
              />
            </g>

            {/* Two Loose Brushed-Silver Paperclips (clear below pen) */}
            <g transform="translate(128, 276) rotate(-28)">
              <path
                d="M6 10 V28 C6 33 14 33 14 28 V7 C14 2 4 2 4 7 V25 C4 28.5 10 28.5 10 25 V11"
                stroke="#8E96A0"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
              />
            </g>
            <g transform="translate(160, 294) rotate(22)">
              <path
                d="M6 10 V28 C6 33 14 33 14 28 V7 C14 2 4 2 4 7 V25 C4 28.5 10 28.5 10 25 V11"
                stroke="#767E88"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          </svg>
        </div>

        {/* 3. TOP-RIGHT CORNER: Wooden Rubber Stamp & Black Ink Pad */}
        <div className="absolute -top-2 -right-2 xl:top-5 xl:right-6 origin-top-right scale-[0.82] xl:scale-100">
          <svg
            width="210"
            height="170"
            viewBox="0 0 210 170"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              filter:
                'drop-shadow(6px 8px 6px rgba(0,0,0,0.68)) drop-shadow(14px 20px 22px rgba(0,0,0,0.55))',
            }}
          >
            <defs>
              <linearGradient id="walnutBase" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6D5038" />
                <stop offset="55%" stopColor="#5B422E" />
                <stop offset="100%" stopColor="#3B2A1C" />
              </linearGradient>
              <radialGradient id="walnutKnob" cx="38%" cy="32%" r="65%">
                <stop offset="0%" stopColor="#7C5C42" />
                <stop offset="60%" stopColor="#5B422E" />
                <stop offset="100%" stopColor="#332316" />
              </radialGradient>
            </defs>

            {/* Matte-Black Ink Pad (34deg) */}
            <g transform="translate(122, 22) rotate(34)">
              <rect
                x="0"
                y="0"
                width="74"
                height="50"
                rx="4"
                fill="#16181C"
                stroke="#0B0C0E"
                strokeWidth="1.2"
              />
              {/* Bevelled lid edge */}
              <rect
                x="3"
                y="3"
                width="68"
                height="44"
                rx="3"
                fill="none"
                stroke="rgba(255,255,255,0.07)"
                strokeWidth="1"
              />
              {/* Recessed dark charcoal ink cushion */}
              <rect x="8" y="8" width="58" height="34" rx="2" fill="#0E1013" />
              <rect
                x="10"
                y="10"
                width="54"
                height="10"
                rx="1"
                fill="rgba(255,255,255,0.03)"
              />
            </g>

            {/* Wooden Rubber Stamp (-32deg) */}
            <g transform="translate(30, 82) rotate(-32)">
              {/* Rectangular Wooden Base */}
              <rect
                x="0"
                y="0"
                width="76"
                height="38"
                rx="3"
                fill="url(#walnutBase)"
                stroke="#2A1D12"
                strokeWidth="1"
              />
              <line
                x1="2"
                y1="2"
                x2="74"
                y2="2"
                stroke="rgba(255,230,200,0.12)"
                strokeWidth="1"
              />
              {/* Turned-Wood Handle Knob */}
              <ellipse cx="42" cy="21" rx="16" ry="15" fill="rgba(0,0,0,0.4)" />
              <circle cx="38" cy="19" r="14" fill="url(#walnutKnob)" stroke="#2E2014" strokeWidth="1" />
              <circle cx="34" cy="15" r="5" fill="rgba(255,230,200,0.08)" />
            </g>
          </svg>
        </div>

        {/* 4. BOTTOM-RIGHT CORNER: Muted Ochre Sticky Note & Brass Magnifying Glass */}
        <div className="absolute -bottom-3 -right-3 xl:bottom-4 xl:right-5 origin-bottom-right scale-[0.82] xl:scale-100">
          <svg
            width="230"
            height="210"
            viewBox="0 0 230 210"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              filter:
                'drop-shadow(6px 8px 6px rgba(0,0,0,0.68)) drop-shadow(16px 20px 22px rgba(0,0,0,0.58))',
            }}
          >
            <defs>
              <linearGradient id="stickyOchre" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#BFA66B" />
                <stop offset="65%" stopColor="#B89F65" />
                <stop offset="100%" stopColor="#9B834E" />
              </linearGradient>
              <linearGradient id="brassRim" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#7C6440" />
                <stop offset="45%" stopColor="#564329" />
                <stop offset="100%" stopColor="#2B2216" />
              </linearGradient>
              <linearGradient id="knurledHandle" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#353940" />
                <stop offset="40%" stopColor="#1E2024" />
                <stop offset="100%" stopColor="#101214" />
              </linearGradient>
            </defs>

            {/* Muted Ochre Sticky Note (11deg) with lifted bottom corner */}
            <g transform="translate(36, 28) rotate(11)">
              {/* Lifted corner shadow */}
              <polygon points="8,98 98,104 94,88" fill="rgba(0,0,0,0.45)" />
              <path
                d="M0 0 H98 V92 C98 96 95 99 90 100 L0 96 Z"
                fill="url(#stickyOchre)"
                stroke="rgba(40,32,18,0.35)"
                strokeWidth="0.8"
              />
              {/* Faint adhesive top strip */}
              <rect x="0" y="0" width="98" height="14" fill="rgba(0,0,0,0.06)" />
              {/* Subtle note lines */}
              <line x1="14" y1="34" x2="72" y2="34" stroke="rgba(30,24,14,0.18)" strokeWidth="1.2" />
              <line x1="14" y1="48" x2="82" y2="48" stroke="rgba(30,24,14,0.15)" strokeWidth="1.2" />
              <line x1="14" y1="62" x2="58" y2="62" stroke="rgba(30,24,14,0.15)" strokeWidth="1.2" />
            </g>

            {/* Brass Magnifying Glass overlapping bottom-right of sticky note */}
            <g
              style={{
                filter: 'drop-shadow(6px 8px 8px rgba(0,0,0,0.72))',
              }}
            >
              {/* Knurled Metal Handle angled downward-right */}
              <g transform="translate(154, 134) rotate(-42)">
                <rect x="-6" y="0" width="12" height="14" fill="#4A3A24" />
                <rect x="-7" y="14" width="14" height="68" rx="4" fill="url(#knurledHandle)" />
                {/* Knurling grooves */}
                {Array.from({ length: 10 }).map((_, i) => (
                  <line
                    key={i}
                    x1="-6"
                    y1={20 + i * 5.5}
                    x2="6"
                    y2={20 + i * 5.5}
                    stroke="rgba(255,255,255,0.07)"
                    strokeWidth="1"
                  />
                ))}
              </g>

              {/* Brass Circular Frame */}
              <circle cx="122" cy="106" r="46" fill="none" stroke="url(#brassRim)" strokeWidth="8" />
              <circle cx="122" cy="106" r="42" fill="rgba(200, 225, 240, 0.04)" />
              {/* Inner Rim Shadow */}
              <circle
                cx="122"
                cy="106"
                r="41.5"
                fill="none"
                stroke="rgba(0,0,0,0.45)"
                strokeWidth="2"
              />
              {/* Curved White Lens Reflection Arc */}
              <path
                d="M92 92 A34 34 0 0 1 132 74"
                stroke="rgba(255, 255, 255, 0.14)"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
};
