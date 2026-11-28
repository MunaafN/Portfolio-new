import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FolderKanban } from 'lucide-react';
import { portfolioData, ProjectDossier } from '../data/portfolioData';
import { RubberStamp } from './HardwareOverlays';

interface CaseDossiersPageProps {
  onSelectProject: (project: ProjectDossier) => void;
}

export const CaseDossiersPage: React.FC<CaseDossiersPageProps> = ({
  onSelectProject,
}) => {
  const { projects } = portfolioData;
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});

  return (
    <div className="flex flex-col h-full justify-between text-[#1E1E1E]">
      <div>
        <div className="flex items-center justify-between border-b-2 border-[#1E1E1E]/80 pb-1.5 mb-3">
          <div>
            <h2 className="font-typewriter text-sm sm:text-base uppercase tracking-wider font-bold">
              case dossiers
            </h2>
            <p className="font-mono text-[9.5px] text-[#5B5446] uppercase tracking-wider">
              Select a file to inspect full technical briefing
            </p>
          </div>
          <span className="font-mono text-[10px] px-1.5 py-0.5 border border-[#1E1E1E]/40 bg-[#E6E0D0]">
            {projects.length} FILES
          </span>
        </div>

        {/* 2-Column Grid of Miniature Tabbed Manila Folders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-1.5">
          {projects.map((project, index) => {
            const isFallback = failedThumbs[project.id];
            return (
              <motion.button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className={`group relative text-left pt-3 focus:outline-none ${
                  index === 2 ? 'sm:col-span-2' : ''
                }`}
              >
                {/* Mini Folder Top Tab */}
                <div className="absolute top-0 left-2 h-3.5 px-2.5 bg-[#C4A478] border border-b-0 border-[#7E613C]/70 rounded-t-sm flex items-center">
                  <span className="font-mono text-[8.5px] font-bold tracking-widest text-[#2A1E10]">
                    {project.caseCode}
                  </span>
                </div>

                {/* Folder Body */}
                <div className="relative kraft-surface rounded-b-md rounded-tr-md border border-[#7E613C]/80 p-2 shadow-[0_5px_12px_rgba(0,0,0,0.22)] group-hover:shadow-[0_10px_20px_rgba(0,0,0,0.3)] transition-shadow overflow-hidden">
                  {/* Slide-up Inner Preview Card */}
                  <div
                    className={`relative bg-[#14171C] rounded-sm overflow-hidden border border-[#2C313A] ${
                      index === 2 ? 'aspect-[21/9]' : 'aspect-[16/9]'
                    } mb-1.5 transform transition-transform duration-300 group-hover:-translate-y-1 shadow-inner`}
                  >
                    {!isFallback ? (
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        decoding="async"
                        onError={() =>
                          setFailedThumbs((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-gradient-to-br from-[#171B22] to-[#0E1116]">
                        <FolderKanban className="w-6 h-6 text-[#E5C185]/80 mb-1" />
                        <span className="font-mono text-[10px] font-semibold text-[#EFECE1] tracking-wide">
                          {project.title}
                        </span>
                        <span className="font-mono text-[8px] text-[#9CA3AF] mt-0.5">
                          {project.techStack.slice(0, 3).join(' • ')}
                        </span>
                      </div>
                    )}

                    {/* Stamp Overlay */}
                    <div className="absolute top-1.5 right-1.5 bg-[#EFECE1]/90 px-1 rounded-[2px]">
                      <RubberStamp
                        text={project.stampLabel}
                        tone={project.stampTone}
                        rotation={-7}
                        size="sm"
                      />
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="relative z-10 flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-typewriter text-xs sm:text-sm font-bold text-[#1E1E1E] leading-tight">
                        {project.title}
                      </h3>
                      <p className="font-mono text-[9.5px] text-[#3B2B17] mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 p-1 rounded bg-[#1E1E1E]/10 group-hover:bg-[#1E1E1E] group-hover:text-[#EFECE1] transition-colors">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Bottom Dossier Note */}
      <div className="mt-3 pt-2 border-t border-dotted border-[#1E1E1E]/35 flex items-center justify-between font-mono text-[9px] text-[#5B5446]">
        <span>CLICK ANY DOSSIER FOR FULL BRIEFING</span>
        <span>PG. 02</span>
      </div>
    </div>
  );
};
