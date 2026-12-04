import React from 'react';
import { X } from 'lucide-react';
import { ProjectMetadata, SlideDefinition } from '../types/presentation';

interface SlideOverviewModalProps {
  slides: SlideDefinition[];
  metadata: ProjectMetadata;
  currentSlideIndex: number;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export const SlideOverviewModal: React.FC<SlideOverviewModalProps> = ({
  slides,
  metadata,
  currentSlideIndex,
  onSelectSlide,
  onClose,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm"
      dir="rtl"
    >
      <div className="flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#C59B3B]/40 bg-[#FAF7F0] text-[#1A1D1B] shadow-2xl">
        <header className="flex items-center justify-between border-b border-[#0E4D36]/15 bg-[#0E4D36] px-6 py-4 text-[#FAF7F0]">
          <div>
            <h2 className="font-[var(--font-display)] text-lg font-bold">
              فهرس الشرائح وتوزيع المتحدثين (15 شريحة)
            </h2>
            <p className="text-xs text-[#DFC070]">اختر أي شريحة للانتقال المباشر</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/25"
          >
            <X className="h-4 w-4" />
            <span>إغلاق</span>
          </button>
        </header>

        <div className="flex-1 space-y-5 overflow-y-auto p-6 waqf-scroll">
          {metadata.students.map((student) => {
            const studentSlides = slides.filter((s) => s.speakerId === student.id);
            return (
              <section key={student.id} className="space-y-2.5">
                <div className="flex items-center justify-between border-b border-[#0E4D36]/12 pb-1.5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0E4D36]">
                    <span>{student.name}</span>
                    <span className="text-[#C59B3B]">·</span>
                    <span className="font-medium text-[#525B55]">{student.sectionTitle}</span>
                  </div>
                  <span className="font-[var(--font-mono)] text-xs text-[#C59B3B] tabular-nums">
                    3:00 د
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  {studentSlides.map((slide) => {
                    const idx = slides.findIndex((s) => s.id === slide.id);
                    const isCurrent = idx === currentSlideIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => {
                          onSelectSlide(idx);
                          onClose();
                        }}
                        className={`flex flex-col justify-between rounded-xl border p-4 text-right transition-all ${
                          isCurrent
                            ? 'border-[#0E4D36] bg-[#0E4D36] text-[#FAF7F0] shadow-md'
                            : 'border-[#0E4D36]/15 bg-white text-[#1A1D1B] hover:border-[#C59B3B]'
                        }`}
                      >
                        <div className="mb-2 flex items-center justify-between">
                          <span
                            className={`font-[var(--font-mono)] text-sm font-bold tabular-nums ${
                              isCurrent ? 'text-[#DFC070]' : 'text-[#0E4D36]'
                            }`}
                          >
                            {slide.numberLabel}
                          </span>
                          <span
                            className={`text-[11px] tabular-nums ${
                              isCurrent ? 'text-[#FAF7F0]/75' : 'text-[#525B55]'
                            }`}
                          >
                            {slide.recommendedSeconds} ث
                          </span>
                        </div>
                        <div className="font-[var(--font-display)] text-sm font-bold">
                          {slide.title}
                        </div>
                        <div
                          className={`mt-1 line-clamp-2 text-xs ${
                            isCurrent ? 'text-[#FAF7F0]/80' : 'text-[#525B55]'
                          }`}
                        >
                          {slide.subtitle}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};
