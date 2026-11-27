import React from 'react';

export interface TabDefinition {
  id: string;
  code: string;
  label: string;
  bgColor: string;
  inkColor: string;
  targetStep: number;
}

export const TABS: TabDefinition[] = [
  {
    id: 'profile',
    code: '01',
    label: '01 PROFILE',
    bgColor: '#DDD5C2',
    inkColor: '#23201C',
    targetStep: 1,
  },
  {
    id: 'work',
    code: '02',
    label: '02 WORK',
    bgColor: '#BA9A6E',
    inkColor: '#1F1B16',
    targetStep: 2,
  },
  {
    id: 'exp',
    code: '03',
    label: '03 EXP',
    bgColor: '#988B6E',
    inkColor: '#1E1B16',
    targetStep: 3,
  },
  {
    id: 'contact',
    code: '04',
    label: '04 CONTACT',
    bgColor: '#CFAF4E',
    inkColor: '#1A1710',
    targetStep: 4,
  },
];

interface IndexTabsProps {
  activeTab: number;
  visible: boolean;
  onSelectTab: (step: number) => void;
}

export const IndexTabs: React.FC<IndexTabsProps> = ({
  activeTab,
  visible,
  onSelectTab,
}) => {
  if (!visible) return null;

  return (
    <div className="pointer-events-none absolute -right-[36px] top-8 bottom-8 flex flex-col justify-start gap-2.5">
      {TABS.map((tab, idx) => {
        const isActive = activeTab === idx;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectTab(tab.targetStep);
            }}
            style={{
              backgroundColor: tab.bgColor,
              color: tab.inkColor,
              borderRadius: '0 8px 8px 0',
              boxShadow: isActive
                ? 'inset 0 0 8px rgba(48, 30, 14, 0.24), inset 0 1px 0 rgba(255,255,255,0.22), 4px 4px 12px rgba(0,0,0,0.45)'
                : 'inset 8px 0 10px -5px rgba(0,0,0,0.45), inset 0 0 8px rgba(48, 30, 14, 0.34), inset 0 1px 0 rgba(255,255,255,0.18), 2px 2px 6px rgba(0,0,0,0.28)',
              borderTop: isActive
                ? '1.5px solid rgba(255, 245, 215, 0.55)'
                : '1px solid rgba(60, 46, 26, 0.5)',
              borderRight: isActive
                ? '1.5px solid rgba(255, 245, 215, 0.55)'
                : '1px solid rgba(60, 46, 26, 0.5)',
              borderBottom: isActive
                ? '1.5px solid rgba(255, 245, 215, 0.55)'
                : '1px solid rgba(60, 46, 26, 0.5)',
              borderLeft: 'none',
            }}
            className={`pointer-events-auto relative w-11 py-4 pl-3 pr-1.5 flex items-center justify-center cursor-pointer transition-[transform,filter] duration-200 ease-out overflow-hidden ${
              isActive
                ? 'z-[6] translate-x-[6px] brightness-[1.06]'
                : 'z-[2] brightness-[0.86] saturate-[0.85] hover:translate-x-[4px] hover:brightness-[0.98]'
            }`}
            title={`Jump to ${tab.label}`}
          >
            {/* Weathered aged paper texture overlay */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.38] mix-blend-multiply"
              style={{ backgroundImage: "url('/assets/dossier-paper.jpg')" }}
            />

            {/* Coarse SVG cardstock fibre grain */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-multiply"
              style={{
                backgroundImage:
                  'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 120 120\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'tg\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23tg)\'/%3E%3C/svg%3E")',
              }}
            />

            {/* Thumb-wear edge smudge + corner fold darkening */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mix-blend-multiply"
              style={{
                background: `
                  radial-gradient(ellipse 48% 68% at 88% 52%, rgba(48, 30, 14, 0.28) 0%, transparent 72%),
                  linear-gradient(225deg, rgba(40, 24, 10, 0.22) 0%, transparent 28%),
                  linear-gradient(315deg, rgba(40, 24, 10, 0.24) 0%, transparent 26%)
                `,
              }}
            />

            {/* Crease breaks, bent corner folds, hairline cracks & pulp specks */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 44 120"
              preserveAspectRatio="none"
            >
              {/* Diagonal crease break across tab */}
              <path
                d={
                  idx % 2 === 0
                    ? 'M4 28 L38 42 M18 82 L42 74'
                    : 'M6 72 L40 58 M14 22 L39 30'
                }
                stroke="rgba(36, 22, 8, 0.34)"
                strokeWidth="0.95"
                fill="none"
              />
              <path
                d={
                  idx % 2 === 0
                    ? 'M4 29 L38 43 M18 83 L42 75'
                    : 'M6 73 L40 59 M14 23 L39 31'
                }
                stroke="rgba(248, 232, 200, 0.36)"
                strokeWidth="0.7"
                fill="none"
              />

              {/* Crushed/bent outer corner crease & crack */}
              <path
                d="M32 4 L41 16 M34 114 L42 103"
                stroke="rgba(36, 22, 8, 0.38)"
                strokeWidth="0.9"
                fill="none"
              />
              <path
                d="M33 4 L41 15 M35 114 L42 104"
                stroke="rgba(250, 236, 208, 0.32)"
                strokeWidth="0.6"
                fill="none"
              />

              {/* Tiny edge nicks & micro-tears along outer right edge */}
              <path
                d="M44 36 L40 37.5 L44 39 M44 88 L41 89 L44 90.5"
                fill="rgba(16, 18, 22, 0.45)"
              />

              {/* Dark wood-pulp specks */}
              <circle cx="26" cy="18" r="0.7" fill="rgba(48, 30, 14, 0.45)" />
              <circle cx="34" cy="48" r="0.6" fill="rgba(48, 30, 14, 0.4)" />
              <circle cx="22" cy="66" r="0.75" fill="rgba(48, 30, 14, 0.42)" />
              <circle cx="36" cy="96" r="0.65" fill="rgba(48, 30, 14, 0.45)" />
            </svg>

            <span
              className={`relative z-10 font-typewriter text-[10px] tracking-[0.16em] uppercase select-none opacity-90 ${
                isActive ? 'font-bold' : 'font-medium'
              }`}
              style={{ writingMode: 'vertical-rl' }}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};
