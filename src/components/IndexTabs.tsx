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
                ? 'inset 0 1px 0 rgba(255,255,255,0.22), 4px 4px 12px rgba(0,0,0,0.45)'
                : 'inset 8px 0 10px -5px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.22), 2px 2px 6px rgba(0,0,0,0.28)',
              borderTop: isActive
                ? '1.5px solid rgba(255, 245, 215, 0.55)'
                : '1px solid rgba(60, 46, 26, 0.45)',
              borderRight: isActive
                ? '1.5px solid rgba(255, 245, 215, 0.55)'
                : '1px solid rgba(60, 46, 26, 0.45)',
              borderBottom: isActive
                ? '1.5px solid rgba(255, 245, 215, 0.55)'
                : '1px solid rgba(60, 46, 26, 0.45)',
              borderLeft: 'none',
            }}
            className={`pointer-events-auto relative w-11 py-4 pl-3 pr-1.5 flex items-center justify-center cursor-pointer transition-[transform,filter] duration-200 ease-out overflow-hidden ${
              isActive
                ? 'z-[6] translate-x-[6px] brightness-[1.08]'
                : 'z-[2] brightness-[0.86] saturate-[0.85] hover:translate-x-[4px] hover:brightness-[0.98]'
            }`}
            title={`Jump to ${tab.label}`}
          >
            {/* Subtle SVG paper-grain overlay */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-15 mix-blend-multiply"
              style={{
                backgroundImage:
                  'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 120 120\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'tg\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'2\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23tg)\'/%3E%3C/svg%3E")',
              }}
            />

            <span
              className={`relative z-10 font-typewriter text-[10px] tracking-[0.16em] uppercase select-none ${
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
