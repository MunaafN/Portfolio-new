import React from 'react';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { RubberStamp } from './HardwareOverlays';

interface ExperiencePageProps {
  side: 'left' | 'right';
}

export const ExperiencePage: React.FC<ExperiencePageProps> = ({ side }) => {
  const { experience, education, coursework, skills } = portfolioData;

  if (side === 'left') {
    return (
      <div className="flex flex-col h-full justify-between text-[#1E1E1E]">
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b-2 border-[#1E1E1E]/80 pb-1.5">
            <h2 className="font-typewriter text-sm sm:text-base uppercase tracking-wider font-bold">
              service history & clearance
            </h2>
            <RubberStamp text="CLEARED" tone="red" rotation={-5} size="sm" />
          </div>

          {/* Experience Logs */}
          <div className="space-y-3">
            {experience.map((exp) => (
              <div
                key={exp.id}
                className="bg-[#FAF7EE]/90 border border-[#C6BEA9] p-3.5 shadow-[0_2px_6px_rgba(0,0,0,0.08)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 font-mono text-[9.5px] font-bold text-[#8B2626] uppercase tracking-wider">
                    <Briefcase className="w-3 h-3" />
                    {exp.clearanceCode}
                  </span>
                  <span className="font-mono text-[9.5px] text-[#5B5446]">
                    {exp.period}
                  </span>
                </div>

                <h3 className="font-typewriter text-sm font-bold text-[#141414]">
                  {exp.role}
                </h3>
                <p className="font-mono text-[10.5px] text-[#3B2B17] mb-2">
                  {exp.organization} • {exp.location}
                </p>

                <ul className="space-y-1.5 font-typewriter text-[11px] leading-snug text-[#252525]">
                  {exp.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="font-mono text-[#8B2626] mt-0.5">–</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1 mt-2.5 pt-2 border-t border-dotted border-[#1E1E1E]/25">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[8.5px] px-1.5 py-0.5 bg-[#E6E0D0] border border-[#BEB5A0]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Education Record */}
          <div>
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#5B5446] mb-2">
              <GraduationCap className="w-3.5 h-3.5 text-[#8B2626]" />
              <span>Academic Clearance</span>
            </div>
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="bg-[#EFECE1] border border-[#BEB5A0] p-3"
              >
                <div className="flex flex-wrap justify-between items-baseline gap-2">
                  <h4 className="font-typewriter text-xs sm:text-sm font-bold text-[#141414]">
                    {edu.institution}
                  </h4>
                  <span className="font-mono text-[9.5px] text-[#5B5446]">
                    {edu.period}
                  </span>
                </div>
                <p className="font-mono text-[10.5px] text-[#222] mt-0.5">
                  {edu.degree}
                </p>
                <div className="flex items-center justify-between mt-1.5 font-mono text-[10px]">
                  <span className="text-[#5B5446]">{edu.location}</span>
                  <span className="font-bold text-[#8B2626]">{edu.grade}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 pt-2 border-t border-dotted border-[#1E1E1E]/35 flex items-center justify-between font-mono text-[9px] text-[#5B5446]">
          <span>SERVICE & ACADEMIC RECORD</span>
          <span>PG. 05</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full justify-between text-[#1E1E1E]">
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b-2 border-[#1E1E1E]/80 pb-1.5">
          <h2 className="font-typewriter text-sm sm:text-base uppercase tracking-wider font-bold">
            technical skills matrix
          </h2>
          <span className="font-mono text-[10px] text-[#8B2626] font-semibold">
            SPEC-SHEET
          </span>
        </div>

        {/* Categorized Technical Skills */}
        <div className="grid grid-cols-1 gap-2.5">
          {skills.map((cat) => (
            <div
              key={cat.code}
              className="bg-[#FAF7EE]/85 border border-[#C6BEA9] p-2.5"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1E1E1E]">
                  {cat.category}
                </span>
                <span className="font-mono text-[8.5px] text-[#8B2626]">
                  {cat.code}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cat.items.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-[9.5px] px-2 py-0.5 bg-[#E6E0D0] border border-[#B7AE97] text-[#1E1E1E]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Relevant Coursework */}
        <div className="bg-[#EFECE1] border border-dashed border-[#8E8572] p-3">
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#5B5446] mb-2">
            <Award className="w-3.5 h-3.5 text-[#8B2626]" />
            <span>Relevant Coursework</span>
          </div>
          <div className="space-y-1.5 font-mono text-[10px]">
            {coursework.map((cw) => (
              <div key={cw.group}>
                <span className="font-bold text-[#1E1E1E]">{cw.group}: </span>
                <span className="text-[#333]">{cw.subjects.join(', ')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 pt-2 border-t border-dotted border-[#1E1E1E]/35 flex items-center justify-between font-mono text-[9px] text-[#5B5446]">
        <span>TECHNICAL COMPETENCIES</span>
        <span>PG. 06</span>
      </div>
    </div>
  );
};
