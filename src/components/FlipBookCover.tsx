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
      <div className="kraft-surface relative h-full w-full rounded-r-xl rounded-l-[3px] border border-[#6E5332]/75 shadow-[0_24px_55px_rgba(0,0,0,0.85)] flex flex-col justify-center overflow-visible">
        {/* Spine crease lines */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-[#5c4324]/45 via-transparent to-transparent border-r border-[#6E5332]/25" />
        <div className="pointer-events-none absolute inset-y-0 left-3 w-[1px] bg-black/15" />

        {/* Left Spine Hardware */}
        <BinderClip className="absolute -left-5 top-10 z-20" />
        <BinderClip className="absolute -left-5 bottom-10 z-20" />

        {/* Protruding Right-Edge Cover Tab */}
        <div
          className="kraft-surface absolute -right-7 top-12 w-7 h-28 rounded-r-md border border-l-0 border-[#6E5332]/70 shadow-[4px_3px_10px_rgba(0,0,0,0.45)] flex items-center justify-center"
          aria-hidden="true"
        >
          <span
            className="font-hand text-sm font-bold tracking-wide text-[#2A2014]/90 select-none"
            style={{ writingMode: 'vertical-rl' }}
          >
            {caseFile.tabLabel}
          </span>
        </div>

        {/* Central Adhesive Case Label */}
        <div className="relative z-10 mx-auto mt-6 w-[82%] max-w-[330px] bg-[#F4F0E5] p-1.5 shadow-[0_4px_12px_rgba(0,0,0,0.28)] border-2 border-[#2A2A2A] rotate-[-0.6deg]">
          <div className="border border-[#2A2A2A]/70 px-3.5 py-3 sm:px-4 sm:py-4">
            <div className="border-b-2 border-[#2A2A2A] pb-1.5 mb-2.5 flex items-center justify-between">
              <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#1E1E1E]">
                {caseFile.header}
              </span>
            </div>

            <div className="space-y-2.5 text-left">
              <div className="border-b border-dotted border-[#2A2A2A]/50 pb-1">
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#555] block">
                  NAME:
                </span>
                <span className="font-hand text-xl sm:text-2xl font-bold text-[#141414] leading-none">
                  {profile.name}
                </span>
              </div>

              <div className="border-b border-dotted border-[#2A2A2A]/50 pb-1">
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#555] block">
                  DETAILS:
                </span>
                <span className="font-typewriter text-[11px] sm:text-xs text-[#1E1E1E] leading-snug block mt-0.5">
                  {profile.role}
                </span>
              </div>

              <div className="flex items-baseline justify-between pt-0.5">
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#555]">
                  REF ID:
                </span>
                <span className="font-mono text-xs font-semibold tracking-widest text-[#8B2626]">
                  {caseFile.refId}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Three Organic Rubber Stamps */}
        <RubberStamp
          text={caseFile.stamps.topRight}
          tone="black"
          rotation={-12}
          size="md"
          className="absolute top-6 right-8 sm:right-10"
        />
        <RubberStamp
          text={caseFile.stamps.midRight}
          tone="red"
          rotation={-8}
          size="lg"
          className="absolute top-[58%] right-5 sm:right-7 z-20"
        />
        <RubberStamp
          text={caseFile.stamps.bottomRight}
          tone="black"
          rotation={-6}
          size="md"
          className="absolute bottom-8 right-9 sm:right-12"
        />

        {/* Right-Side Elastic Band (stretches & slides off on open) */}
        <div
          className={`elastic-weave absolute -top-[2px] -bottom-[2px] right-8 sm:right-11 w-[14px] z-30 rounded-sm transition-all duration-[420ms] ease-out ${
            isElasticReleased
              ? 'scale-y-[1.08] translate-x-16 opacity-0 pointer-events-none'
              : 'scale-y-100 translate-x-0 opacity-100'
          }`}
        />
      </div>
    </div>
  );
});

FlipBookCover.displayName = 'FlipBookCover';
