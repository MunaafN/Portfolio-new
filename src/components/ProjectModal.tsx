import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import { ProjectDossier } from '../data/portfolioData';
import { Paperclip, RubberStamp } from './HardwareOverlays';

interface ProjectModalProps {
  project: ProjectDossier | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 28, scale: 0.96, rotate: -1 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl dossier-paper border-2 border-[#7E613C] rounded-md shadow-[0_30px_70px_rgba(0,0,0,0.85)] p-5 sm:p-7 max-h-[88vh] overflow-y-auto dossier-scroll text-[#1E1E1E]"
          >
            <Paperclip className="absolute -top-4 left-8 scale-90" />

            {/* Top Bar */}
            <div className="flex items-start justify-between gap-4 border-b-2 border-[#1E1E1E] pb-3 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8B2626]">
                    {project.caseCode} • {project.category}
                  </span>
                  <RubberStamp
                    text={project.stampLabel}
                    tone={project.stampTone}
                    rotation={-6}
                    size="sm"
                  />
                </div>
                <h2 className="font-typewriter text-xl sm:text-2xl font-bold text-[#141414]">
                  {project.title}
                </h2>
                <p className="font-mono text-xs text-[#5B5446]">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-1.5 border border-[#1E1E1E]/40 hover:bg-[#1E1E1E] hover:text-[#EFECE1] transition-colors"
                aria-label="Close briefing"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Thumbnail Preview */}
            {!imgFailed && (
              <div className="mb-4 rounded-sm overflow-hidden border border-[#9E9480] bg-[#14171C] aspect-[16/9]">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Overview */}
            <div className="mb-4">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-[#5B5446] mb-1">
                Executive Briefing
              </h3>
              <p className="font-typewriter text-xs sm:text-sm leading-relaxed text-[#222]">
                {project.summary}
              </p>
            </div>

            {/* Resume Key Bullet Points */}
            <div className="mb-4">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-[#5B5446] mb-1.5">
                Key Implementation Highlights
              </h3>
              <ul className="space-y-1.5 font-typewriter text-xs leading-relaxed text-[#222]">
                {project.highlights.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono text-[#8B2626] font-bold">▪</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mb-5">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-[#5B5446] mb-1.5">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10px] px-2 py-0.5 bg-[#E6E0D0] border border-[#B7AE97]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center justify-end gap-3 pt-3 border-t border-dotted border-[#1E1E1E]/35">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 border border-[#1E1E1E] hover:bg-[#1E1E1E] hover:text-[#EFECE1] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub Repository
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 bg-[#8B2626] text-[#FAF7EE] hover:bg-[#6E1C1C] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Live Demo
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
