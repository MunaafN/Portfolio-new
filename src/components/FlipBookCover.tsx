import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { BinderClip, RubberStamp } from './HardwareOverlays';

interface FlipBookCoverProps {
  isElasticReleased?: boolean;
}

export const FlipBookCover = React.forwardRef<HTMLDivElement, FlipBookCoverProps>(
  ({ isElasticReleased = false }, ref) => {
    const { caseFile, profile } = portfolioData;

    return (
      <div ref={ref} data-density="hard" className="h-full w-full">
        <div
          className="relative h-[calc(100%+8px)] w-[calc(100%+16px)] -left-[12px] -top-[4px] flex flex-col justify-center overflow-visible bg-cover bg-center"
          style={{
            backgroundImage: "url('/assets/cover-kraft.png')",
            filter: 'drop-shadow(0 24px 48px rgba(0, 0, 0, 0.85))',
          }}
        >
          {/* Left Spine Hardware + Dark Contact Shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-10 w-6 h-8 rounded-r bg-black/45 blur-[2px] z-10"
          />
          <BinderClip className="absolute -left-[30px] top-10 z-20" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 bottom-10 w-6 h-8 rounded-r bg-black/45 blur-[2px] z-10"
          />
          <BinderClip className="absolute -left-[30px] bottom-10 z-20" />

          {/* Protruding Right-Edge Cover Tab (matched aged kraft texture) */}
          <div
            className="absolute -right-[25px] top-12 w-7 h-28 rounded-r-md flex items-center justify-center overflow-hidden bg-cover bg-right"
            aria-hidden="true"
            style={{
              backgroundImage: "url('/assets/cover-kraft.png')",
              filter: 'drop-shadow(4px 3px 8px rgba(0, 0, 0, 0.55))',
            }}
          >
            <span
              className="font-hand text-sm font-bold tracking-wide text-[#2A2014]/90 select-none"
              style={{ writingMode: 'vertical-rl' }}
            >
              {caseFile.tabLabel}
            </span>
          </div>

          {/* Central Adhesive Case Label (stained curled-corner paper PNG + live HTML text) */}
          <div
            className="relative z-10 mx-auto mt-4 w-[84%] max-w-[345px] px-5 py-5 sm:px-6 sm:py-6 rotate-[-0.6deg] bg-contain bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('/assets/label-paper.png')",
              backgroundSize: '100% 100%',
              filter: 'drop-shadow(0 6px 12px rgba(0, 0, 0, 0.38))',
            }}
          >
            <div className="mix-blend-multiply opacity-[0.88] px-2 py-1.5">
              <div className="border-b-2 border-[#231E18] pb-1.5 mb-2.5 flex items-center justify-between">
                <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#1E1B16]">
                  {caseFile.header}
                </span>
              </div>

              <div className="space-y-2.5 text-left">
                <div className="border-b border-dotted border-[#231E18]/45 pb-1">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#4A4236] block">
                    NAME:
                  </span>
                  <span className="font-hand text-xl sm:text-2xl font-bold text-[#181512] leading-none">
                    {profile.name}
                  </span>
                </div>

                <div className="border-b border-dotted border-[#231E18]/45 pb-1">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#4A4236] block">
                    DETAILS:
                  </span>
                  <span className="font-typewriter text-[11px] sm:text-xs text-[#1E1B16] leading-snug block mt-0.5">
                    {profile.role}
                  </span>
                </div>

                <div className="flex items-baseline justify-between pt-0.5">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#4A4236]">
                    REF ID:
                  </span>
                  <span className="font-mono text-xs font-semibold tracking-widest text-[#8B2626]">
                    {caseFile.refId}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Three Distressed Rubber Stamps (z-20, tucked under the z-30 elastic band) */}
          <RubberStamp
            text={caseFile.stamps.topRight}
            tone="black"
            rotation={-12}
            size="md"
            className="absolute top-6 right-7 sm:right-9 z-20"
          />
          <RubberStamp
            text={caseFile.stamps.midRight}
            tone="red"
            rotation={-8}
            size="lg"
            className="absolute top-[57%] right-4 sm:right-6 z-20"
          />
          <RubberStamp
            text={caseFile.stamps.bottomRight}
            tone="black"
            rotation={-6}
            size="md"
            className="absolute bottom-8 right-8 sm:right-10 z-20"
          />

          {/* Woven Black Elastic Band (z-30, wraps tightly around top & bottom edges) */}
          <div
            className={`elastic-weave absolute -top-[2px] -bottom-[2px] right-8 sm:right-11 w-[14px] z-30 rounded-[1px] overflow-hidden transition-all duration-[700ms] ease-out ${
              isElasticReleased
                ? 'scale-y-[1.09] translate-x-20 opacity-0 pointer-events-none'
                : 'scale-y-100 translate-x-0 opacity-100'
            }`}
            style={{
              boxShadow:
                'inset 1px 0 2px rgba(255,255,255,0.12), inset -1px 0 3px rgba(0,0,0,0.65), -3px 0 6px rgba(0,0,0,0.45), 3px 0 8px rgba(0,0,0,0.5)',
            }}
          >
            {/* Top & bottom wrap-around edge shading */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.22) 8px, transparent 18px, transparent calc(100% - 18px), rgba(0,0,0,0.22) calc(100% - 8px), rgba(0,0,0,0.72) 100%)',
              }}
            />
          </div>
        </div>
      </div>
    );
  }
);

FlipBookCover.displayName = 'FlipBookCover';
