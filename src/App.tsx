import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  FolderCog,
  LayoutGrid,
  Maximize2,
  Minimize2,
  MonitorPlay,
  Pause,
  Play,
  Printer,
} from 'lucide-react';
import { DEFAULT_PROJECT_METADATA, SLIDES } from './data/defaultContent';
import { loadAllAssets, loadProjectMetadata } from './services/assetDb';
import { AssetSlotKey, ProjectMetadata, StoredAsset, SyncMessage } from './types/presentation';
import { CinematicOpening } from './components/CinematicOpening';
import { SlideRenderer } from './components/slides/SlideRenderer';
import { PresenterConsole } from './components/PresenterConsole';
import { AssetStudioModal } from './components/AssetStudioModal';
import { SlideOverviewModal } from './components/SlideOverviewModal';
import { PrintDeckView } from './components/PrintDeckView';

const SYNC_CHANNEL_NAME = 'waqf_ibb_presentation_sync_v1';

function formatClock(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function App() {
  const isStandalonePresenter = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('mode') === 'presenter';
  }, []);

  const [metadata, setMetadata] = useState<ProjectMetadata>(DEFAULT_PROJECT_METADATA);
  const [assets, setAssets] = useState<Partial<Record<AssetSlotKey, StoredAsset>>>({});

  const [showOpening, setShowOpening] = useState<boolean>(!isStandalonePresenter);
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const [showPresenterOverlay, setShowPresenterOverlay] = useState<boolean>(false);
  const [showAssetStudio, setShowAssetStudio] = useState<boolean>(false);
  const [showOverview, setShowOverview] = useState<boolean>(false);
  const [showPrintDeck, setShowPrintDeck] = useState<boolean>(false);

  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [totalElapsedSeconds, setTotalElapsedSeconds] = useState<number>(0);
  const [speakerElapsedSeconds, setSpeakerElapsedSeconds] = useState<number>(0);

  const [speakerTransitionBanner, setSpeakerTransitionBanner] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const channelRef = useRef<BroadcastChannel | null>(null);
  const prevSpeakerIdRef = useRef<number>(SLIDES[0].speakerId);

  // Load persisted metadata & IndexedDB assets
  useEffect(() => {
    let mounted = true;
    Promise.all([
      loadProjectMetadata(DEFAULT_PROJECT_METADATA),
      loadAllAssets(),
    ]).then(([loadedMeta, loadedAssets]) => {
      if (!mounted) return;
      setMetadata(loadedMeta);
      setAssets(loadedAssets);
    });
    return () => {
      mounted = false;
    };
  }, []);

  // BroadcastChannel synchronization between main presentation & standalone presenter tab
  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return;
    const channel = new BroadcastChannel(SYNC_CHANNEL_NAME);
    channelRef.current = channel;

    channel.onmessage = (event: MessageEvent<SyncMessage>) => {
      const msg = event.data;
      if (msg.type === 'SLIDE_CHANGE') {
        setShowOpening(false);
        setCurrentSlideIndex(msg.slideIndex);
      } else if (msg.type === 'TIMER_STATE') {
        setTotalElapsedSeconds(msg.elapsedSeconds);
        setIsTimerRunning(msg.isRunning);
      } else if (msg.type === 'REQUEST_STATE' && !isStandalonePresenter) {
        channel.postMessage({
          type: 'FULL_STATE',
          slideIndex: currentSlideIndex,
          elapsedSeconds: totalElapsedSeconds,
          isRunning: isTimerRunning,
        } satisfies SyncMessage);
      } else if (msg.type === 'FULL_STATE' && isStandalonePresenter) {
        setCurrentSlideIndex(msg.slideIndex);
        setTotalElapsedSeconds(msg.elapsedSeconds);
        setIsTimerRunning(msg.isRunning);
      }
    };

    if (isStandalonePresenter) {
      channel.postMessage({ type: 'REQUEST_STATE' } satisfies SyncMessage);
    }

    return () => {
      channel.close();
      channelRef.current = null;
    };
  }, [isStandalonePresenter, currentSlideIndex, totalElapsedSeconds, isTimerRunning]);

  // Speaker change detection: reset per-speaker timer & display brief elegant handoff cue
  useEffect(() => {
    const slide = SLIDES[currentSlideIndex];
    if (slide.speakerId !== prevSpeakerIdRef.current) {
      prevSpeakerIdRef.current = slide.speakerId;
      setSpeakerElapsedSeconds(0);
      const nextSpeaker = metadata.students.find((s) => s.id === slide.speakerId);
      if (nextSpeaker && !showOpening && !isStandalonePresenter) {
        setSpeakerTransitionBanner(`${nextSpeaker.name} — ${nextSpeaker.sectionTitle}`);
        const id = window.setTimeout(() => setSpeakerTransitionBanner(null), 2600);
        return () => window.clearTimeout(id);
      }
    }
  }, [currentSlideIndex, metadata.students, showOpening, isStandalonePresenter]);

  // Presentation timers tick
  useEffect(() => {
    if (!isTimerRunning) return;
    const interval = window.setInterval(() => {
      setTotalElapsedSeconds((t) => t + 1);
      setSpeakerElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isTimerRunning]);

  // Track Fullscreen API state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const broadcastSlide = useCallback((nextIdx: number) => {
    channelRef.current?.postMessage({
      type: 'SLIDE_CHANGE',
      slideIndex: nextIdx,
    } satisfies SyncMessage);
  }, []);

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, nextIndex));
      setDirection(clamped >= currentSlideIndex ? 1 : -1);
      setShowOpening(false);
      setCurrentSlideIndex(clamped);
      broadcastSlide(clamped);
    },
    [currentSlideIndex, broadcastSlide]
  );

  const nextSlide = useCallback(() => {
    if (showOpening) {
      setShowOpening(false);
      setCurrentSlideIndex(0);
      broadcastSlide(0);
      return;
    }
    if (currentSlideIndex < SLIDES.length - 1) {
      goToSlide(currentSlideIndex + 1);
    }
  }, [showOpening, currentSlideIndex, goToSlide, broadcastSlide]);

  const prevSlide = useCallback(() => {
    if (showOpening) return;
    if (currentSlideIndex > 0) {
      goToSlide(currentSlideIndex - 1);
    }
  }, [showOpening, currentSlideIndex, goToSlide]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await (stageRef.current ?? document.documentElement).requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted iframes
    }
  }, []);

  const toggleTimer = useCallback(() => {
    setIsTimerRunning((prev) => {
      const next = !prev;
      channelRef.current?.postMessage({
        type: 'TIMER_STATE',
        elapsedSeconds: totalElapsedSeconds,
        isRunning: next,
      } satisfies SyncMessage);
      return next;
    });
  }, [totalElapsedSeconds]);

  // Keyboard Navigation (Disabled when editing inputs in Asset Studio)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;
      if (isTyping || showAssetStudio || showPrintDeck) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.code === 'Space') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(SLIDES.length - 1);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'Escape') {
        if (showPresenterOverlay) setShowPresenterOverlay(false);
        if (showOverview) setShowOverview(false);
      } else if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        if (!isStandalonePresenter) setShowPresenterOverlay((v) => !v);
      } else if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        setShowOverview((v) => !v);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    nextSlide,
    prevSlide,
    goToSlide,
    toggleFullscreen,
    showAssetStudio,
    showPrintDeck,
    showPresenterOverlay,
    showOverview,
    isStandalonePresenter,
  ]);

  if (showPrintDeck) {
    return (
      <PrintDeckView
        slides={SLIDES}
        metadata={metadata}
        assets={assets}
        onClose={() => setShowPrintDeck(false)}
      />
    );
  }

  if (isStandalonePresenter) {
    return (
      <div className="h-screen w-screen overflow-hidden">
        <PresenterConsole
          slides={SLIDES}
          currentSlideIndex={currentSlideIndex}
          metadata={metadata}
          assets={assets}
          speakerElapsedSeconds={speakerElapsedSeconds}
          totalElapsedSeconds={totalElapsedSeconds}
          isTimerRunning={isTimerRunning}
          isStandaloneWindow
          onToggleTimer={toggleTimer}
          onResetSpeakerTimer={() => setSpeakerElapsedSeconds(0)}
          onResetAllTimers={() => {
            setIsTimerRunning(false);
            setTotalElapsedSeconds(0);
            setSpeakerElapsedSeconds(0);
          }}
          onNextSlide={nextSlide}
          onPrevSlide={prevSlide}
          onGoToSlide={goToSlide}
        />
      </div>
    );
  }

  const currentSlide = SLIDES[currentSlideIndex];
  const currentSpeaker =
    metadata.students.find((s) => s.id === currentSlide.speakerId) ?? metadata.students[0];
  const progressPercent = ((currentSlideIndex + 1) / SLIDES.length) * 100;

  // Varied Keynote transitions per slide type (never identical repetitive jump)
  const slideVariants = {
    enter: (dir: number) => {
      if (currentSlide.theme === 'dark') {
        return { opacity: 0, scale: 0.96 };
      }
      return { opacity: 0, x: dir > 0 ? -36 : 36 };
    },
    center: {
      opacity: 1,
      scale: 1,
      x: 0,
    },
    exit: (dir: number) => {
      if (currentSlide.theme === 'dark') {
        return { opacity: 0, scale: 1.03 };
      }
      return { opacity: 0, x: dir > 0 ? 36 : -36 };
    },
  };

  return (
    <div
      ref={stageRef}
      className="relative flex h-screen w-screen flex-col overflow-hidden bg-[#0A1F16] select-none"
      dir="rtl"
    >
      {/* Top 5-Speaker Segmented Progress Track */}
      <div className="relative z-30 h-1 w-full bg-[#083323]">
        <div
          className="h-full bg-gradient-to-l from-[#DFC070] to-[#1A7553] transition-all duration-500 ease-out"
          style={{ width: showOpening ? '2%' : `${progressPercent}%` }}
        />
      </div>

      {/* Main Presentation Canvas */}
      <div className="relative flex-1 overflow-hidden">
        {showOpening ? (
          <CinematicOpening
            metadata={metadata}
            assets={assets}
            onComplete={() => {
              setShowOpening(false);
              setCurrentSlideIndex(0);
              if (!isTimerRunning) setIsTimerRunning(true);
            }}
          />
        ) : (
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentSlide.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full"
            >
              <SlideRenderer
                slide={currentSlide}
                metadata={metadata}
                assets={assets}
                onReplayOpening={() => setShowOpening(true)}
              />
            </motion.div>
          </AnimatePresence>
        )}

        {/* Elegant Speaker Transition Banner */}
        <AnimatePresence>
          {speakerTransitionBanner && (
            <motion.div
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="pointer-events-none absolute top-5 left-1/2 z-40 -translate-x-1/2 rounded-xl border border-[#DFC070]/60 bg-[#083323]/95 px-6 py-2.5 text-sm font-semibold text-[#FAF7F0] shadow-xl"
            >
              {speakerTransitionBanner}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Presentation Control Bar */}
      <footer className="relative z-30 flex flex-wrap items-center justify-between gap-3 border-t border-[#DFC070]/20 bg-[#083323] px-5 py-2.5 text-xs text-[#FAF7F0]">
        {/* Navigation Controls + Slide Counter */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevSlide}
            disabled={showOpening || currentSlideIndex === 0}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-white/5 text-[#FAF7F0] transition-colors hover:bg-white/15 disabled:opacity-30"
            title="الشريحة السابقة (السهم الأيمن/الأيسر)"
            aria-label="الشريحة السابقة"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setShowOverview(true)}
            className="inline-flex items-center gap-2 rounded-md border border-[#DFC070]/30 bg-white/5 px-3 py-1.5 font-[var(--font-mono)] font-semibold text-[#DFC070] tabular-nums transition-colors hover:bg-[#DFC070] hover:text-[#083323]"
            title="عرض فهرس الشرائح (G)"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>
              {showOpening ? 'الافتتاحية' : `${currentSlide.numberLabel} / 15`}
            </span>
          </button>

          <button
            type="button"
            onClick={nextSlide}
            disabled={!showOpening && currentSlideIndex === SLIDES.length - 1}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-white/5 text-[#FAF7F0] transition-colors hover:bg-white/15 disabled:opacity-30"
            title="الشريحة التالية (Space أو السهم الأيمن)"
            aria-label="الشريحة التالية"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>

        {/* Active Speaker & Elapsed Clock */}
        <div className="hidden items-center gap-4 md:flex">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#DFC070]">{currentSpeaker.name}</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span className="text-white/80">
              الشرائح {currentSpeaker.slideStart}–{currentSpeaker.slideEnd}
            </span>
          </div>

          <span aria-hidden="true" className="text-white/25">
            |
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTimer}
              className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium text-[#DFC070] hover:bg-white/10"
              title="تشغيل/إيقاف المؤقت"
            >
              {isTimerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span className="font-[var(--font-mono)] tabular-nums">
                {formatClock(totalElapsedSeconds)} / 15:00
              </span>
            </button>
          </div>
        </div>

        {/* Utility Modes: Presenter Mode, Asset Studio, PDF, Fullscreen */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowPresenterOverlay(true)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#DFC070]/35 bg-white/5 px-3 py-1.5 font-medium text-[#DFC070] transition-colors hover:bg-[#DFC070] hover:text-[#083323]"
            title="وضع المتحدث (P)"
          >
            <MonitorPlay className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">شاشة المتحدث</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAssetStudio(true)}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 font-medium text-[#FAF7F0] transition-colors hover:bg-white/15"
          >
            <FolderCog className="h-3.5 w-3.5 text-[#DFC070]" />
            <span className="hidden sm:inline">استوديو المحتوى</span>
          </button>

          <button
            type="button"
            onClick={() => setShowPrintDeck(true)}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 font-medium text-[#FAF7F0] transition-colors hover:bg-white/15"
            title="نسخة PDF احتياطية"
          >
            <Printer className="h-3.5 w-3.5 text-[#DFC070]" />
            <span className="hidden sm:inline">PDF</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#1A7553] px-3 py-1.5 font-semibold text-white transition-colors hover:bg-[#238E66]"
            title="ملء الشاشة (F)"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {isFullscreen ? 'إنهاء ملء الشاشة' : 'ملء الشاشة'}
            </span>
          </button>
        </div>
      </footer>

      {/* Presenter Mode Overlay (Never shown to committee when opened on 2nd tab via ?mode=presenter) */}
      {showPresenterOverlay && (
        <div className="fixed inset-0 z-50">
          <PresenterConsole
            slides={SLIDES}
            currentSlideIndex={currentSlideIndex}
            metadata={metadata}
            assets={assets}
            speakerElapsedSeconds={speakerElapsedSeconds}
            totalElapsedSeconds={totalElapsedSeconds}
            isTimerRunning={isTimerRunning}
            onToggleTimer={toggleTimer}
            onResetSpeakerTimer={() => setSpeakerElapsedSeconds(0)}
            onResetAllTimers={() => {
              setIsTimerRunning(false);
              setTotalElapsedSeconds(0);
              setSpeakerElapsedSeconds(0);
            }}
            onNextSlide={nextSlide}
            onPrevSlide={prevSlide}
            onGoToSlide={goToSlide}
            onClose={() => setShowPresenterOverlay(false)}
          />
        </div>
      )}

      {/* Asset Studio Modal */}
      {showAssetStudio && (
        <AssetStudioModal
          metadata={metadata}
          assets={assets}
          onUpdateMetadata={setMetadata}
          onUpdateAssets={setAssets}
          onClose={() => setShowAssetStudio(false)}
        />
      )}

      {/* Direct Slide Jumper Overview */}
      {showOverview && (
        <SlideOverviewModal
          slides={SLIDES}
          metadata={metadata}
          currentSlideIndex={currentSlideIndex}
          onSelectSlide={goToSlide}
          onClose={() => setShowOverview(false)}
        />
      )}
    </div>
  );
}
