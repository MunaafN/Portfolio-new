import React, { useCallback, useEffect, useRef, useState } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { ChevronDown, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ProjectDossier } from '../data/portfolioData';
import { FlipBookCover } from './FlipBookCover';
import { BackCover } from './BackCover';
import { IndexTabs } from './IndexTabs';
import { EmployeeRecordPage } from './EmployeeRecordPage';
import { CaseDossiersPage } from './CaseDossiersPage';
import { WorkBreakdownPage } from './WorkBreakdownPage';
import { ExperiencePage } from './ExperiencePage';
import { ContactPage } from './ContactPage';
import { playPaperRustle } from '../utils/sound';

interface FlipbookStageProps {
  soundEnabled: boolean;
  onSelectProject: (project: ProjectDossier) => void;
}

interface PageWrapperProps {
  side: 'left' | 'right';
  children: React.ReactNode;
}

const DossierPage = React.forwardRef<HTMLDivElement, PageWrapperProps>(
  ({ side, children }, ref) => (
    <div
      ref={ref}
      className={`h-full w-full ${
        side === 'left' ? 'py-[3px] pl-[3px] pr-0' : 'py-[3px] pr-[3px] pl-0'
      }`}
    >
      <div
        className={`dossier-paper relative h-full w-full border border-[#C6BEA9] overflow-hidden ${
          side === 'left'
            ? 'rounded-l-md shadow-[-4px_4px_16px_rgba(0,0,0,0.22)]'
            : 'rounded-r-md shadow-[4px_4px_16px_rgba(0,0,0,0.22)]'
        }`}
      >
        <div
          className={`${
            side === 'left' ? 'spine-shadow-left' : 'spine-shadow-right'
          } pointer-events-none absolute inset-0 z-20`}
        />
        <div className="relative z-10 h-full w-full p-4 sm:p-5 overflow-y-auto dossier-scroll">
          {children}
        </div>
      </div>
    </div>
  )
);
DossierPage.displayName = 'DossierPage';

const BackCoverPage = React.forwardRef<
  HTMLDivElement,
  { onRestart: () => void }
>(({ onRestart }, ref) => (
  <div ref={ref} data-density="hard" className="h-full w-full">
    <BackCover onRestart={onRestart} />
  </div>
));
BackCoverPage.displayName = 'BackCoverPage';

// Map page index (0..9) -> discrete spread step (0: Cover, 1..4: Spreads, 5: Back Cover)
function pageIndexToStep(pageIdx: number): number {
  if (pageIdx <= 0) return 0;
  if (pageIdx <= 2) return 1;
  if (pageIdx <= 4) return 2;
  if (pageIdx <= 6) return 3;
  if (pageIdx <= 8) return 4;
  return 5;
}

const STEP_TO_PAGE = [0, 1, 3, 5, 7, 9];

