import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, FileText, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { RubberStamp } from './HardwareOverlays';
import { playStampThud } from '../utils/sound';

interface ContactPageProps {
  side: 'left' | 'right';
  soundEnabled: boolean;
}

export const ContactPage: React.FC<ContactPageProps> = ({ side, soundEnabled }) => {
  const { profile, socials, caseFile } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [dispatched, setDispatched] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    playStampThud(soundEnabled);
    setDispatched(true);
    const subject = encodeURIComponent(
      `[Case File ${caseFile.refId}] Dispatch from ${senderName || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `From: ${senderName}\nEmail: ${senderEmail}\n\n${message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  if (side === 'left') {
    return (
      <div className="flex flex-col h-full justify-between text-[#1E1E1E]">
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b-2 border-[#1E1E1E]/80 pb-1.5">
            <h2 className="font-typewriter text-sm sm:text-base uppercase tracking-wider font-bold">
              communications directory
            </h2>
            <RubberStamp text="OPEN CHANNEL" tone="black" rotation={-5} size="sm" />
          </div>

          <p className="font-typewriter text-[11.5px] leading-relaxed text-[#252525]">
            Direct channels for internship inquiries, full-stack engineering roles, or AI research collaborations.
          </p>

          {/* Direct Email Copy Box */}
          <div className="bg-[#FAF7EE] border-2 border-[#1E1E1E]/80 p-3 shadow-[0_3px_8px_rgba(0,0,0,0.08)]">
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#5B5446] block mb-1">
              PRIMARY ELECTRONIC MAIL
            </span>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs sm:text-sm font-semibold text-[#141414] truncate">
                {profile.email}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 font-mono text-[10px] px-2.5 py-1 bg-[#1E1E1E] text-[#EFECE1] hover:bg-[#8B2626] transition-colors shrink-0"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copied ? 'COPIED' : 'COPY'}
              </button>
            </div>
          </div>

          {/* Phone & Social Links */}
          <div className="space-y-2 font-mono text-xs">
            <div className="flex items-center justify-between bg-[#EFECE1] border border-[#BEB5A0] px-3 py-2">
              <span className="inline-flex items-center gap-2 text-[#1E1E1E]">
                <Phone className="w-3.5 h-3.5 text-[#8B2626]" />
                {profile.phone}
              </span>
              <span className="text-[9px] uppercase text-[#5B5446]">MOBILE</span>
            </div>

            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between bg-[#EFECE1] border border-[#BEB5A0] px-3 py-2 hover:border-[#1E1E1E] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <Github className="w-3.5 h-3.5" />
                github.com/MunaafN
              </span>
              <span className="text-[9px] uppercase text-[#8B2626]">OPEN ↗</span>
            </a>

            <a
              href={socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between bg-[#EFECE1] border border-[#BEB5A0] px-3 py-2 hover:border-[#1E1E1E] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <Linkedin className="w-3.5 h-3.5" />
                linkedin.com/in/munaaf-nadeem-qazi
              </span>
              <span className="text-[9px] uppercase text-[#8B2626]">OPEN ↗</span>
            </a>

            {socials.resumePdf && (
              <a
                href={socials.resumePdf}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between bg-[#C4A478]/45 border border-[#7E613C] px-3 py-2 hover:bg-[#C4A478]/70 transition-colors"
              >
                <span className="inline-flex items-center gap-2 font-semibold">
                  <FileText className="w-3.5 h-3.5 text-[#8B2626]" />
                  Download Official Resume (PDF)
                </span>
                <span className="text-[9px] uppercase font-bold">FILE ↗</span>
              </a>
            )}
          </div>
        </div>

        <div className="mt-3 pt-2 border-t border-dotted border-[#1E1E1E]/35 flex items-center justify-between font-mono text-[9px] text-[#5B5446]">
          <span>VERIFIED CONTACT CHANNELS</span>
          <span>PG. 07</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full justify-between text-[#1E1E1E]">
      <div>
        <div className="flex items-center justify-between border-b-2 border-[#1E1E1E]/80 pb-1.5 mb-3">
          <div>
            <h2 className="font-typewriter text-sm sm:text-base uppercase tracking-wider font-bold">
              dispatch / transmission form
            </h2>
            <p className="font-mono text-[9px] uppercase tracking-wider text-[#5B5446]">
              OFFICIAL OFFICE MEMO • TO: {profile.shortName.toUpperCase()}
            </p>
          </div>
          <Mail className="w-4 h-4 text-[#8B2626]" />
        </div>

        <form onSubmit={handleDispatch} className="space-y-3 font-mono text-xs">
          <div>
            <label className="block text-[9.5px] uppercase tracking-wider text-[#5B5446] mb-1">
              From (Name / Organization)
            </label>
            <input
              type="text"
              required
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="e.g. Recruiter / Engineering Lead"
              className="w-full bg-[#FAF7EE] border border-[#9E9480] px-2.5 py-1.5 text-xs font-typewriter focus:outline-none focus:border-[#8B2626]"
            />
          </div>

          <div>
            <label className="block text-[9.5px] uppercase tracking-wider text-[#5B5446] mb-1">
              Return Address (Email)
            </label>
            <input
              type="email"
              required
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full bg-[#FAF7EE] border border-[#9E9480] px-2.5 py-1.5 text-xs font-typewriter focus:outline-none focus:border-[#8B2626]"
            />
          </div>

          <div>
            <label className="block text-[9.5px] uppercase tracking-wider text-[#5B5446] mb-1">
              Dispatch Message
            </label>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your brief or inquiry..."
              className="w-full bg-[#FAF7EE] border border-[#9E9480] px-2.5 py-1.5 text-xs font-typewriter focus:outline-none focus:border-[#8B2626] resize-none"
            />
          </div>

          <div className="flex items-center justify-between pt-1">
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.94, rotate: -2 }}
              className="px-4 py-2 border-2 border-[#8B2626] text-[#8B2626] font-stamp text-sm font-bold tracking-[0.14em] uppercase hover:bg-[#8B2626] hover:text-[#FAF7EE] transition-colors shadow-[2px_3px_0px_rgba(139,38,38,0.28)]"
            >
              SEND DISPATCH
            </motion.button>

            {dispatched && (
              <motion.div
                initial={{ scale: 1.6, opacity: 0, rotate: -18 }}
                animate={{ scale: 1, opacity: 0.9, rotate: -8 }}
              >
                <RubberStamp text="DISPATCHED" tone="red" rotation={-8} size="sm" />
              </motion.div>
            )}
          </div>
        </form>
      </div>

      <div className="mt-3 pt-2 border-t border-dotted border-[#1E1E1E]/35 flex items-center justify-between font-mono text-[9px] text-[#5B5446]">
        <span>END OF CASE FILE // {caseFile.refId}</span>
        <span>PG. 08</span>
      </div>
    </div>
  );
};
