import React from 'react';
import { Printer, X } from 'lucide-react';
import { AssetSlotKey, ProjectMetadata, SlideDefinition, StoredAsset } from '../types/presentation';
import { SlideRenderer } from './slides/SlideRenderer';
import { ScaledSlideStage } from './ScaledSlideStage';

interface PrintDeckViewProps {
  slides: SlideDefinition[];
  metadata: ProjectMetadata;
  assets: Partial<Record<AssetSlotKey, StoredAsset>>;
  onClose: () => void;
}

export const PrintDeckView: React.FC<PrintDeckViewProps> = ({
  slides,
  metadata,
  assets,
  onClose,
}) => {
  return (
    <div className="min-h-screen bg-[#EDE9DF]" dir="rtl">
      {/* Screen-only toolbar */}
      <div className="no-print sticky top-0 z-40 flex flex-wrap items-center justify-between gap-4 border-b border-[#0E4D36]/15 bg-[#0E4D36] px-6 py-3.5 text-[#FAF7F0] shadow-lg">
        <div>
          <h2 className="font-[var(--font-display)] text-base font-bold">
            تصدير نسخة PDF احتياطية للعرض (15 شريحة)
          </h2>
          <p className="text-xs text-[#DFC070]">
            اختر «حفظ بتنسيق PDF» من نافذة الطباعة، وتأكد من تفعيل «رسومات الخلفية / Background
            graphics» واتجاه «أفقي / Landscape».
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#DFC070] px-5 py-2 text-xs font-bold text-[#083323] hover:bg-[#ead08c]"
          >
            <Printer className="h-4 w-4" />
            <span>طباعة / حفظ كـ PDF</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/25"
          >
            <X className="h-4 w-4" />
            <span>العودة للعرض التفاعلي</span>
          </button>
        </div>
      </div>

      {/* Screen preview (scaled neatly to any viewport) & print-exact 1440x810 pages */}
      <div className="mx-auto flex max-w-6xl flex-col gap-6 p-6 print:max-w-none print:gap-0 print:p-0">
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="print-slide-page aspect-video w-full overflow-hidden rounded-xl shadow-lg print:h-[810px] print:w-[1440px] print:rounded-none print:shadow-none"
          >
            {/* On screen we scale proportionally; on print CSS renders native 1440x810 */}
            <div className="h-full w-full print:hidden">
              <ScaledSlideStage isFullscreen>
                <SlideRenderer
                  slide={slide}
                  metadata={metadata}
                  assets={assets}
                  isPrintMode
                />
              </ScaledSlideStage>
            </div>
            <div className="hidden h-[810px] w-[1440px] print:block">
              <SlideRenderer
                slide={slide}
                metadata={metadata}
                assets={assets}
                isPrintMode
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