export const FlipbookStage: React.FC<FlipbookStageProps> = ({
  soundEnabled,
  onSelectProject,
}) => {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 900 : false
  );
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [settledStep, setSettledStep] = useState<number>(0);
  const [isFlipping, setIsFlipping] = useState<boolean>(false);
  const [isElasticReleasing, setIsElasticReleasing] = useState<boolean>(false);
  const [pendingStep, setPendingStep] = useState<number | null>(null);
  const currentStepRef = useRef<number>(0);
  const openTimerRef = useRef<number | null>(null);
  const [bookSize, setBookSize] = useState<{ width: number; height: number }>(() => {
    if (typeof window === 'undefined') return { width: 420, height: 551 };
    const h = Math.min(600, Math.floor(window.innerHeight * 0.7));
    const w = Math.min(430, Math.floor(window.innerWidth * 0.31), Math.floor((h * 8) / 10.5));
    return { width: w, height: Math.floor((w * 10.5) / 8) };
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const flipBookRef = useRef<any>(null);
  const lastWheelTimeRef = useRef<number>(0);
  const soundEnabledRef = useRef(soundEnabled);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 900);
      const h = Math.min(600, Math.floor(window.innerHeight * 0.7));
      const w = Math.min(
        430,
        Math.floor(window.innerWidth * 0.31),
        Math.floor((h * 8) / 10.5)
      );
      setBookSize({ width: w, height: Math.floor((w * 10.5) / 8) });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getApi = () => flipBookRef.current?.pageFlip?.();

  const goNext = useCallback(() => {
    if (currentStepRef.current === 0 && !isFlipping) {
      if (isElasticReleasing) return;
      setIsElasticReleasing(true);
      setPendingStep(1);
      if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
      // Pause 550ms so the elastic band stretch-and-slide animation is clearly visible before cover opens
      openTimerRef.current = window.setTimeout(() => {
        getApi()?.flipNext?.();
      }, 550);
      return;
    }
    setPendingStep((prev) => Math.min(5, (prev ?? currentStep) + 1));
    getApi()?.flipNext?.();
  }, [currentStep, isFlipping, isElasticReleasing]);

  const goPrev = useCallback(() => {
    setPendingStep((prev) => Math.max(0, (prev ?? currentStep) - 1));
    getApi()?.flipPrev?.();
  }, [currentStep]);

  const navigateToStep = useCallback(
    (targetStep: number) => {
      const api = getApi();
      if (!api) return;
      setPendingStep(targetStep);
      const targetPage = STEP_TO_PAGE[targetStep] ?? 0;
      if (isFlipping) {
        api.turnToPage(targetPage);
        currentStepRef.current = targetStep;
        setCurrentStep(targetStep);
        setSettledStep(targetStep);
        playPaperRustle(soundEnabledRef.current);
      } else {
        api.flip(targetPage);
      }
    },
    [isFlipping]
  );

  // Smooth scroll-driven page turning only when scrolling outside scrollable page content
  useEffect(() => {
    if (isMobile) return;
    const handleWheel = (e: WheelEvent) => {
      const target = e.target as HTMLElement | null;
      const scrollBox = target?.closest('.dossier-scroll') as HTMLElement | null;
      if (scrollBox && scrollBox.scrollHeight > scrollBox.clientHeight + 2) {
        return;
      }

      if (Math.abs(e.deltaY) < 12) return;
      const now = performance.now();
      if (now - lastWheelTimeRef.current < 480) return;
      lastWheelTimeRef.current = now;

      if (e.deltaY > 0) {
        goNext();
      } else {
        goPrev();
      }
    };
    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [isMobile, goNext, goPrev]);

  // Keyboard ArrowRight / ArrowLeft accessibility
  useEffect(() => {
    if (isMobile) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobile, goNext, goPrev]);

  const handleFlip = useCallback((e: { data: number }) => {
    const newStep = pageIndexToStep(e.data);
    currentStepRef.current = newStep;
    setCurrentStep(newStep);
  }, []);

  const handleChangeState = useCallback((e: { data: string }) => {
    const flipping = e.data === 'flipping';
    setIsFlipping(flipping);
    if (flipping) {
      playPaperRustle(soundEnabledRef.current);
    } else {
      setPendingStep(null);
      setIsElasticReleasing(false);
      setSettledStep(currentStepRef.current);
    }
  }, []);

  // Allow outer 28px corner/edge pinch-to-flip; block drag-flip on inner buttons/links/inputs/scrollbars
  const handleInteractiveMouseDown = (e: React.SyntheticEvent) => {
    const target = e.target as HTMLElement;
    if ('clientX' in e.nativeEvent) {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const clientX = (e.nativeEvent as MouseEvent).clientX;
      if (clientX >= rect.right - 28 || clientX <= rect.left + 28) {
        return;
      }
    }
    if (target.closest('button, a, input, textarea, label')) {
      e.stopPropagation();
      return;
    }
    const scrollBox = target.closest('.dossier-scroll') as HTMLElement | null;
    if (
      scrollBox &&
      scrollBox.scrollHeight > scrollBox.clientHeight + 2 &&
      'clientX' in e.nativeEvent
    ) {
      const rect = scrollBox.getBoundingClientRect();
      const clientX = (e.nativeEvent as MouseEvent).clientX;
      if (clientX >= rect.right - 14) {
        e.stopPropagation();
      }
    }
  };

  // Mobile & Tablet (< 900px) Fallback
  if (isMobile) {
    return (
      <div className="min-h-screen desk-backdrop px-4 py-8 space-y-6">
        <div className="mx-auto max-w-md aspect-[3/4.1] relative perspective-stage">
          <div className="relative w-full h-full kraft-surface rounded-xl border border-[#6E5332]/70 p-6 shadow-[0_20px_45px_rgba(0,0,0,0.75)] flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="font-mono text-[10px] tracking-widest uppercase text-[#3B2B17]">
                CASE FILE 2026
              </span>
              <span className="rubber-stamp text-xs border-2 border-[#1E1E1E] px-2 py-0.5 -rotate-12">
                CONFIDENTIAL
              </span>
            </div>
            <div className="bg-[#F4F0E5] p-3 border-2 border-[#2A2A2A] shadow-md">
              <div className="border border-[#2A2A2A]/70 p-3 space-y-2">
                <div className="font-mono text-[10px] font-bold border-b border-[#2A2A2A] pb-1">
                  PORTFOLIO / CASE FILE No. 2026
                </div>
                <div className="font-hand text-2xl font-bold text-[#141414]">
                  Munaaf Nadeem Qazi
                </div>
                <div className="font-typewriter text-xs text-[#222]">
                  CSE Undergraduate • Full-Stack & AI Developer
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 text-[#E5C185] font-mono text-[10px] tracking-widest uppercase">
              <span>SCROLL TO INSPECT PAGES</span>
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-md space-y-6">
          <div className="dossier-paper rounded-md border border-[#C6BEA9] p-5 shadow-2xl">
            <EmployeeRecordPage />
          </div>
          <div className="dossier-paper rounded-md border border-[#C6BEA9] p-5 shadow-2xl">
            <CaseDossiersPage onSelectProject={onSelectProject} />
          </div>
          <div className="dossier-paper rounded-md border border-[#C6BEA9] p-5 shadow-2xl">
            <WorkBreakdownPage side="left" onSelectProject={onSelectProject} />
          </div>
          <div className="dossier-paper rounded-md border border-[#C6BEA9] p-5 shadow-2xl">
            <WorkBreakdownPage side="right" onSelectProject={onSelectProject} />
          </div>
          <div className="dossier-paper rounded-md border border-[#C6BEA9] p-5 shadow-2xl">
            <ExperiencePage side="left" />
          </div>
          <div className="dossier-paper rounded-md border border-[#C6BEA9] p-5 shadow-2xl">
            <ExperiencePage side="right" />
          </div>
          <div className="dossier-paper rounded-md border border-[#C6BEA9] p-5 shadow-2xl">
            <ContactPage side="left" soundEnabled={soundEnabled} />
          </div>
          <div className="dossier-paper rounded-md border border-[#C6BEA9] p-5 shadow-2xl">
            <ContactPage side="right" soundEnabled={soundEnabled} />
          </div>
        </div>
      </div>
    );
  }

  const showLeftBacking =
    currentStep >= 1 &&
    currentStep < 5 &&
    settledStep >= 1 &&
    settledStep < 5 &&
    !(isFlipping && pendingStep === 0);

  const showRightBacking =
    currentStep >= 1 &&
    currentStep < 5 &&
    settledStep >= 1 &&
    settledStep < 5 &&
    !(isFlipping && pendingStep === 5);

  // Allow outer 28px corner-peel; block corner-peel when hovering inner interactive buttons/links/inputs
  const handleInteractiveMouseMove = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    if (e.clientX >= rect.right - 28 || e.clientX <= rect.left + 28) {
      return;
    }
    const target = e.target as HTMLElement;
    if (target.closest('button, a, input, textarea, label')) {
      e.stopPropagation();
    }
  };

  return (
    <div className="relative h-screen w-full desk-backdrop flex items-center justify-center overflow-hidden px-6 select-none">
      {/* Main FlipBook Stage powered by react-pageflip (Hank-D-Tank/react-page-flip) */}
      <div
        data-testid="active-spread"
        onMouseDownCapture={handleInteractiveMouseDown}
        onPointerDownCapture={handleInteractiveMouseDown}
        onMouseMoveCapture={handleInteractiveMouseMove}
        className="relative flex items-center justify-center transition-transform duration-500 ease-out"
        style={{
          width: bookSize.width * 2,
          height: bookSize.height,
          transform:
            currentStep === 0
              ? `translateX(-${bookSize.width / 2}px)`
              : currentStep === 5
                ? `translateX(${bookSize.width / 2}px)`
                : 'translateX(0px)',
        }}
      >
        {/* Persistent Kraft Folder Backing (hidden cleanly during boundary cover open/close transitions) */}
        {showLeftBacking && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-3.5 -bottom-3.5 -left-4 right-1/2 z-0 bg-cover bg-center -scale-x-100"
            style={{
              borderRadius: '0 10px 10px 0',
              backgroundImage: "url('/assets/cover-kraft.png')",
              filter: 'drop-shadow(0 24px 48px rgba(0,0,0,0.85))',
            }}
          />
        )}
        {showLeftBacking && showRightBacking && (
          /* Continuous center kraft spine bridge recessed inside top/bottom notches */
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1 bottom-1 left-1/2 -translate-x-1/2 w-7 z-[1]"
            style={{
              background:
                'linear-gradient(to right, #9E7D52 0%, #86663E 38%, #5E4323 50%, #86663E 62%, #9E7D52 100%)',
            }}
          />
        )}
        {showRightBacking && (
          <>
            {/* Right-half kraft back cover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3.5 -bottom-3.5 left-1/2 -right-4 z-0 bg-cover bg-center"
              style={{
                borderRadius: '0 10px 10px 0',
                backgroundImage: "url('/assets/cover-kraft.png')",
                filter: 'drop-shadow(0 24px 48px rgba(0,0,0,0.85))',
              }}
            />

            {/* Minimum Underlying Page Stack (5 stepped cream/off-white sheets peeking 2-3px each on the right) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-1 right-[-13px] w-4 z-[4]"
            >
              {[
                { offset: 12, color: '#D9D0BE' },
                { offset: 9.5, color: '#DDD4C2' },
                { offset: 7, color: '#E2DAC9' },
                { offset: 4.5, color: '#E5DEC9' },
                { offset: 2, color: '#EAE4D6' },
              ].map((sheet, idx) => (
                <div
                  key={idx}
                  className="absolute inset-y-0 left-0 rounded-r-[4px]"
                  style={{
                    right: `${12 - sheet.offset}px`,
                    backgroundColor: sheet.color,
                    borderRight: '1px solid rgba(0, 0, 0, 0.16)',
                    boxShadow: '2px 0 4px rgba(0, 0, 0, 0.12)',
                  }}
                />
              ))}
            </div>
          </>
        )}

        <div className="relative z-10">
          <HTMLFlipBook
          ref={flipBookRef}
          width={bookSize.width}
          height={bookSize.height}
          size="fixed"
          minWidth={320}
          maxWidth={600}
          minHeight={420}
          maxHeight={780}
          maxShadowOpacity={0.5}
          drawShadow={true}
          showCover={true}
          flippingTime={currentStep === 0 ? 1100 : 680}
          usePortrait={false}
          startZIndex={10}
          autoSize={false}
          mobileScrollSupport={false}
          clickEventForward={true}
          useMouseEvents={true}
          swipeDistance={30}
          showPageCorners={true}
          disableFlipByClick={false}
          renderOnlyPageLengthChange={true}
          onFlip={handleFlip}
          onChangeState={handleChangeState}
          className=""
          style={{}}
          startPage={0}
        >
          {/* Page 0: Hard Kraft Front Cover */}
          <FlipBookCover
            isElasticReleased={
              isElasticReleasing ||
              currentStep >= 1 ||
              (isFlipping && pendingStep !== 0)
            }
          />

          {/* Spread 01: Employee Record (Left) + Case Dossiers (Right) */}
          <DossierPage side="left">
            <EmployeeRecordPage />
          </DossierPage>
          <DossierPage side="right">
            <CaseDossiersPage onSelectProject={onSelectProject} />
          </DossierPage>

          {/* Spread 02: Work & Architecture (Left & Right) */}
          <DossierPage side="left">
            <WorkBreakdownPage side="left" onSelectProject={onSelectProject} />
          </DossierPage>
          <DossierPage side="right">
            <WorkBreakdownPage side="right" onSelectProject={onSelectProject} />
          </DossierPage>

          {/* Spread 03: Service History & Technical Skills (Left & Right) */}
          <DossierPage side="left">
            <ExperiencePage side="left" />
          </DossierPage>
          <DossierPage side="right">
            <ExperiencePage side="right" />
          </DossierPage>

          {/* Spread 04: Communications & Dispatch Form (Left & Right) */}
          <DossierPage side="left">
            <ContactPage side="left" soundEnabled={soundEnabled} />
          </DossierPage>
          <DossierPage side="right">
            <ContactPage side="right" soundEnabled={soundEnabled} />
          </DossierPage>

          {/* Page 9: Hard Kraft Back Cover */}
          <BackCoverPage onRestart={() => navigateToStep(0)} />
          </HTMLFlipBook>
        </div>

        {/* Staggered Right-Edge Index Tabs */}
        <IndexTabs
          activeTab={Math.min(3, Math.max(0, currentStep - 1))}
          visible={showRightBacking}
          onSelectTab={(step) => navigateToStep(step)}
        />
      </div>

      {/* Bottom Controls & Scroll Prompt */}
      {currentStep === 0 ? (
        <button
          type="button"
          onClick={goNext}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-40 cursor-pointer group"
        >
          <div className="w-[1px] h-6 bg-gradient-to-b from-transparent via-[#E5C185]/80 to-[#E5C185]" />
          <ChevronDown className="w-4 h-4 text-[#E5C185] animate-bounce drop-shadow-[0_0_8px_rgba(229,193,133,0.7)]" />
          <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-[#E5C185] group-hover:text-white transition-colors">
            SCROLL DOWN TO UNVEIL
          </span>
        </button>
      ) : (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#1B2028]/85 border border-[#E5C185]/30 text-[#E5C185] font-mono text-[10px] tracking-widest uppercase backdrop-blur-md hover:border-[#E5C185]/70 transition-all"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>

          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#E5C185]/90 px-2">
            {currentStep === 5 ? 'CASE FILE CLOSED' : `SPREAD 0${currentStep} / 04`}
          </span>

          <button
            type="button"
            onClick={goNext}
            disabled={currentStep === 5}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#1B2028]/85 border border-[#E5C185]/30 text-[#E5C185] font-mono text-[10px] tracking-widest uppercase backdrop-blur-md hover:border-[#E5C185]/70 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <span>{currentStep === 4 ? 'Close' : 'Next'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          {currentStep < 5 && (
            <button
              type="button"
              onClick={() => navigateToStep(0)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#1B2028]/85 border border-[#E5C185]/20 text-[#E5C185]/75 font-mono text-[10px] tracking-wider uppercase hover:text-[#E5C185] hover:border-[#E5C185]/50 transition-all"
              title="Close File"
            >
              <X className="w-3 h-3" />
              <span>Close File</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
