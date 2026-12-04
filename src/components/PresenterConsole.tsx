import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Clock,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
  UserCheck,
  X,
} from 'lucide-react';
import { AssetSlotKey, ProjectMetadata, SlideDefinition, StoredAsset } from '../types/presentation';
import { SlideRenderer } from './slides/SlideRenderer';

interface PresenterConsoleProps {
  slides: SlideDefinition[];
  currentSlideIndex: number;
  metadata: ProjectMetadata;
  assets: Partial<Record<AssetSlotKey, StoredAsset>>;
  speakerElapsedSeconds: number;
  totalElapsedSeconds: number;
  isTimerRunning: boolean;
  isStandaloneWindow?: boolean;
  onToggleTimer: () => void;
  onResetSpeakerTimer: () => void;
  onResetAllTimers: () => void;
  onNextSlide: () => void;
  onPrevSlide: () => void;
  onGoToSlide: (index: number) => void;
  onClose?: () => void;
}

function formatTime(seconds: number): string {
  const abs = Math.abs(Math.floor(seconds));
  const mins = Math.floor(abs / 60);
  const secs = abs % 60;
  const sign = seconds < 0 ? '-' : '';
  return `${sign}${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const PresenterConsole: React.FC<PresenterConsoleProps> = ({
  slides,
  currentSlideIndex,
  metadata,
  assets,
  speakerElapsedSeconds,
  totalElapsedSeconds,
  isTimerRunning,
  isStandaloneWindow = false,
  onToggleTimer,
  onResetSpeakerTimer,
  onResetAllTimers,
  onNextSlide,
  onPrevSlide,
  onGoToSlide,
  onClose,
}) => {
  const currentSlide = slides[currentSlideIndex];
  const nextSlide = slides[currentSlideIndex + 1] ?? null;
  const currentSpeaker =
    metadata.students.find((s) => s.id === currentSlide.speakerId) ?? metadata.students[0];

  const speakerRemaining = currentSpeaker.durationSeconds - speakerElapsedSeconds;
  const isOvertime = speakerRemaining < 0;
  const isNearEnd = speakerRemaining >= 0 && speakerRemaining <= 20;

  const presenterUrl = `${window.location.origin}${window.location.pathname}?mode=presenter`;

  return (
    <div
      className="flex h-full w-full flex-col overflow-hidden bg-[#121614] text-[#FAF7F0]"
      dir="rtl"
    >
      {/* Top Presenter Bar */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#0B291E] px-6 py-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <UserCheck className="h-4.5 w-4.5 text-[#DFC070]" />
            <span className="font-[var(--font-display)] text-sm font-bold text-[#FAF7F0]">
              شاشة المتحدث (Presenter Mode)
            </span>
          </div>
          <span aria-hidden="true" className="text-white/25">
            |
          </span>
          <div className="text-xs text-[#DFC070]">
            <span>{currentSpeaker.name}</span>
            <span className="mx-1.5 text-white/40">·</span>
            <span className="text-white/80">
              الشرائح {currentSpeaker.slideStart}–{currentSpeaker.slideEnd}
            </span>
          </div>
        </div>

        {/* Timers & Controls */}
        <div className="flex flex-wrap items-center gap-4">
          {/* Speaker 3:00 Countdown */}
          <div
            className={`flex items-center gap-2.5 rounded-lg border px-3 py-1.5 ${
              isOvertime
                ? 'border-red-400/60 bg-red-950/60 text-red-200'
                : isNearEnd
                  ? 'border-amber-400/60 bg-amber-950/50 text-amber-200'
                  : 'border-[#DFC070]/30 bg-black/30 text-[#FAF7F0]'
            }`}
          >
            <Clock className="h-4 w-4 text-[#DFC070]" />
            <div className="text-[11px] opacity-80">المتبقي للمتحدث:</div>
            <span className="font-[var(--font-mono)] text-base font-bold tabular-nums">
              {formatTime(speakerRemaining)}
            </span>
            {isOvertime && (
              <span className="flex items-center gap-1 text-[11px] font-semibold text-red-300">
                <AlertTriangle className="h-3.5 w-3.5" />
                تجاوز الوقت
              </span>
            )}
          </div>

          {/* Total 15:00 Presentation Clock */}
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/25 px-3 py-1.5 text-xs">
            <span className="text-white/65">الوقت الكلي:</span>
            <span className="font-[var(--font-mono)] text-sm font-semibold text-[#DFC070] tabular-nums">
              {formatTime(totalElapsedSeconds)} / 15:00
            </span>
          </div>

          {/* Timer Buttons */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleTimer}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#1A7553] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#238E66]"
            >
              {isTimerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isTimerRunning ? 'إيقاف' : 'بدء المؤقت'}</span>
            </button>
            <button
              type="button"
              onClick={onResetSpeakerTimer}
              title="تصفير مؤقت المتحدث (3:00)"
              className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs text-white/85 transition-colors hover:bg-white/15"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>تصفير المتحدث</span>
            </button>
            <button
              type="button"
              onClick={onResetAllTimers}
              title="تصفير كامل المؤقتات"
              className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs text-white/70 transition-colors hover:bg-white/15"
            >
              تصفير الكل
            </button>
          </div>

          {!isStandaloneWindow && (
            <div className="flex items-center gap-2">
              <a
                href={presenterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#DFC070]/40 px-3 py-1.5 text-xs font-medium text-[#DFC070] transition-colors hover:bg-[#DFC070] hover:text-[#0B291E]"
                title="فتح في نافذة مستقلة للشاشة الثانية مع مزامنة فورية"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>نافذة مستقلة للشاشة الثانية</span>
              </a>
              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>إغلاق</span>
                </button>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="grid flex-1 grid-cols-12 gap-5 overflow-hidden p-5">
        {/* Right Side: Script & Speaker Notes */}
        <div className="col-span-12 flex flex-col gap-4 overflow-y-auto pr-1 waqf-scroll lg:col-span-7">
          {/* Overtime Alert Banner */}
          {isOvertime && (
            <div className="flex items-center justify-between rounded-xl border border-red-400/50 bg-red-950/70 px-4 py-3 text-sm text-red-100">
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="h-5 w-5 shrink-0 text-red-300" />
                <span>
                  تنبيه: تجاوز {currentSpeaker.name} الحصة الزمنية المخصصة (3 دقائق) بمقدار{' '}
                  <strong className="font-[var(--font-mono)] tabular-nums">
                    {formatTime(Math.abs(speakerRemaining))}
                  </strong>
                  . يُنصح بالانتقال السريع إلى النقطة الختامية.
                </span>
              </div>
            </div>
          )}

          {/* Suggested Script */}
          <section className="rounded-xl border border-[#DFC070]/25 bg-[#19221E] p-5">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#DFC070]">
                النص المقترح للإلقاء — الشريحة {currentSlide.numberLabel}
              </span>
              <span className="text-xs text-white/55 tabular-nums">
                المدة المقترحة: {currentSlide.recommendedSeconds} ثانية
              </span>
            </div>
            <p className="text-lg leading-[1.9] text-[#FAF7F0]">{currentSlide.suggestedScript}</p>
          </section>

          {/* Speaker Notes */}
          <section className="rounded-xl border border-white/10 bg-[#171D1A] p-5">
            <div className="mb-3 text-xs font-semibold text-[#DFC070]">ملاحظات المتحدث المركزة</div>
            <ul className="space-y-2.5 text-sm leading-relaxed text-white/85">
              {currentSlide.speakerNotes.map((note, idx) => (
                <li key={note} className="flex items-start gap-2.5">
                  <span className="font-[var(--font-mono)] text-xs font-bold text-[#DFC070] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>

            {currentSlide.handoffCue && (
              <div className="mt-4 rounded-lg border border-[#DFC070]/35 bg-[#0E4D36]/45 px-4 py-2.5 text-xs font-semibold text-[#DFC070]">
                إشارة التسليم: {currentSlide.handoffCue}
              </div>
            )}
          </section>

          {/* Slide Navigation Strip */}
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#171D1A] px-4 py-3">
            <button
              type="button"
              onClick={onPrevSlide}
              disabled={currentSlideIndex === 0}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15 disabled:opacity-35"
            >
              <ArrowRight className="h-4 w-4" />
              <span>الشريحة السابقة</span>
            </button>

            <div className="flex items-center gap-1.5 overflow-x-auto px-2">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onGoToSlide(idx)}
                  className={`h-7 min-w-7 rounded px-2 font-[var(--font-mono)] text-xs font-semibold tabular-nums transition-colors ${
                    idx === currentSlideIndex
                      ? 'bg-[#DFC070] text-[#083323]'
                      : 'bg-white/8 text-white/75 hover:bg-white/20'
                  }`}
                >
                  {s.numberLabel}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onNextSlide}
              disabled={currentSlideIndex === slides.length - 1}
              className="inline-flex items-center gap-2 rounded-lg bg-[#DFC070] px-4 py-2 text-xs font-bold text-[#083323] transition-colors hover:bg-[#e8ce89] disabled:opacity-35"
            >
              <span>الشريحة التالية</span>
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Left Side: Current Slide Thumbnail + Next Slide Preview */}
        <div className="col-span-12 flex flex-col gap-4 overflow-y-auto waqf-scroll lg:col-span-5">
          {/* Current Slide Live Preview */}
          <div className="rounded-xl border border-white/15 bg-[#171D1A] p-3">
            <div className="mb-2 flex items-center justify-between text-xs text-white/70">
              <span>الشريحة المعروضة للجنة الآن</span>
              <span className="font-[var(--font-mono)] text-[#DFC070] tabular-nums">
                {currentSlide.numberLabel} / 15
              </span>
            </div>
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-white">
              <div className="pointer-events-none h-[810px] w-[1440px] origin-top-right scale-[0.34] xl:scale-[0.39]">
                <SlideRenderer
                  slide={currentSlide}
                  metadata={metadata}
                  assets={assets}
                  isPrintMode
                />
              </div>
            </div>
          </div>

          {/* Next Slide Preview */}
          <div className="flex-1 rounded-xl border border-[#DFC070]/25 bg-[#171D1A] p-3">
            <div className="mb-2 flex items-center justify-between text-xs text-[#DFC070]">
              <span>معاينة الشريحة التالية</span>
              {nextSlide ? (
                <span className="font-[var(--font-mono)] tabular-nums">
                  {nextSlide.numberLabel} — {nextSlide.title}
                </span>
              ) : (
                <span>نهاية العرض</span>
              )}
            </div>
            {nextSlide ? (
              <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-white">
                <div className="pointer-events-none h-[810px] w-[1440px] origin-top-right scale-[0.34] xl:scale-[0.39]">
                  <SlideRenderer
                    slide={nextSlide}
                    metadata={metadata}
                    assets={assets}
                    isPrintMode
                  />
                </div>
              </div>
            ) : (
              <div className="flex aspect-video items-center justify-center rounded-lg border border-dashed border-white/15 text-xs text-white/50">
                هذه هي الشريحة الختامية من العرض.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
