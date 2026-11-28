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
    <div className="relative h-full w-full p-6 sm:p-8 flex flex-col justify-between text-[#1E1E1E] overflow-visible">
      {/* Mirrored weathered kraft cardboard base (shadow applied only to bg layer, never wrapping text) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[4px] -bottom-[4px] -left-[4px] -right-[12px] bg-cover bg-center -scale-x-100 drop-shadow-[-12px_24px_48px_rgba(0,0,0,0.85)]"
        style={{ backgroundImage: "url('/assets/cover-kraft.png')" }}
      />

      {/* Left-side woven elastic strap (wraps tightly around top & bottom edges) */}
      <div
        className="elastic-weave absolute -top-[5px] -bottom-[5px] left-8 sm:left-11 w-[14px] z-20 rounded-[1px] overflow-hidden"
        style={{
          boxShadow:
            'inset 1px 0 2px rgba(255,255,255,0.12), inset -1px 0 3px rgba(0,0,0,0.65), -3px 0 6px rgba(0,0,0,0.45), 3px 0 8px rgba(0,0,0,0.5)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.22) 8px, transparent 18px, transparent calc(100% - 18px), rgba(0,0,0,0.22) calc(100% - 8px), rgba(0,0,0,0.72) 100%)',
          }}
        />
      </div>

      {/* Right spine hardware (photorealistic binder clips straddling right spine) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[10px] top-12 w-6 h-8 rounded-l bg-black/45 blur-[2px] z-10"
      />
      <BinderClip className="absolute -right-[38px] top-12 z-20 rotate-180" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[10px] bottom-12 w-6 h-8 rounded-l bg-black/45 blur-[2px] z-10"
      />
      <BinderClip className="absolute -right-[38px] bottom-12 z-20 rotate-180" />

      {/* Top Archive Header */}
      <div className="relative z-10 pl-8 flex items-start justify-between">
        <div>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#2A1E12]/85 block">
            END OF DOSSIER
          </span>
          <span className="font-mono text-xs font-bold text-[#1A140E]">
            {caseFile.header}
          </span>
        </div>
      </div>

      {/* Center Archive Seal / Inspection Box on stained curled-corner label paper */}
      <div className="relative z-10 mx-auto w-[82%] max-w-[315px] px-5 py-5 rotate-[0.8deg]">
        <img
          src="/assets/label-paper.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-fill drop-shadow-[0_6px_12px_rgba(0,0,0,0.38)]"
        />
        <div className="relative z-10 px-2 py-2 space-y-2 text-center">
          <div className="font-mono text-[9px] uppercase tracking-widest text-[#4A4236]">
            ARCHIVE RECORD VERIFIED
          </div>
          <div className="font-hand text-2xl font-bold text-[#181512]">
            {profile.name}
          </div>
          <div className="font-mono text-[10px] text-[#2A2520] border-t border-dotted border-[#231E18]/45 pt-2">
            REF: <span className="text-[#8B2626] font-bold">{caseFile.refId}</span> • 2026
          </div>
          {/* Faux archive barcode */}
          <div
            className="mx-auto mt-2 h-6 w-40 opacity-80"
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
