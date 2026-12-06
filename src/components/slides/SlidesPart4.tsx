import React from 'react';
import {
  CheckCircle2,
  Database,
  FileSearch,
  Layers,
  ScanText,
  UserCheck,
} from 'lucide-react';
import { SlideComponentProps } from './SlidesPart1';
import { SlideFrame } from './SlideFrame';
import {
  HistoricalWaqfDocumentSVG,
  SlideAssetImage,
} from '../visuals/IslamicMotifs';
import { KeynoteArrowRTL, KeynoteReveal } from './MotionPrimitives';
import { ContextDiagramVisual, DfdLevel0Visual } from './DfdDiagrams';

/* SLIDE 10 — المخطط البيئي للنظام (Context Diagram — 4 كيانات رئيسية دون مدير النظام) */
export const Slide10ContextDiagram: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[3]?.name || 'علي الدلالي';
  const step = isPrintMode ? 99 : visibleStep;

  return (
    <SlideFrame slide={slide} speakerName={speaker} hideStaticChrome={hideStaticChrome}>
      <ContextDiagramVisual visibleStep={step} isPrintMode={isPrintMode} />
    </SlideFrame>
  );
});
Slide10ContextDiagram.displayName = 'Slide10ContextDiagram';

/* SLIDE 11 — المخطط الصفري لتدفق البيانات (DFD Level 0 — 4 كيانات + 7 عمليات + 8 مخازن) */
export const Slide11DfdLevel0: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[3]?.name || 'علي الدلالي';
  const step = isPrintMode ? 99 : visibleStep;

  return (
    <SlideFrame slide={slide} speakerName={speaker} hideStaticChrome={hideStaticChrome}>
      <DfdLevel0Visual visibleStep={step} isPrintMode={isPrintMode} />
    </SlideFrame>
  );
});
Slide11DfdLevel0.displayName = 'Slide11DfdLevel0';

