import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useIsPresent, useReducedMotion } from 'motion/react';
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
import { AssetSlotKey, ProjectMetadata, SlideDefinition, StoredAsset, SyncMessage } from './types/presentation';
import { CinematicOpening } from './components/CinematicOpening';
import { SLIDE_MAX_STEPS, SlideRenderer } from './components/slides/SlideRenderer';
import { EASE_CURTAIN, EASE_IN_QUICK, EASE_OUT_LUX } from './components/slides/MotionPrimitives';
import { PresenterConsole } from './components/PresenterConsole';
import { AssetStudioModal } from './components/AssetStudioModal';
import { SlideOverviewModal } from './components/SlideOverviewModal';
import { PrintDeckView } from './components/PrintDeckView';
import { ScaledSlideStage } from './components/ScaledSlideStage';
import { IslamicGeometricLattice } from './components/visuals/IslamicMotifs';
import {
  OfflineDownloadButton,
  OfflineExportDialog,
  OfflineReadinessBadge,
  PWAInstallButton,
} from './components/OfflineControls';
import {
  useOfflineReadiness,
  useOnlineStatus,
  usePWAInstall,
} from './hooks/useOfflineStatus';
import {
  buildAndDownloadOfflineZip,
  OfflineExportProgress,
} from './services/offlineZipExport';

const SYNC_CHANNEL_NAME = 'waqf_ibb_presentation_sync_v1';

