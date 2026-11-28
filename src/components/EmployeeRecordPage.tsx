import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Paperclip, RubberStamp } from './HardwareOverlays';

export const EmployeeRecordPage: React.FC = () => {
  const { profile, caseFile } = portfolioData;
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [failedPolaroids, setFailedPolaroids] = useState<Record<string, boolean>>({});

  return (
    <div className="flex flex-col h-full justify-between gap-2 text-[#1E1E1E]">
      {/* Top Section: Portrait + Metadata */}
      <div>
        <div className="flex items-center justify-between border-b-2 border-[#1E1E1E]/80 pb-1 mb-2">
          <h2 className="font-typewriter text-xs sm:text-sm uppercase tracking-wider font-bold">
            employee record
          </h2>
          <span className="font-mono text-[9.5px] text-[#8B2626] font-semibold">
            REF // {caseFile.refId}
          </span>
        </div>

        <div className="grid grid-cols-12 gap-3 items-start">
          {/* Top-Left Monochrome Portrait with Paperclip */}
          <div className="col-span-4 relative pt-1.5">
            <Paperclip className="absolute -top-2 left-1/2 -translate-x-1/2 z-20 scale-75" />
            <div className="relative aspect-[3/4] w-full bg-[#D8D1C0] p-1.5 border border-[#8E8572] shadow-[2px_4px_8px_rgba(0,0,0,0.22)] rotate-[-1.5deg]">
              {!portraitFailed ? (
                <img
                  src={profile.portraitSrc}
                  alt={profile.name}
                  decoding="async"
                  onError={() => setPortraitFailed(true)}
                  className="w-full h-full object-cover grayscale contrast-125 brightness-95"
                />
              ) : (
                <div className="w-full h-full bg-[#C7BFA9] flex flex-col items-center justify-center text-center p-2 border border-dashed border-[#6D6553]">
                  <User className="w-7 h-7 text-[#4D4639] mb-1 opacity-75" />
                  <span className="font-mono text-[8px] uppercase tracking-wider text-[#3F392E] leading-tight">
                    PORTRAIT
                    <br />
                    /assets/profile.jpg
                  </span>
                </div>
              )}
              <div className="absolute bottom-1 right-1.5 font-mono text-[7px] text-[#4E483C]/80">
                ID-2026
              </div>
            </div>
          </div>

          {/* Top-Right Metadata Block */}
          <div className="col-span-8 font-mono text-[9.5px] sm:text-[10.5px] space-y-1">
            <div className="border-b border-dotted border-[#1E1E1E]/40 pb-1">
              <span className="uppercase text-[9px] text-[#5B5446] block">Name</span>
              <span className="font-typewriter text-xs sm:text-sm font-bold text-[#141414]">
                {profile.name}
              </span>
            </div>
            <div className="border-b border-dotted border-[#1E1E1E]/40 pb-1">
              <span className="uppercase text-[9px] text-[#5B5446] block">Role / Type</span>
              <span className="text-[#1E1E1E] leading-tight block">{profile.role}</span>
            </div>
            <div className="border-b border-dotted border-[#1E1E1E]/40 pb-1">
              <span className="uppercase text-[9px] text-[#5B5446] block">Location</span>
              <span className="text-[#1E1E1E]">{profile.location}</span>
            </div>
            <div className="border-b border-dotted border-[#1E1E1E]/40 pb-1">
              <span className="uppercase text-[9px] text-[#5B5446] block">Education</span>
              <span className="text-[#1E1E1E] leading-tight block">
                {profile.educationSummary}
              </span>
            </div>
            <div>
              <span className="uppercase text-[9px] text-[#5B5446] block">Status</span>
              <span className="text-[#8B2626] font-semibold">{profile.availability}</span>
            </div>
          </div>
        </div>

        {/* Middle Bio Section */}
        <div className="mt-2.5 space-y-1.5 font-typewriter text-[10.5px] sm:text-[11.5px] leading-[1.45] text-[#222]">
          {profile.bioParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>

      {/* Bottom Polaroid Row */}
      <div className="relative pt-1.5 mt-0.5 border-t border-dashed border-[#1E1E1E]/25">
        <div className="flex items-center justify-between mb-1.5">
          <span className="font-mono text-[9px] uppercase tracking-widest text-[#5B5446]">
            ATTACHED FIELD EXHIBITS
          </span>
          <RubberStamp text="VERIFIED" tone="black" rotation={-4} size="sm" />
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-1">
          {profile.polaroids.map((pol) => {
            const isFallback = failedPolaroids[pol.id];
            return (
              <motion.div
                key={pol.id}
                initial={{ rotate: pol.rotation }}
                whileHover={{ scale: 1.06, rotate: 0, zIndex: 20 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="group relative bg-[#FAF8F2] p-1.5 pb-4 border border-[#CFC7B4] shadow-[0_4px_10px_rgba(0,0,0,0.22)] hover:shadow-[0_10px_20px_rgba(0,0,0,0.35)] cursor-pointer"
              >
                <Paperclip className="absolute -top-3 left-1/2 -translate-x-1/2 scale-[0.55] z-10" />
                <div className="aspect-square w-full bg-[#D7CFBD] overflow-hidden border border-[#BDB49F]">
                  {!isFallback ? (
                    <img
                      src={pol.src}
                      alt={pol.caption}
                      decoding="async"
                      onError={() =>
                        setFailedPolaroids((prev) => ({ ...prev, [pol.id]: true }))
                      }
                      className="w-full h-full object-cover sepia-[0.18] contrast-105"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-1 text-center bg-[#DDD5C3]">
                      <span className="font-mono text-[8px] text-[#5B5446] uppercase">
                        EXHIBIT
                      </span>
                      <span className="font-mono text-[7px] text-[#7A715E] mt-0.5 break-all">
                        {pol.src.replace('/assets/', '')}
                      </span>
                    </div>
                  )}
                </div>
                {pol.caption && (
                  <p className="mt-1 font-hand text-[11px] sm:text-xs text-[#242424] text-center leading-tight opacity-75 group-hover:opacity-100 transition-opacity truncate">
                    {pol.caption}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
