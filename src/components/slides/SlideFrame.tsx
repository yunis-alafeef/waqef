import React from 'react';
import { SlideDefinition } from '../../types/presentation';
import { IslamicGeometricLattice } from '../visuals/IslamicMotifs';

interface SlideFrameProps {
  slide: SlideDefinition;
  speakerName: string;
  hideStaticChrome?: boolean;
  children: React.ReactNode;
}

export const SlideFrame: React.FC<SlideFrameProps> = React.memo(({
  slide,
  speakerName,
  hideStaticChrome = false,
  children,
}) => {
  const isDark = slide.theme === 'dark';
  const bgClass =
    slide.theme === 'dark'
      ? 'bg-[#0E4D36] text-[#FAF7F0]'
      : slide.theme === 'ivory'
        ? 'bg-[#FAF7F0] text-[#1A1D1B]'
        : 'bg-[#FFFFFF] text-[#1A1D1B]';

  const dividerColor = isDark ? 'border-[#DFC070]/25' : 'border-[#0E4D36]/12';
  const mutedText = isDark ? 'text-[#DFC070]' : 'text-[#525B55]';
  const accentText = isDark ? 'text-[#DFC070]' : 'text-[#0E4D36]';

  return (
    <div
      className={`relative flex h-[810px] w-[1440px] flex-col overflow-hidden px-14 py-10 ${bgClass}`}
    >
      <IslamicGeometricLattice
        variant={isDark ? 'dark' : 'light'}
        opacity={isDark ? 0.065 : 0.035}
      />

      {/* Subtle gold top hairline (rendered by fixed stage overlay in interactive mode) */}
      {!hideStaticChrome && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 left-0 h-[3px]"
          style={{
            background:
              'linear-gradient(90deg, rgba(197,155,59,0.15), #C59B3B 50%, rgba(197,155,59,0.15))',
          }}
        />
      )}

      {/* Slide Header */}
      <header
        className={`relative z-10 flex items-end justify-between gap-8 border-b pb-4 ${dividerColor}`}
      >
        <div className="min-w-0 flex-1">
          {hideStaticChrome ? (
            <div className="mb-1.5 h-5" aria-hidden="true" />
          ) : (
            <div className={`mb-1.5 flex items-center gap-3 text-sm font-medium ${mutedText}`}>
              <span className={accentText}>{slide.sectionTitle}</span>
              <span aria-hidden="true">·</span>
              <span>{speakerName}</span>
            </div>
          )}
          <h2 className="font-[var(--font-display)] text-[34px] leading-snug font-bold">
            {slide.title}
          </h2>
          <p className={`mt-1 text-base ${isDark ? 'text-[#FAF7F0]/80' : 'text-[#525B55]'}`}>
            {slide.subtitle}
          </p>
        </div>

        {hideStaticChrome ? (
          <div className="w-28 shrink-0" aria-hidden="true" />
        ) : (
          <div className="flex shrink-0 flex-col items-end">
            <span
              className={`font-[var(--font-mono)] text-[30px] leading-none font-semibold tabular-nums ${accentText}`}
            >
              {slide.numberLabel}
            </span>
            <span className={`mt-1 text-xs tabular-nums ${mutedText}`}>من 15</span>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 overflow-hidden pt-6">{children}</main>

      {/* Handoff Cue if last slide of speaker */}
      {slide.handoffCue && (
        <footer
          className={`relative z-10 mt-3 flex items-center justify-between border-t pt-2.5 text-sm ${dividerColor} ${mutedText}`}
        >
          <span>المحطة التالية في العرض</span>
          <span className={`font-semibold ${accentText}`}>{slide.handoffCue}</span>
        </footer>
      )}
    </div>
  );
});
SlideFrame.displayName = 'SlideFrame';