/* SLIDE 12 — إدارة الوثائق والأرشفة الذكية (تفصيل العملية 3.0 / DFD 3.2–3.3) */
export const Slide12OCR: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  assets,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[3]?.name || 'علي الدلالي';
  const step = isPrintMode ? 99 : visibleStep;

  const pipeline = [
    { label: 'وثيقة ورقية / ممسوحة ضوئياً', desc: 'تصوير البصيرة مع حفظ النسخة الأصلية', icon: FileSearch },
    { label: 'الأرشفة الرقمية (D3)', desc: 'حفظ منظم مع بصمة التحقق SHA-256', icon: Database },
    { label: 'تقنية OCR', desc: 'التعرف الضوئي على الحروف للنص المصور', icon: ScanText },
    { label: 'استخراج النصوص', desc: 'تحويل المحتوى إلى نص قابل للبحث', icon: Layers },
    { label: 'المراجعة البشرية', desc: 'تدقيق موظف الأوقاف وتصحيح النص', icon: UserCheck },
    { label: 'الربط بسجل الوقف', desc: 'اعتماد الوثيقة وربطها بالأصل الوقفي', icon: CheckCircle2 },
  ];

  return (
    <SlideFrame slide={slide} speakerName={speaker} hideStaticChrome={hideStaticChrome}>
      <div className="flex h-full flex-col justify-between gap-6">
        <KeynoteReveal
          show={step >= 1}
          isPrintMode={isPrintMode}
          direction="up"
          className="grid grid-cols-12 items-center gap-7"
        >
          <div className="col-span-5 h-56 overflow-hidden rounded-xl border border-[#C59B3B]/45 bg-white p-2 shadow-sm">
            <SlideAssetImage
              asset={assets.waqfDocument}
              alt="الوثيقة الوقفية محور الأرشفة"
              fallback={<HistoricalWaqfDocumentSVG />}
              className="h-full w-full rounded-lg"
            />
          </div>

          <div className="col-span-7 space-y-4">
            <div className="rounded-xl border border-[#0E4D36]/15 bg-white p-5">
              <div className="text-xs font-semibold text-[#C59B3B]">
                تفصيل العملية (3.0 / DFD 3.2–3.3): المعالجة الضوئية والتوثيق
              </div>
              <p className="mt-1.5 text-base leading-relaxed text-[#1A1D1B]">
                تحول تقنية <strong className="text-[#0E4D36]">Tesseract OCR</strong> صور البصائر
                إلى نصوص قابلة للفهرسة (GIN)، مع توليد بصمة رقمية{' '}
                <strong className="text-[#0E4D36]">SHA-256 (64 خانة)</strong> لمنع التكرار والتلاعب
                وحفظ النسخة الأصلية في أرشيف الوثائق (D3).
              </p>
            </div>

            <div className="rounded-xl border border-[#C59B3B]/45 bg-[#0E4D36] p-5 text-[#FAF7F0]">
              <div className="text-xs font-semibold text-[#DFC070]">ضابط الدقة والمراجعة البشرية</div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#FAF7F0]/90">
                نظراً لتنوع الخطوط اليدوية وحالة الوثائق التاريخية، لا تُعتمد مخرجات OCR تلقائياً،
                بل تُعد أداة مساعدة تتبعها مرحلة{' '}
                <strong className="text-[#DFC070]">مراجعة بشرية إلزامية</strong> من موظف إدارة
                الأوقاف قبل ربط النص بسجل الوقف.
              </p>
            </div>
          </div>
        </KeynoteReveal>

        {/* 6-Stage Document Journey Pipeline with Silky Arrows */}
        <div className="rounded-xl border border-[#0E4D36]/15 bg-white p-5">
          <div className="mb-3.5 flex items-center justify-between text-xs text-[#525B55]">
            <span className="font-semibold text-[#0E4D36]">رحلة الوثيقة الوقفية داخل المنصة</span>
            <span>6 مراحل متسلسلة</span>
          </div>
          <div className="flex items-stretch gap-1">
            {pipeline.map((item, idx) => {
              const Icon = item.icon;
              const isCardVisible = step >= idx + 1;
              const isArrowVisible = step >= idx + 2;
              return (
                <React.Fragment key={item.label}>
                  <KeynoteReveal
                    show={isCardVisible}
                    isPrintMode={isPrintMode}
                    delay={indexDelay(idx)}
                    className="flex flex-1"
                  >
                    <div
                      className={`flex w-full flex-col justify-between rounded-xl border p-3.5 text-right ${
                        idx === 4
                          ? 'border-[#0E4D36] bg-[#0E4D36] text-[#FAF7F0]'
                          : 'border-[#0E4D36]/15 bg-[#FAF7F0] text-[#1A1D1B]'
                      }`}
                    >
                      <div className="mb-2.5 flex items-center justify-between">
                        <Icon
                          className={`h-5 w-5 ${
                            idx === 4 ? 'text-[#DFC070]' : 'text-[#0E4D36]'
                          }`}
                        />
                        <span
                          className={`font-[var(--font-mono)] text-xs tabular-nums ${
                            idx === 4 ? 'text-[#DFC070]' : 'text-[#C59B3B]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                      <div>
                        <div className="font-[var(--font-display)] text-sm font-bold">
                          {item.label}
                        </div>
                        <p
                          className={`mt-1 text-xs leading-snug ${
                            idx === 4 ? 'text-[#FAF7F0]/85' : 'text-[#525B55]'
                          }`}
                        >
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </KeynoteReveal>

                  {idx < pipeline.length - 1 && (
                    <KeynoteArrowRTL
                      show={isArrowVisible}
                      isPrintMode={isPrintMode}
                      size="sm"
                      delay={0.04}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
});
Slide12OCR.displayName = 'Slide12OCR';

function indexDelay(idx: number): number {
  return idx === 0 ? 0.04 : 0.06;
}
