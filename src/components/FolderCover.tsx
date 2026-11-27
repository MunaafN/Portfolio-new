import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { BinderClip, RubberStamp } from './HardwareOverlays';
import { EmployeeRecordPage } from './EmployeeRecordPage';

interface FolderCoverProps {
  coverRef: React.RefObject<HTMLDivElement>;
  elasticRef: React.RefObject<HTMLDivElement>;
  coverShadowRef: React.RefObject<HTMLDivElement>;
}

export const FolderCover: React.FC<FolderCoverProps> = ({
  coverRef,
  elasticRef,
  coverShadowRef,
}) => {
  const { caseFile, profile } = portfolioData;

  return (
    <div
      ref={coverRef}
      className="preserve-3d absolute top-0 bottom-0 right-0 w-1/2 origin-left will-change-transform z-40"
      style={{ transformOrigin: 'left center' }}
    >
      {/* FRONT OF COVER (Visible at 0% scroll) */}
      <div className="backface-hidden kraft-surface absolute inset-0 rounded-r-xl rounded-l-[3px] border border-[#6E5332]/70 shadow-[0_24px_55px_rgba(0,0,0,0.85)] flex flex-col justify-center">
        {/* Spine crease lines */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-[#5c4324]/45 via-transparent to-transparent border-r border-[#6E5332]/25" />
        <div className="pointer-events-none absolute inset-y-0 left-3 w-[1px] bg-black/15" />

        {/* Left Spine Hardware: Two 3D metallic binder clips */}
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
        <div className="relative z-10 mx-auto w-[82%] max-w-[330px] bg-[#F4F0E5] p-1.5 shadow-[0_4px_12px_rgba(0,0,0,0.28)] border-2 border-[#2A2A2A] rotate-[-0.6deg]">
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
          className="absolute top-[52%] right-5 sm:right-7 z-20"
        />
        <RubberStamp
          text={caseFile.stamps.bottomRight}
          tone="black"
          rotation={-6}
          size="md"
          className="absolute bottom-8 right-9 sm:right-12"
        />

        {/* Subtle bottom-left archive mark */}
        <div className="absolute bottom-4 left-6 font-mono text-[9px] tracking-[0.2em] text-[#3B2B17]/75 uppercase">
          DEPT. OF CSE • ALIGARH
        </div>

        {/* Right-Side Elastic Band */}
        <div
          ref={elasticRef}
          className="elastic-weave absolute -top-[2px] -bottom-[2px] right-8 sm:right-11 w-[14px] z-30 rounded-sm will-change-transform"
        />
      </div>

      {/* BACK OF COVER (Inside-Left Cardboard Lining + Spread 1 Left Page: Employee Record) */}
      <div
        className="backface-hidden kraft-surface absolute inset-0 rounded-l-xl rounded-r-[3px] border border-[#6E5332]/70 shadow-[-12px_20px_50px_rgba(0,0,0,0.65)]"
        style={{ transform: 'rotateY(180deg)' }}
      >
        <BinderClip className="absolute -left-5 top-1/2 -translate-y-1/2 z-30" />

        {/* Left Dossier Page (aligned symmetrically with right pages) */}
        <div className="dossier-paper absolute inset-y-2 left-2 right-0 rounded-l-md border border-[#C6BEA9] shadow-[-4px_4px_16px_rgba(0,0,0,0.22)] overflow-hidden z-10">
          <div className="spine-shadow-left pointer-events-none absolute inset-0 z-20" />
          <div className="relative z-10 h-full w-full p-5 sm:p-6 overflow-y-auto dossier-scroll">
            <EmployeeRecordPage />
          </div>
        </div>

        {/* Dynamic shadow overlay during cover lift */}
        <div
          ref={coverShadowRef}
          className="pointer-events-none absolute inset-0 bg-black/0 rounded-l-xl z-20"
        />
      </div>
    </div>
  );
};