function formatClock(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

interface SlideStageItemProps {
  slide: SlideDefinition;
  direction: number;
  visibleStep: number;
  metadata: ProjectMetadata;
  assets: Partial<Record<AssetSlotKey, StoredAsset>>;
  prefersReducedMotion: boolean;
  onReplayOpening: () => void;
}

const UNIFIED_SLIDE_VARIANTS = {
  enter: (dir: number) => ({
    opacity: 0,
    y: dir > 0 ? 14 : -14,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.48, delay: 0.06, ease: EASE_OUT_LUX },
  },
  exit: (dir: number) => ({
    opacity: 0,
    y: dir > 0 ? -8 : 8,
    scale: 0.995,
    transition: { duration: 0.22, ease: EASE_IN_QUICK },
  }),
};

const REDUCED_SLIDE_VARIANTS = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const SlideStageItem: React.FC<SlideStageItemProps> = React.memo(({
  slide,
  direction,
  visibleStep,
  metadata,
  assets,
  prefersReducedMotion,
  onReplayOpening,
}) => {
  const isPresent = useIsPresent();
  const frozenStepRef = useRef<number>(visibleStep);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  if (isPresent) {
    frozenStepRef.current = visibleStep;
  }

  const effectiveStep = isPresent ? visibleStep : frozenStepRef.current;

  return (
    <motion.div
      custom={direction}
      variants={prefersReducedMotion ? REDUCED_SLIDE_VARIANTS : UNIFIED_SLIDE_VARIANTS}
      initial="enter"
      animate="center"
      exit="exit"
      onAnimationStart={() => setIsAnimating(true)}
      onAnimationComplete={() => setIsAnimating(false)}
      style={{
        transformOrigin: 'center',
        willChange: isAnimating ? 'transform, opacity' : 'auto',
        zIndex: isPresent ? 1 : 0,
        pointerEvents: isPresent ? 'auto' : 'none',
      }}
      className="absolute inset-0 h-[810px] w-[1440px]"
    >
      <SlideRenderer
        slide={slide}
        metadata={metadata}
        assets={assets}
        visibleStep={effectiveStep}
        hideStaticChrome
        onReplayOpening={onReplayOpening}
      />
    </motion.div>
  );
});
SlideStageItem.displayName = 'SlideStageItem';

interface CurtainData {
  key: number;
  sectionTitle: string;
  speakerName: string;
  phase: 'in' | 'out';
}

export default function App() {
  const isStandalonePresenter = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('mode') === 'presenter';
  }, []);

  const prefersReducedMotion = Boolean(useReducedMotion());

  const [metadata, setMetadata] = useState<ProjectMetadata>(DEFAULT_PROJECT_METADATA);
  const [assets, setAssets] = useState<Partial<Record<AssetSlotKey, StoredAsset>>>({});

  const [showOpening, setShowOpening] = useState<boolean>(!isStandalonePresenter);
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Progressive reveal bound synchronously to slideId to eliminate first-frame flicker
  const [manualStepMode, setManualStepMode] = useState<boolean>(false);
  const [reveal, setReveal] = useState<{ slideId: number; step: number }>({
    slideId: SLIDES[0].id,
    step: 1,
  });

  const [showPresenterOverlay, setShowPresenterOverlay] = useState<boolean>(false);
  const [showAssetStudio, setShowAssetStudio] = useState<boolean>(false);
  const [showOverview, setShowOverview] = useState<boolean>(false);
  const [showPrintDeck, setShowPrintDeck] = useState<boolean>(false);

  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [totalElapsedSeconds, setTotalElapsedSeconds] = useState<number>(0);
  const [speakerElapsedSeconds, setSpeakerElapsedSeconds] = useState<number>(0);

  const [curtain, setCurtain] = useState<CurtainData | null>(null);
  const [comingFromOpening, setComingFromOpening] = useState<boolean>(false);

  const isOnline = useOnlineStatus();
  const { isOfflineReady, isCaching, cachedCount, isStandaloneFile } = useOfflineReadiness();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const [allAssetsPreloaded, setAllAssetsPreloaded] = useState<boolean>(false);
  const [isExportingOffline, setIsExportingOffline] = useState<boolean>(false);
  const [exportDialogOpen, setExportDialogOpen] = useState<boolean>(false);
  const [exportProgress, setExportProgress] = useState<OfflineExportProgress | null>(null);
  const [exportResult, setExportResult] = useState<{ fileName: string; sizeBytes: number } | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const channelRef = useRef<BroadcastChannel | null>(null);
  const prevSpeakerIdRef = useRef<number>(SLIDES[0].speakerId);
  const stepTimersRef = useRef<number[]>([]);
  const curtainTimersRef = useRef<number[]>([]);
  const lastNavTimeRef = useRef<number>(0);
  const curtainCounterRef = useRef<number>(0);
  const decodedUrlsRef = useRef<Set<string>>(new Set());

  const currentSlide = SLIDES[currentSlideIndex];
  const maxStepsForSlide = SLIDE_MAX_STEPS[currentSlide.id] ?? 4;
  const visibleStep = reveal.slideId === currentSlide.id ? reveal.step : 1;

  // Keep latest state in refs for BroadcastChannel listener
  const syncStateRef = useRef({ currentSlideIndex, totalElapsedSeconds, isTimerRunning });
  syncStateRef.current = { currentSlideIndex, totalElapsedSeconds, isTimerRunning };

  const clearStepTimers = useCallback(() => {
    stepTimersRef.current.forEach((id) => window.clearTimeout(id));
    stepTimersRef.current = [];
  }, []);

  const clearCurtainTimers = useCallback(() => {
    curtainTimersRef.current.forEach((id) => window.clearTimeout(id));
    curtainTimersRef.current = [];
  }, []);

  const scheduleAutoSteps = useCallback(
    (slideId: number, fromStep: number, maxSteps: number, delayOffset = 0) => {
      clearStepTimers();
      if (manualStepMode || isStandalonePresenter || fromStep >= maxSteps) return;

      const timers: number[] = [];
      for (let s = Math.max(2, fromStep + 1); s <= maxSteps; s++) {
        const delayMs = delayOffset + 320 + (s - 2) * 140;
        timers.push(
          window.setTimeout(() => {
            setReveal((prev) => (prev.slideId === slideId ? { slideId, step: s } : prev));
          }, delayMs)
        );
      }
      stepTimersRef.current = timers;
    },
    [clearStepTimers, manualStepMode, isStandalonePresenter]
  );

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      clearStepTimers();
      clearCurtainTimers();
    };
  }, [clearStepTimers, clearCurtainTimers]);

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

  // Preload & decode ALL slide images and local fonts upfront for instant 14-slide offline playback
  useEffect(() => {
    let cancelled = false;

    const preloadAll = async () => {
      if (typeof document !== 'undefined' && 'fonts' in document) {
        try {
          await document.fonts.ready;
        } catch {
          // Ignore font readiness check failure
        }
      }

      const assetUrls = Object.values(assets)
        .map((a) => a?.dataUrl)
        .filter((url): url is string => Boolean(url));

      const decodePromises = assetUrls.map((url) => {
        if (decodedUrlsRef.current.has(url)) return Promise.resolve();
        decodedUrlsRef.current.add(url);
        const img = new Image();
        img.src = url;
        if (typeof img.decode === 'function') {
          return img.decode().catch(() => {});
        }
        return new Promise<void>((resolve) => {
          img.onload = () => resolve();
          img.onerror = () => resolve();
        });
      });

      await Promise.all(decodePromises);
      if (!cancelled) {
        setAllAssetsPreloaded(true);
      }
    };

    void preloadAll();

    return () => {
      cancelled = true;
    };
  }, [assets]);

  // BroadcastChannel synchronization between main presentation & standalone presenter tab
  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return;
    const channel = new BroadcastChannel(SYNC_CHANNEL_NAME);
    channelRef.current = channel;

    channel.onmessage = (event: MessageEvent<SyncMessage>) => {
      const msg = event.data;
      if (msg.type === 'SLIDE_CHANGE') {
        clearStepTimers();
        const target = SLIDES[msg.slideIndex] ?? SLIDES[0];
        setShowOpening(false);
        setCurrentSlideIndex(msg.slideIndex);
        setReveal({ slideId: target.id, step: SLIDE_MAX_STEPS[target.id] ?? 4 });
      } else if (msg.type === 'TIMER_STATE') {
        setTotalElapsedSeconds(msg.elapsedSeconds);
        setIsTimerRunning(msg.isRunning);
      } else if (msg.type === 'REQUEST_STATE' && !isStandalonePresenter) {
        channel.postMessage({
          type: 'FULL_STATE',
          slideIndex: syncStateRef.current.currentSlideIndex,
          elapsedSeconds: syncStateRef.current.totalElapsedSeconds,
          isRunning: syncStateRef.current.isTimerRunning,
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
  }, [isStandalonePresenter, clearStepTimers]);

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

  const dismissCurtain = useCallback(() => {
    clearCurtainTimers();
    setCurtain(null);
    // If auto mode is waiting for curtain lift, trigger steps immediately
    if (!manualStepMode && !isStandalonePresenter) {
      const activeSlide = SLIDES[syncStateRef.current.currentSlideIndex];
      const maxSteps = SLIDE_MAX_STEPS[activeSlide.id] ?? 4;
      setReveal((prev) => {
        const currentStep = prev.slideId === activeSlide.id ? prev.step : 1;
        if (currentStep < maxSteps) {
          scheduleAutoSteps(activeSlide.id, currentStep, maxSteps, 0);
        }
        return prev;
      });
    }
  }, [clearCurtainTimers, manualStepMode, isStandalonePresenter, scheduleAutoSteps]);

  const completeOpening = useCallback(() => {
    clearStepTimers();
    clearCurtainTimers();
    setCurtain(null);
    const firstSlide = SLIDES[0];
    const maxSteps = SLIDE_MAX_STEPS[firstSlide.id] ?? 4;
    prevSpeakerIdRef.current = firstSlide.speakerId;
    setComingFromOpening(true);
    setDirection(1);
    setShowOpening(false);
    setCurrentSlideIndex(0);
    setReveal({ slideId: firstSlide.id, step: 1 });
    broadcastSlide(0);
    if (!isTimerRunning) setIsTimerRunning(true);
    scheduleAutoSteps(firstSlide.id, 1, maxSteps, 180);
  }, [clearStepTimers, clearCurtainTimers, broadcastSlide, isTimerRunning, scheduleAutoSteps]);

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, nextIndex));
      const targetSlide = SLIDES[clamped];
      const targetMaxSteps = SLIDE_MAX_STEPS[targetSlide.id] ?? 4;

      const now = performance.now();
      const isRapidNav = now - lastNavTimeRef.current < 300;
      lastNavTimeRef.current = now;

      const wasOpening = showOpening;
      const isBackward = !wasOpening && clamped < currentSlideIndex;
      const speakerChanged = !wasOpening && targetSlide.speakerId !== prevSpeakerIdRef.current;

      clearStepTimers();
      clearCurtainTimers();
      setComingFromOpening(false);

      if (targetSlide.speakerId !== prevSpeakerIdRef.current) {
        prevSpeakerIdRef.current = targetSlide.speakerId;
        setSpeakerElapsedSeconds(0);
      }

      const shouldShowCurtain =
        speakerChanged && !isRapidNav && !prefersReducedMotion && !isStandalonePresenter;

      const initialStep = isRapidNav || isBackward ? targetMaxSteps : 1;

      setDirection(wasOpening || clamped >= currentSlideIndex ? 1 : -1);
      setShowOpening(false);
      setCurrentSlideIndex(clamped);
      setReveal({ slideId: targetSlide.id, step: initialStep });
      broadcastSlide(clamped);

      if (shouldShowCurtain) {
        const nextSpeaker = metadata.students.find((s) => s.id === targetSlide.speakerId);
        if (nextSpeaker) {
          const curtainId = ++curtainCounterRef.current;
          setCurtain({
            key: curtainId,
            sectionTitle: nextSpeaker.sectionTitle,
            speakerName: nextSpeaker.name,
            phase: 'in',
          });
          curtainTimersRef.current = [
            window.setTimeout(() => {
              setCurtain((prev) => (prev && prev.key === curtainId ? { ...prev, phase: 'out' } : prev));
            }, 920),
            window.setTimeout(() => {
              setCurtain((prev) => (prev && prev.key === curtainId ? null : prev));
            }, 1340),
          ];
          if (initialStep < targetMaxSteps) {
            scheduleAutoSteps(targetSlide.id, initialStep, targetMaxSteps, 920);
          }
          return;
        }
      } else {
        setCurtain(null);
      }

      if (initialStep < targetMaxSteps) {
        scheduleAutoSteps(targetSlide.id, initialStep, targetMaxSteps, 0);
      }
    },
    [
      showOpening,
      currentSlideIndex,
      clearStepTimers,
      clearCurtainTimers,
      prefersReducedMotion,
      isStandalonePresenter,
      metadata.students,
      broadcastSlide,
      scheduleAutoSteps,
    ]
  );

  const nextSlide = useCallback(() => {
    if (showOpening) {
      completeOpening();
      return;
    }

    if (manualStepMode && visibleStep < maxStepsForSlide) {
      if (curtain) {
        dismissCurtain();
      }
      lastNavTimeRef.current = performance.now();
      setReveal({ slideId: currentSlide.id, step: Math.min(maxStepsForSlide, visibleStep + 1) });
      return;
    }

    if (currentSlideIndex < SLIDES.length - 1) {
      goToSlide(currentSlideIndex + 1);
    } else if (curtain) {
      dismissCurtain();
    }
  }, [
    showOpening,
    completeOpening,
    manualStepMode,
    visibleStep,
    maxStepsForSlide,
    curtain,
    dismissCurtain,
    currentSlide.id,
    currentSlideIndex,
    goToSlide,
  ]);

  const prevSlide = useCallback(() => {
    if (showOpening) return;
    if (manualStepMode && visibleStep > 1) {
      if (curtain) dismissCurtain();
      lastNavTimeRef.current = performance.now();
      setReveal({ slideId: currentSlide.id, step: Math.max(1, visibleStep - 1) });
      return;
    }
    if (currentSlideIndex > 0) {
      goToSlide(currentSlideIndex - 1);
    } else if (curtain) {
      dismissCurtain();
    }
  }, [showOpening, manualStepMode, visibleStep, curtain, dismissCurtain, currentSlide.id, currentSlideIndex, goToSlide]);

  const toggleManualStepMode = useCallback(() => {
    setManualStepMode((prev) => {
      const next = !prev;
      clearStepTimers();
      if (!next && !showOpening && !isStandalonePresenter) {
        // Switching back to auto mode: finish remaining steps quickly
        const activeSlide = SLIDES[syncStateRef.current.currentSlideIndex];
        const maxSteps = SLIDE_MAX_STEPS[activeSlide.id] ?? 4;
        setReveal((r) => {
          const cur = r.slideId === activeSlide.id ? r.step : 1;
          if (cur < maxSteps) {
            const timers: number[] = [];
            for (let s = cur + 1; s <= maxSteps; s++) {
              timers.push(
                window.setTimeout(() => {
                  setReveal((p) => (p.slideId === activeSlide.id ? { slideId: activeSlide.id, step: s } : p));
                }, (s - cur) * 140)
              );
            }
            stepTimersRef.current = timers;
          }
          return r;
        });
      }
      return next;
    });
  }, [clearStepTimers, showOpening, isStandalonePresenter]);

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

  const handleExportOfflineZip = useCallback(async () => {
    if (isExportingOffline) return;
    setIsExportingOffline(true);
    setExportDialogOpen(true);
    setExportResult(null);
    setExportError(null);
    setExportProgress({ percent: 4, stageLabel: 'بدء تجهيز الحزمة الكاملة...' });

    try {
      const res = await buildAndDownloadOfflineZip(metadata, assets, (p) => {
        setExportProgress(p);
      });
      setExportResult(res);
    } catch (err) {
      setExportError(
        err instanceof Error
          ? err.message
          : 'حدث خطأ غير متوقع أثناء تجهيز حزمة التشغيل دون إنترنت'
      );
    } finally {
      setIsExportingOffline(false);
    }
  }, [isExportingOffline, metadata, assets]);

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
        if (curtain) dismissCurtain();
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
    curtain,
    dismissCurtain,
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
  const isDarkSlide = currentSlide.theme === 'dark';
  const stageBgColor = showOpening
    ? '#FAF7F0'
    : isDarkSlide
      ? '#0E4D36'
      : '#FAF7F0';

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
      {/* Top Floating Bar */}
      {!isFullscreen && (
        <header className="relative z-30 flex flex-wrap items-center justify-between gap-2.5 px-4 pt-3 sm:px-6 sm:pt-4">
          {/* Speaker Identity Card + Offline Readiness Status */}
          <div className="flex flex-wrap items-center gap-2">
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

            <OfflineReadinessBadge
              isOnline={isOnline}
              isOfflineReady={isOfflineReady}
              isCaching={isCaching}
              cachedCount={cachedCount}
              isStandaloneFile={isStandaloneFile}
              allAssetsPreloaded={allAssetsPreloaded}
            />
          </div>

          {/* Floating Utility Toolbar & Offline Download CTA */}
          <div className="flex flex-wrap items-center gap-2">
            <OfflineDownloadButton
              isExporting={isExportingOffline}
              onExport={handleExportOfflineZip}
            />

            <PWAInstallButton
              isInstallable={isInstallable}
              isInstalled={isInstalled}
              isIOS={isIOS}
              onInstall={install}
            />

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
              onClick={toggleManualStepMode}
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
          </div>
        </header>
      )}

      {/* Center 16:9 Scaled Presentation Stage */}
      <main className="relative flex min-h-0 flex-1 items-center justify-center">
        <ScaledSlideStage isFullscreen={isFullscreen} backgroundColor={stageBgColor}>
          <div
            className="relative h-[810px] w-[1440px] overflow-hidden"
            style={{
              backgroundColor: stageBgColor,
              transition: 'background-color 300ms ease',
            }}
          >
            <AnimatePresence initial={false}>
              {showOpening ? (
                <motion.div
                  key="cinematic-opening"
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 1 }}
                  exit={{
                    opacity: 0,
                    transition: { duration: prefersReducedMotion ? 0.2 : 0.5, ease: EASE_OUT_LUX },
                  }}
                  className="absolute inset-0 z-20 h-[810px] w-[1440px]"
                >
                  <CinematicOpening
                    metadata={metadata}
                    assets={assets}
                    onComplete={completeOpening}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="slides-stage"
                  initial={
                    comingFromOpening
                      ? prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 1.02 }
                      : false
                  }
                  animate={{
                    opacity: 1,
                    scale: 1,
                    transition: { duration: prefersReducedMotion ? 0.2 : 0.5, ease: EASE_OUT_LUX },
                  }}
                  style={{ transformOrigin: 'center' }}
                  className="relative h-[810px] w-[1440px] overflow-hidden"
                >
                  <AnimatePresence initial={false} custom={direction}>
                    <SlideStageItem
                      key={currentSlide.id}
                      slide={currentSlide}
                      direction={direction}
                      visibleStep={visibleStep}
                      metadata={metadata}
                      assets={assets}
                      prefersReducedMotion={prefersReducedMotion}
                      onReplayOpening={() => {
                        clearStepTimers();
                        clearCurtainTimers();
                        setCurtain(null);
                        setComingFromOpening(false);
                        setShowOpening(true);
                      }}
                    />
                  </AnimatePresence>

                  {/* Fixed Stage Chrome Overlay (Top Gold Line, Section/Speaker & Animated Number) */}
                  <div className="pointer-events-none absolute inset-0 z-20">
                    {/* Top Gold Hairline */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 right-0 left-0 h-[3px]"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(197,155,59,0.15), #C59B3B 50%, rgba(197,155,59,0.15))',
                      }}
                    />

                    {/* Fixed Section/Speaker label & Animated Slide Number for content slides (02..14) */}
                    {currentSlide.id >= 2 && (
                      <>
                        <div
                          className={`absolute top-10 right-14 flex items-center gap-3 text-sm font-medium transition-colors duration-300 ${
                            isDarkSlide ? 'text-[#DFC070]' : 'text-[#525B55]'
                          }`}
                        >
                          <span className={isDarkSlide ? 'text-[#DFC070]' : 'text-[#0E4D36]'}>
                            {currentSlide.sectionTitle}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{currentSpeaker.name}</span>
                        </div>

                        <div
                          className="absolute top-10 left-14 flex items-baseline gap-1.5"
                          dir="ltr"
                        >
                          <AnimatePresence mode="popLayout" initial={false}>
                            <motion.span
                              key={currentSlide.numberLabel}
                              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                              transition={{
                                duration: prefersReducedMotion ? 0.2 : 0.25,
                                ease: EASE_OUT_LUX,
                              }}
                              className={`inline-block font-[var(--font-mono)] text-[28px] leading-none font-semibold tabular-nums transition-colors duration-300 ${
                                isDarkSlide ? 'text-[#DFC070]' : 'text-[#0E4D36]'
                              }`}
                            >
                              {currentSlide.numberLabel}
                            </motion.span>
                          </AnimatePresence>
                          <span
                            className={`font-[var(--font-mono)] text-sm font-medium tabular-nums transition-colors duration-300 ${
                              isDarkSlide ? 'text-[#DFC070]/80' : 'text-[#525B55]'
                            }`}
                          >
                            / 14
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Section Transition Curtain (on Speaker Change) */}
                  <AnimatePresence>
                    {curtain && (
                      <motion.div
                        key={curtain.key}
                        onClick={dismissCurtain}
                        initial={{ clipPath: 'inset(0 0 0 100%)' }}
                        animate={{
                          clipPath:
                            curtain.phase === 'in'
                              ? 'inset(0 0 0 0)'
                              : 'inset(0 100% 0 0)',
                        }}
                        exit={{
                          clipPath: 'inset(0 100% 0 0)',
                          transition: { duration: 0.25, ease: EASE_CURTAIN },
                        }}
                        transition={{ duration: 0.42, ease: EASE_CURTAIN }}
                        className="absolute inset-0 z-30 flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#0E4D36] px-16 text-center text-[#FAF7F0]"
                      >
                        <IslamicGeometricLattice variant="dark" opacity={0.07} />
                        <div className="relative z-10 flex w-full max-w-3xl flex-col items-center">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.3, delay: 0.2, ease: EASE_OUT_LUX }}
                            style={{ transformOrigin: 'center' }}
                            className="mb-6 h-[2px] w-48 bg-[#C59B3B]"
                          />
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.32, delay: 0.24, ease: EASE_OUT_LUX }}
                            className="space-y-2.5"
                          >
                            <div className="font-[var(--font-display)] text-3xl font-bold text-[#FAF7F0]">
                              {curtain.sectionTitle}
                            </div>
                            <div className="text-xl font-semibold text-[#DFC070]">
                              {curtain.speakerName}
                            </div>
                          </motion.div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScaledSlideStage>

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
              {showOpening ? 'الافتتاحية' : `${currentSlide.numberLabel} / 14`}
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

      {/* Bottom Floating Control Dock */}
      {!isFullscreen && (
        <footer className="relative z-30 px-4 pb-3 sm:px-6 sm:pb-4">
          <div className="mx-auto flex max-w-5xl flex-col gap-3 rounded-xl border border-[#0E4D36]/12 bg-white px-4 py-3 shadow-sm">
            {/* 14 Architectural Slide Progress Squares with smooth layoutId indicator */}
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
                    className={`relative h-2.5 flex-1 max-w-6 rounded-[2px] transition-colors ${
                      isVisited ? 'bg-[#0E4D36]' : 'bg-[#D8D3C7] hover:bg-[#B8B0A0]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-slide-indicator"
                        transition={{
                          duration: prefersReducedMotion ? 0.2 : 0.4,
                          ease: EASE_OUT_LUX,
                        }}
                        className="absolute inset-0 scale-110 rounded-[2px] bg-[#C59B3B]"
                      />
                    )}
                  </button>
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
                  {showOpening ? '00 / 14' : `${currentSlide.numberLabel} / 14`}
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

      {/* Offline ZIP Export Progress & Instructions Modal */}
      <OfflineExportDialog
        isOpen={exportDialogOpen}
        isExporting={isExportingOffline}
        progress={exportProgress}
        result={exportResult}
        error={exportError}
        onClose={() => setExportDialogOpen(false)}
      />
    </div>
    </MotionConfig>
  );
}
