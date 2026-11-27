import React from 'react';
import { RotateCcw } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { BinderClip } from './HardwareOverlays';

interface BackCoverProps {
  onRestart: () => void;
}

export const BackCover: React.FC<BackCoverProps> = ({ onRestart }) => {
  const { caseFile, profile } = portfolioData;

  return (
    <div className="kraft-surface relative h-full w-full rounded-l-xl rounded-r-[3px] border border-[#6E5332]/75 p-6 sm:p-8 flex flex-col justify-between text-[#1E1E1E] shadow-[-12px_24px_55px_rgba(0,0,0,0.85)]">
      {/* Right-side spine crease (back cover spine is on the right edge) */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-[#5c4324]/45 via-transparent to-transparent border-l border-[#6E5332]/25" />

      {/* Left-side elastic strap */}
      <div className="elastic-weave absolute -top-[2px] -bottom-[2px] left-8 sm:left-11 w-[14px] z-20 rounded-sm" />

      {/* Right spine hardware */}
      <BinderClip className="absolute -right-5 top-12 z-20 rotate-180" />
      <BinderClip className="absolute -right-5 bottom-12 z-20 rotate-180" />

      {/* Top Archive Header */}
      <div className="relative z-10 pl-8 flex items-start justify-between">
        <div>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#3B2B17]/80 block">
            END OF DOSSIER
          </span>
          <span className="font-mono text-xs font-bold text-[#1E1E1E]">
            {caseFile.header}
          </span>
        </div>
      </div>

      {/* Center Archive Seal / Inspection Box */}
      <div className="relative z-10 mx-auto w-[80%] max-w-[300px] bg-[#F4F0E5]/90 border-2 border-[#2A2A2A] p-4 shadow-[0_4px_12px_rgba(0,0,0,0.25)] rotate-[0.8deg]">
        <div className="border border-[#2A2A2A]/60 p-3 space-y-2 text-center">
          <div className="font-mono text-[9px] uppercase tracking-widest text-[#555]">
            ARCHIVE RECORD VERIFIED
          </div>
          <div className="font-hand text-2xl font-bold text-[#141414]">
            {profile.name}
          </div>
          <div className="font-mono text-[10px] text-[#333] border-t border-dotted border-[#2A2A2A]/40 pt-2">
            REF: <span className="text-[#8B2626] font-bold">{caseFile.refId}</span> • 2026
          </div>
          {/* Faux archive barcode */}
          <div
            className="mx-auto mt-2 h-6 w-40 opacity-75"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, #1E1E1E 0px, #1E1E1E 2px, transparent 2px, transparent 4px, #1E1E1E 4px, #1E1E1E 5px, transparent 5px, transparent 8px)',
            }}
          />
        </div>
      </div>

      {/* Bottom Action */}
      <div className="relative z-10 pl-8 flex items-center justify-end">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRestart();
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1E1E1E] text-[#EFECE1] font-mono text-[10px] uppercase tracking-wider hover:bg-[#8B2626] transition-colors shadow-md"
        >
          <RotateCcw className="w-3 h-3" />
          Back to Front Cover
        </button>
      </div>
    </div>
  );
};
