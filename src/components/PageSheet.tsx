import React from 'react';

interface PageSheetProps {
  sheetRef: React.RefObject<HTMLDivElement>;
  sheenRef?: React.RefObject<HTMLDivElement>;
  backSheenRef?: React.RefObject<HTMLDivElement>;
  zIndex: number;
  flipped?: boolean;
  frontContent: React.ReactNode;
  backContent: React.ReactNode;
  isBackCover?: boolean;
}

/**
 * A 3D turning sheet hinged on the left spine (rotateY 0deg -> -180deg).
 * Front face is visible on the right side before turning;
 * Back face (rotated 180deg) becomes the left page after turning.
 */
export const PageSheet: React.FC<PageSheetProps> = ({
  sheetRef,
  sheenRef,
  backSheenRef,
  zIndex,
  flipped = false,
  frontContent,
  backContent,
  isBackCover = false,
}) => {
  return (
    <div
      ref={sheetRef}
      style={{ transformOrigin: 'left center', zIndex }}
      className={`preserve-3d absolute ${
        isBackCover ? 'inset-y-0 right-0 left-1/2' : 'inset-y-2 right-2 left-1/2'
      } will-change-transform`}
    >
      {/* FRONT FACE (Right Page before turn) */}
      <div
        className={`backface-hidden dossier-paper absolute ${
          isBackCover ? 'inset-y-2 right-2 left-0' : 'inset-0'
        } rounded-r-md border border-[#C6BEA9] shadow-[2px_4px_14px_rgba(0,0,0,0.22)] overflow-hidden ${
          flipped ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
      >
        <div className="spine-shadow-right pointer-events-none absolute inset-0 z-20" />
        {/* Moving specular curl sheen during flip */}
        {sheenRef && (
          <div
            ref={sheenRef}
            className="pointer-events-none absolute inset-0 z-30 opacity-0"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.48) 46%, rgba(0,0,0,0.2) 55%, transparent 100%)',
            }}
          />
        )}
        <div className="relative z-10 h-full w-full p-5 sm:p-6 overflow-y-auto dossier-scroll">
          {frontContent}
        </div>
      </div>

      {/* BACK FACE (Left Page after turn, or Closed Back Cover) */}
      <div
        className={`backface-hidden absolute inset-0 ${
          isBackCover
            ? 'rounded-l-xl overflow-visible'
            : 'dossier-paper rounded-l-md border border-[#C6BEA9] shadow-[-2px_4px_14px_rgba(0,0,0,0.22)] overflow-hidden'
        } ${flipped ? 'pointer-events-auto' : 'pointer-events-none'}`}
        style={{ transform: 'rotateY(180deg)' }}
      >
        {!isBackCover && (
          <div className="spine-shadow-left pointer-events-none absolute inset-0 z-20" />
        )}
        {backSheenRef && (
          <div
            ref={backSheenRef}
            className="pointer-events-none absolute inset-0 z-30 opacity-0"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.18) 45%, rgba(255,255,255,0.38) 54%, transparent 100%)',
            }}
          />
        )}
        {isBackCover ? (
          backContent
        ) : (
          <div className="relative z-10 h-full w-full p-5 sm:p-6 overflow-y-auto dossier-scroll">
            {backContent}
          </div>
        )}
      </div>
    </div>
  );
};
