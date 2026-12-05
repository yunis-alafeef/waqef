import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  FolderCog,
  Layers,
  LayoutGrid,
  Maximize2,
  Mic,
  Minimize2,
  Pause,
  Play,
  Printer,
} from 'lucide-react';
import { DEFAULT_PROJECT_METADATA, SLIDES } from './data/defaultContent';
import { loadAllAssets, loadProjectMetadata } from './services/assetDb';
import { AssetSlotKey, ProjectMetadata, StoredAsset, SyncMessage } from './types/presentation';
import { CinematicOpening } from './components/CinematicOpening';
import { SLIDE_MAX_STEPS, SlideRenderer } from './components/slides/SlideRenderer';
import { KEYNOTE_EASE } from './components/slides/MotionPrimitives';
import { PresenterConsole } from './components/PresenterConsole';
import { AssetStudioModal } from './components/AssetStudioModal';
import { SlideOverviewModal } from './components/SlideOverviewModal';
import { PrintDeckView } from './components/PrintDeckView';
import { ScaledSlideStage } from './components/ScaledSlideStage';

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

  // Progressive element/arrow reveal mode: auto-cascade by default, or manual click-by-click
  const [manualStepMode, setManualStepMode] = useState<boolean>(false);
  const [visibleStep, setVisibleStep] = useState<number>(1);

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

  const currentSlide = SLIDES[currentSlideIndex];
  const maxStepsForSlide = SLIDE_MAX_STEPS[currentSlide.id] ?? 4;

  // Load persisted metadata & IndexedDB assets
  useEffect(() => {
    let mounted = true;
    Promise.all([loadProjectMetadata(DEFAULT_PROJECT_METADATA), loadAllAssets()]).then(
      ([loadedMeta, loadedAssets]) => {
        if (!mounted) return;
        setMetadata(loadedMeta);
        setAssets(loadedAssets);
      }
    );
    return () => {
      mounted = false;
    };
  }, []);

  // Auto-cascade progressive elements & SVG arrows smoothly on slide entry
  useEffect(() => {
    if (showOpening || isStandalonePresenter) return;
    setVisibleStep(1);

    if (manualStepMode) return;

    const timers: number[] = [];
    for (let s = 2; s <= maxStepsForSlide; s++) {
      timers.push(window.setTimeout(() => setVisibleStep(s), (s - 1) * 520));
    }
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [currentSlideIndex, showOpening, manualStepMode, maxStepsForSlide, isStandalonePresenter]);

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

  // Speaker change detection: reset per-speaker timer & display brief handoff banner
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
    if (manualStepMode && visibleStep < maxStepsForSlide) {
      setVisibleStep((s) => Math.min(maxStepsForSlide, s + 1));
      return;
    }
    if (currentSlideIndex < SLIDES.length - 1) {
      goToSlide(currentSlideIndex + 1);
    }
  }, [
    showOpening,
    manualStepMode,
    visibleStep,
    maxStepsForSlide,
    currentSlideIndex,
    goToSlide,
    broadcastSlide,
  ]);

  const prevSlide = useCallback(() => {
    if (showOpening) return;
    if (manualStepMode && visibleStep > 1) {
      setVisibleStep((s) => Math.max(1, s - 1));
      return;
    }
    if (currentSlideIndex > 0) {
      goToSlide(currentSlideIndex - 1);
    }
  }, [showOpening, manualStepMode, visibleStep, currentSlideIndex, goToSlide]);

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

  // Keyboard Navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;
      if (isTyping || showAssetStudio || showPrintDeck) return;

      if (e.key === 'ArrowRight' || e.code === 'Space') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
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

  const currentSpeaker =
    metadata.students.find((s) => s.id === currentSlide.speakerId) ?? metadata.students[0];

  const isSpeakerBoundary =
    currentSlide.id === 4 ||
    currentSlide.id === 7 ||
    currentSlide.id === 10 ||
    currentSlide.id === 13;

  const slideVariants = {
    enter: (dir: number) => {
      if (currentSlide.theme === 'dark') {
        return { opacity: 0, scale: 0.96, x: 0, y: 0 };
      }
      if (isSpeakerBoundary) {
        return { opacity: 0, y: dir > 0 ? 44 : -44, scale: 0.975, x: 0 };
      }
      return { opacity: 0, x: dir > 0 ? -56 : 56, y: 0, scale: 0.99 };
    },
    center: {
      opacity: 1,
      scale: 1,
      x: 0,
      y: 0,
    },
    exit: (dir: number) => {
      if (currentSlide.theme === 'dark') {
        return { opacity: 0, scale: 1.03, x: 0, y: 0 };
      }
      if (isSpeakerBoundary) {
        return { opacity: 0, y: dir > 0 ? -36 : 36, scale: 0.98, x: 0 };
      }
      return { opacity: 0, x: dir > 0 ? 48 : -48, y: 0, scale: 0.99 };
    },
  };

  const speakerOrdinals = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس'];

  return (
    <MotionConfig reducedMotion="user">
    <div
      ref={stageRef}
      className={`relative flex h-screen w-screen flex-col justify-between overflow-hidden select-none ${
        isFullscreen ? 'bg-[#081A12]' : 'bg-[#ECE7DC]'
      }`}
      dir="rtl"
    >
      {/* Top Floating Bar (Matches Screenshot Style) */}
      {!isFullscreen && (
        <header className="relative z-30 flex flex-wrap items-center justify-between gap-2.5 px-4 pt-3 sm:px-6 sm:pt-4">
          {/* Speaker Identity Card */}
          <div className="flex items-center gap-2.5 rounded-lg border border-[#0E4D36]/12 bg-white px-4 py-2 shadow-sm">
            <span className="font-[var(--font-display)] text-sm font-bold text-[#C59B3B] sm:text-base">
              المتحدث {speakerOrdinals[currentSpeaker.id - 1] ?? currentSpeaker.id}
            </span>
            <span aria-hidden="true" className="text-[#C59B3B]/60">
              ·
            </span>
            <span className="font-[var(--font-display)] text-sm font-bold text-[#0E4D36] sm:text-base">
              {currentSpeaker.name}
            </span>
          </div>

          {/* Floating Utility Toolbar Card */}
          <div className="flex items-center gap-1 rounded-lg border border-[#0E4D36]/12 bg-white px-2 py-1.5 shadow-sm">
            <button
              type="button"
              onClick={() => setShowOverview(true)}
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-bold text-[#1A1D1B] transition-colors hover:bg-[#FAF7F0] hover:text-[#0E4D36]"
              title="فهرس الشرائح (G)"
            >
              <LayoutGrid className="h-4 w-4 text-[#0E4D36]" />
              <span>الشرائح</span>
            </button>

            <span className="h-5 w-px bg-[#0E4D36]/12" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setManualStepMode((m) => !m)}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                manualStepMode
                  ? 'bg-[#0E4D36] text-[#FAF7F0]'
                  : 'text-[#525B55] hover:bg-[#FAF7F0] hover:text-[#0E4D36]'
              }`}
              title="التبديل بين التدرج التلقائي والضغط خطوة بخطوة"
            >
              <Layers className="h-4 w-4" />
              <span className="hidden sm:inline">
                {manualStepMode ? `تدرج يدوي (${visibleStep}/${maxStepsForSlide})` : 'تدرج تلقائي'}
              </span>
            </button>

            <span className="h-5 w-px bg-[#0E4D36]/12" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setShowPresenterOverlay(true)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#0E4D36] transition-colors hover:bg-[#FAF7F0]"
              title="وضع المتحدث (P)"
              aria-label="وضع المتحدث"
            >
              <Mic className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setShowAssetStudio(true)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#0E4D36] transition-colors hover:bg-[#FAF7F0]"
              title="استوديو المحتوى والصور"
              aria-label="استوديو المحتوى والصور"
            >
              <FolderCog className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setShowPrintDeck(true)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#C59B3B] transition-colors hover:bg-[#FAF7F0]"
              title="تصدير نسخة PDF احتياطية"
              aria-label="تصدير PDF"
            >
              <Printer className="h-4 w-4" />
            </button>

            <span className="h-5 w-px bg-[#0E4D36]/12" aria-hidden="true" />

            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#1A1D1B] transition-colors hover:bg-[#FAF7F0] hover:text-[#0E4D36]"
              title="ملء الشاشة (F)"
              aria-label="ملء الشاشة"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>
        </header>
      )}

      {/* Center 16:9 Scaled Presentation Stage (Exact Desktop Layout on Desktop & Mobile!) */}
      <main className="relative flex min-h-0 flex-1 items-center justify-center">
        <ScaledSlideStage isFullscreen={isFullscreen}>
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
            <div className="relative h-[810px] w-[1440px] overflow-hidden bg-[#0E4D36]">
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={currentSlide.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.56, ease: KEYNOTE_EASE }}
                  style={{ willChange: 'transform, opacity' }}
                  className="absolute inset-0 h-[810px] w-[1440px]"
                >
                  <SlideRenderer
                    slide={currentSlide}
                    metadata={metadata}
                    assets={assets}
                    visibleStep={visibleStep}
                    onReplayOpening={() => setShowOpening(true)}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </ScaledSlideStage>

        {/* Speaker Transition Toast */}
        <AnimatePresence>
          {speakerTransitionBanner && (
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="pointer-events-none absolute top-4 left-1/2 z-40 -translate-x-1/2 rounded-xl border border-[#DFC070]/60 bg-[#083323]/95 px-6 py-2.5 text-sm font-semibold text-[#FAF7F0] shadow-xl"
            >
              {speakerTransitionBanner}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Fullscreen Floating Minimal Controls */}
        {isFullscreen && (
          <div className="absolute bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-xl border border-[#DFC070]/30 bg-[#083323]/90 px-4 py-2 text-xs text-[#FAF7F0] opacity-30 shadow-xl backdrop-blur-sm transition-opacity hover:opacity-100">
            <button
              type="button"
              onClick={prevSlide}
              disabled={showOpening || (currentSlideIndex === 0 && visibleStep <= 1)}
              className="rounded p-1 hover:bg-white/15 disabled:opacity-30"
              aria-label="السابق"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <span className="font-[var(--font-mono)] font-bold text-[#DFC070] tabular-nums">
              {showOpening ? 'الافتتاحية' : `${currentSlide.numberLabel} / 15`}
            </span>
            <button
              type="button"
              onClick={nextSlide}
              disabled={
                !showOpening &&
                currentSlideIndex === SLIDES.length - 1 &&
                (!manualStepMode || visibleStep >= maxStepsForSlide)
              }
              className="rounded p-1 hover:bg-white/15 disabled:opacity-30"
              aria-label="التالي"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="h-4 w-px bg-white/20" aria-hidden="true" />
            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex items-center gap-1 rounded px-2 py-1 hover:bg-white/15"
            >
              <Minimize2 className="h-3.5 w-3.5 text-[#DFC070]" />
              <span>إنهاء ملء الشاشة</span>
            </button>
          </div>
        )}
      </main>

      {/* Bottom Floating Control Dock (Matches Screenshot Design) */}
      {!isFullscreen && (
        <footer className="relative z-30 px-4 pb-3 sm:px-6 sm:pb-4">
          <div className="mx-auto flex max-w-5xl flex-col gap-3 rounded-xl border border-[#0E4D36]/12 bg-white px-4 py-3 shadow-sm">
            {/* 15 Architectural Slide Progress Squares */}
            <div className="flex items-center justify-center gap-1.5 sm:gap-2">
              {SLIDES.map((s, idx) => {
                const isActive = !showOpening && idx === currentSlideIndex;
                const isVisited = !showOpening && idx < currentSlideIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    title={`الشريحة ${s.numberLabel}: ${s.title}`}
                    aria-label={`الانتقال إلى الشريحة ${s.numberLabel}`}
                    className={`h-2.5 flex-1 max-w-6 rounded-[2px] transition-all ${
                      isActive
                        ? 'scale-110 bg-[#C59B3B]'
                        : isVisited
                          ? 'bg-[#0E4D36]'
                          : 'bg-[#D8D3C7] hover:bg-[#B8B0A0]'
                    }`}
                  />
                );
              })}
            </div>

            {/* 5 Speaker Segment Tabs */}
            <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1">
              {metadata.students.map((st, idx) => {
                const isSpeakerActive = !showOpening && st.id === currentSpeaker.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => goToSlide(st.slideStart - 1)}
                    className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                      isSpeakerActive
                        ? 'bg-[#083323] text-[#FAF7F0]'
                        : 'text-[#525B55] hover:bg-[#FAF7F0] hover:text-[#0E4D36]'
                    }`}
                  >
                    المتحدث {speakerOrdinals[idx]} ({st.slideStart}-{st.slideEnd})
                  </button>
                );
              })}
            </div>

            {/* Navigation Row: Slide Counter + Prev/Next + Clock */}
            <div className="flex items-center justify-between gap-3 border-t border-[#0E4D36]/10 pt-2.5">
              <div className="flex items-center gap-3">
                <span className="font-[var(--font-mono)] text-base font-bold text-[#0E4D36] tabular-nums sm:text-lg">
                  {showOpening ? '00 / 15' : `${currentSlide.numberLabel} / 15`}
                </span>
                <button
                  type="button"
                  onClick={toggleTimer}
                  className="hidden items-center gap-1.5 rounded-md border border-[#0E4D36]/15 bg-[#FAF7F0] px-2.5 py-1 text-xs font-semibold text-[#0E4D36] hover:bg-[#EFECE3] sm:inline-flex"
                  title="تشغيل/إيقاف مؤقت العرض"
                >
                  {isTimerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  <span className="font-[var(--font-mono)] tabular-nums">
                    {formatClock(totalElapsedSeconds)} / 15:00
                  </span>
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={prevSlide}
                  disabled={
                    showOpening ||
                    (currentSlideIndex === 0 && (!manualStepMode || visibleStep <= 1))
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#0E4D36]/20 bg-white px-4 py-2 text-xs font-bold text-[#1A1D1B] transition-colors hover:bg-[#FAF7F0] disabled:opacity-35 sm:text-sm"
                >
                  <ChevronRight className="h-4 w-4" />
                  <span>السابق</span>
                </button>

                <button
                  type="button"
                  onClick={nextSlide}
                  disabled={
                    !showOpening &&
                    currentSlideIndex === SLIDES.length - 1 &&
                    (!manualStepMode || visibleStep >= maxStepsForSlide)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#083323] px-5 py-2 text-xs font-bold text-[#FAF7F0] transition-colors hover:bg-[#0E4D36] disabled:opacity-35 sm:text-sm"
                >
                  <span>
                    {manualStepMode && !showOpening && visibleStep < maxStepsForSlide
                      ? 'العنصر التالي'
                      : 'التالي'}
                  </span>
                  <ChevronLeft className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </footer>
      )}

      {/* Presenter Mode Overlay */}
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
    </MotionConfig>
  );
}
