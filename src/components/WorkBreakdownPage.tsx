import React from 'react';
import { ExternalLink, Github, Layers } from 'lucide-react';
import { portfolioData, ProjectDossier } from '../data/portfolioData';
import { RubberStamp } from './HardwareOverlays';

interface WorkBreakdownPageProps {
  side: 'left' | 'right';
  onSelectProject: (project: ProjectDossier) => void;
}

export const WorkBreakdownPage: React.FC<WorkBreakdownPageProps> = ({
  side,
  onSelectProject,
}) => {
  const { projects } = portfolioData;
  const items = projects.slice(0, 2);

  return (
    <div className="flex flex-col h-full justify-between text-[#1E1E1E]">
      <div>
        <div className="flex items-center justify-between border-b-2 border-[#1E1E1E]/80 pb-1.5 mb-3">
          <h2 className="font-typewriter text-sm sm:text-base uppercase tracking-wider font-bold">
            {side === 'left'
              ? 'technical architecture // apps'
              : 'research & system notes'}
          </h2>
          <span className="font-mono text-[10px] text-[#8B2626] font-semibold">
            {side === 'left' ? 'SEC-02A' : 'SEC-02B'}
          </span>
        </div>

        <div className="space-y-2.5">
          {side === 'left' ? (
            items.map((proj) => (
              <div
                key={proj.id}
                className="relative bg-[#FAF7EE]/85 border border-[#C6BEA9] p-2.5 shadow-[0_2px_6px_rgba(0,0,0,0.08)]"
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#8B2626] font-semibold">
                      {proj.caseCode} • {proj.timeframe}
                    </span>
                    <h3 className="font-typewriter text-sm sm:text-base font-bold text-[#141414]">
                      {proj.title} — {proj.subtitle}
                    </h3>
                  </div>
                  <RubberStamp
                    text={proj.stampLabel}
                    tone={proj.stampTone}
                    rotation={-6}
                    size="sm"
                  />
                </div>

                <p className="font-typewriter text-[11px] leading-relaxed text-[#2C2C2C] mb-2">
                  {proj.summary}
                </p>

                {/* Architecture Wireframe Notes */}
                <div className="bg-[#EFECE1] border border-dashed border-[#8E8572] p-2 mb-2.5">
                  <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-[#5B5446] mb-1">
                    <Layers className="w-3 h-3" />
                    <span>Architecture & Wireframe Notes</span>
                  </div>
                  <ul className="space-y-1 font-mono text-[10px] text-[#222]">
                    {proj.architectureNotes.map((note, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-[#8B2626]">▸</span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack + Actions */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex flex-wrap gap-1">
                    {proj.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[9px] px-1.5 py-0.5 bg-[#E6E0D0] border border-[#BEB5A0] text-[#222]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[9.5px] text-[#1E1E1E] hover:text-[#8B2626] underline underline-offset-2"
                      >
                        <Github className="w-3 h-3" />
                        Code
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProject(proj)}
                      className="inline-flex items-center gap-1 font-mono text-[9.5px] px-2 py-0.5 bg-[#1E1E1E] text-[#EFECE1] hover:bg-[#8B2626] transition-colors"
                    >
                      Inspect <ExternalLink className="w-2.5 h-2.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <>
              {/* Neural Collaborative Filtering Research Card */}
              <div className="relative bg-[#FAF7EE]/85 border border-[#C6BEA9] p-2.5 shadow-[0_2px_6px_rgba(0,0,0,0.08)]">
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#8B2626] font-semibold">
                      RESEARCH 01 • RECOMMENDER SYSTEMS
                    </span>
                    <h3 className="font-typewriter text-sm sm:text-base font-bold text-[#141414]">
                      Neural Collaborative Filtering (NCF)
                    </h3>
                  </div>
                  <RubberStamp
                    text="VERIFIED"
                    tone="black"
                    rotation={-6}
                    size="sm"
                  />
                </div>

                <p className="font-typewriter text-[11px] leading-relaxed text-[#2C2C2C] mb-2">
                  Implemented GMF, MLP, and NeuMF neural recommendation architectures to model non-linear user-item interactions beyond traditional matrix factorization baselines.
                </p>

                <div className="bg-[#EFECE1] border border-dashed border-[#8E8572] p-2 mb-2">
                  <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-[#5B5446] mb-1">
                    <Layers className="w-3 h-3" />
                    <span>Model & Evaluation Pipeline</span>
                  </div>
                  <ul className="space-y-1 font-mono text-[10px] text-[#222]">
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#8B2626]">▸</span>
                      <span>Architectures: Generalized Matrix Factorization (GMF), Multi-Layer Perceptron (MLP), and fused NeuMF</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#8B2626]">▸</span>
                      <span>Datasets & Training: MovieLens and Pinterest implicit feedback with negative sampling</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#8B2626]">▸</span>
                      <span>Metrics: Top-K ranking evaluated via Hit Ratio (HR@10) and NDCG@10 against CF baselines</span>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1 pt-0.5">
                  {['Python', 'GMF', 'MLP', 'NeuMF', 'MovieLens', 'Pinterest', 'HR@10', 'NDCG@10'].map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[9px] px-1.5 py-0.5 bg-[#E6E0D0] border border-[#BEB5A0] text-[#222]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="mt-3 pt-2 border-t border-dotted border-[#1E1E1E]/35 flex items-center justify-between font-mono text-[9px] text-[#5B5446]">
        <span>WORK & ARCHITECTURE LOG</span>
        <span>{side === 'left' ? 'PG. 03' : 'PG. 04'}</span>
      </div>
    </div>
  );
};
