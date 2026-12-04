import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  CircleDashed,
  FlaskConical,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { SlideComponentProps } from './SlidesPart1';
import { SlideFrame } from './SlideFrame';
import { IslamicGeometricLattice } from '../visuals/IslamicMotifs';

/* SLIDE 13 — إدارة العمليات والتقنيات */
export const Slide13OperationsTech: React.FC<SlideComponentProps> = ({
  slide,
  metadata,
  isPrintMode,
}) => {
  const speaker = metadata.students[4]?.name || 'الطالب الخامس';

  const processChain = [
    'الأصل الوقفي',
    'الوثائق والموقع',
    'العقود والإيجارات',
    'الإيرادات والتحصيل',
    'شروط الواقفين والمستفيدون',
  ];

  return (
    <SlideFrame slide={slide} speakerName={speaker}>
      <div className="flex h-full flex-col justify-between gap-4">
        {/* Operational Flow Strip */}
        <div className="rounded-xl border border-[#0E4D36]/15 bg-white p-4">
          <div className="mb-2.5 text-xs font-semibold text-[#C59B3B]">
            سلسلة ترابط العمليات الأساسية في المنصة
          </div>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-5">
            {processChain.map((step, idx) => (
              <div
                key={step}
                className="relative flex items-center justify-between rounded-lg border border-[#0E4D36]/15 bg-[#FAF7F0] px-3.5 py-2.5"
              >
                <div className="flex items-center gap-2">
                  <span className="font-[var(--font-mono)] text-xs font-bold text-[#0E4D36] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="font-[var(--font-display)] text-xs font-bold text-[#1A1D1B]">
                    {step}
                  </span>
                </div>
                {idx < processChain.length - 1 && (
                  <ArrowLeft className="hidden h-3.5 w-3.5 text-[#C59B3B] md:block" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Clean Architecture & Approved Tech Layers */}
        <div className="grid flex-1 grid-cols-1 gap-3 md:grid-cols-3">
          {metadata.techLayers.map((layer, idx) => (
            <motion.div
              key={layer.id}
              initial={isPrintMode ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: isPrintMode ? 0 : idx * 0.08 }}
              className="flex flex-col justify-between rounded-xl border border-[#0E4D36]/15 bg-white p-4"
            >
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#C59B3B]">{layer.layerName}</span>
                  <Layers className="h-4 w-4 text-[#0E4D36]" />
                </div>
                <div className="font-[var(--font-display)] text-sm font-bold text-[#0E4D36]">
                  {layer.technology}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#525B55]">{layer.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Clean Architecture Summary Note */}
        <div className="flex items-center justify-between rounded-xl border border-[#C59B3B]/40 bg-[#0E4D36] px-5 py-3 text-xs text-[#FAF7F0]">
          <div className="flex items-center gap-2 font-semibold text-[#DFC070]">
            <ShieldCheck className="h-4 w-4" />
            <span>المعمارية المعتمدة: Clean Architecture</span>
          </div>
          <span className="text-[#FAF7F0]/85">
            فصل واضح للمسؤوليات يسهل الاختبار، الصيانة، وتكامل طبقات OCR وPostGIS بأمان.
          </span>
        </div>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 14 — ما الذي أنجزناه وما الذي تبقى؟ + الاختبار المقترح */
export const Slide14ProgressTesting: React.FC<SlideComponentProps> = ({
  slide,
  metadata,
  isPrintMode,
}) => {
  const speaker = metadata.students[4]?.name || 'الطالب الخامس';

  const completedItems = [
    'إعداد الفصول الثلاثة الأولى من وثيقة المشروع.',
    'دراسة الخلفية النظرية والدراسات السابقة ذات الصلة.',
    'دراسة واقع إدارة الممتلكات الوقفية في نموذج إب.',
    'تحديد المشكلة والأهداف والنطاق الجغرافي والوظيفي.',
    'إجراء دراسة الجدوى للمنصة المقترحة.',
    'جمع وتحليل المعلومات بالمقابلات والاستبيانات والمعاينة.',
    'تحديد المتطلبات الوظيفية وغير الوظيفية للنظام.',
    'تحليل العمليات وإعداد التصورات التصميمية الأولية.',
  ];

  const remainingItems = [
    'استكمال التصميم التفصيلي للنظام وقاعدة البيانات.',
    'تطوير وبرمجة مكونات المنصة وطبقاتها.',
    'تكامل الوحدات وقاعدة البيانات المكانية (PostGIS) وOCR.',
    'اختبار الوظائف والتحقق من النتائج الفعلية.',
    'معالجة الملاحظات وتحسين الأداء والأمان.',
    'تجهيز النسخة النهائية واستكمال التوثيق.',
  ];

  const plannedTests = [
    'اختبار الوظائف',
    'اختبار التكامل',
    'اختبار الصلاحيات والأمان',
    'اختبار صحة البيانات',
    'اختبار الأداء وسهولة الاستخدام',
  ];

  return (
    <SlideFrame slide={slide} speakerName={speaker}>
      <div className="flex h-full flex-col justify-between gap-4">
        {/* Two-column Actual Progress Split */}
        <div className="grid flex-1 grid-cols-1 gap-5 md:grid-cols-2">
          {/* Completed */}
          <motion.div
            initial={isPrintMode ? false : { opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col rounded-xl border border-[#0E4D36]/25 bg-[#FAF7F0] p-5"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#0E4D36]/12 pb-2.5">
              <div>
                <div className="text-xs font-semibold text-[#1A7553]">الموقف الفعلي الراهن</div>
                <h3 className="font-[var(--font-display)] text-base font-bold text-[#0E4D36]">
                  ما تم إنجازه فعلياً
                </h3>
              </div>
              <CheckCircle2 className="h-5 w-5 text-[#1A7553]" />
            </div>

            <ul className="grid flex-1 grid-cols-1 gap-2 text-xs text-[#1A1D1B]">
              {completedItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1A7553]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Remaining */}
          <motion.div
            initial={isPrintMode ? false : { opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: isPrintMode ? 0 : 0.1 }}
            className="flex flex-col rounded-xl border border-[#C59B3B]/45 bg-white p-5"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#0E4D36]/10 pb-2.5">
              <div>
                <div className="text-xs font-semibold text-[#C59B3B]">نطاق التنفيذ القادم</div>
                <h3 className="font-[var(--font-display)] text-base font-bold text-[#1A1D1B]">
                  ما تبقى من العمل
                </h3>
              </div>
              <CircleDashed className="h-5 w-5 text-[#C59B3B]" />
            </div>

            <ul className="grid flex-1 grid-cols-1 gap-2.5 text-xs text-[#1A1D1B]">
              {remainingItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CircleDashed className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C59B3B]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Planned Testing Strip */}
        <div className="rounded-xl border border-[#0E4D36]/20 bg-[#0E4D36] p-4 text-[#FAF7F0]">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#DFC070]">
              <FlaskConical className="h-4 w-4" />
              <span>خطة الاختبار المقترحة (تُنفذ بعد إتمام مرحلة التطوير)</span>
            </div>
            <span className="text-[11px] text-[#FAF7F0]/75">
              خطة مقترحة — لا توجد نتائج اختبار منفذة في هذه المرحلة
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {plannedTests.map((t, idx) => (
              <div
                key={t}
                className="flex items-center gap-2 rounded-lg border border-[#DFC070]/25 bg-[#083323]/65 px-3 py-2 text-xs font-medium"
              >
                <span className="font-[var(--font-mono)] text-[11px] text-[#DFC070] tabular-nums">
                  0{idx + 1}
                </span>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 15 — الخطة الزمنية والخاتمة */
export const Slide15TimelineClosing: React.FC<SlideComponentProps> = ({
  metadata,
  assets,
  isPrintMode,
}) => {
  const speaker = metadata.students[4]?.name || 'الطالب الخامس';
  const logos = [
    { asset: assets.universityLogo, label: 'شعار الجامعة' },
    { asset: assets.projectLogo, label: 'شعار المشروع' },
    { asset: assets.awqafLogo, label: 'شعار الهيئة العامة للأوقاف' },
  ].filter((item) => Boolean(item.asset?.dataUrl));

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0E4D36] px-12 py-8 text-[#FAF7F0]">
      <IslamicGeometricLattice variant="dark" opacity={0.075} />
      <div className="pointer-events-none absolute inset-4 rounded-xl border border-[#DFC070]/30" />

      {/* Header */}
      <header className="relative z-10 flex items-end justify-between border-b border-[#DFC070]/25 pb-4">
        <div>
          <div className="mb-1 flex items-center gap-2.5 text-xs font-medium text-[#DFC070]">
            <span>القسم الخامس: التقنيات والإنجاز والخطة</span>
            <span aria-hidden="true">·</span>
            <span>{speaker}</span>
          </div>
          <h2 className="font-[var(--font-display)] text-2xl font-bold md:text-3xl">
            الخطة الزمنية والخاتمة
          </h2>
        </div>
        <div className="text-left">
          <span className="font-[var(--font-mono)] text-2xl font-semibold text-[#DFC070] tabular-nums">
            15
          </span>
          <span className="mr-1.5 text-xs text-[#DFC070]/80">من 15</span>
        </div>
      </header>

      {/* Timeline Section */}
      <div className="relative z-10 my-4">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#DFC070]">
          <CalendarClock className="h-4 w-4" />
          <span>المسار الزمني لمراحل العمل</span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
          {metadata.timelinePhases.map((phase, idx) => {
            const isCompleted = phase.status === 'completed';
            return (
              <motion.div
                key={phase.id}
                initial={isPrintMode ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: isPrintMode ? 0 : idx * 0.1 }}
                className={`flex flex-col justify-between rounded-xl border p-4 ${
                  isCompleted
                    ? 'border-[#DFC070] bg-[#1A7553]/40'
                    : 'border-[#DFC070]/25 bg-[#083323]/65'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-[var(--font-mono)] text-xs font-bold text-[#DFC070] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-[11px] font-medium text-[#DFC070]">
                      {phase.timeframe}
                    </span>
                  </div>
                  <h3 className="mt-2 font-[var(--font-display)] text-sm font-bold text-[#FAF7F0]">
                    {phase.phaseTitle}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#FAF7F0]/80">
                    {phase.deliverables}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Institutional Closing Statement */}
      <motion.div
        initial={isPrintMode ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: isPrintMode ? 0 : 0.45 }}
        className="relative z-10 flex flex-col items-center rounded-2xl border border-[#DFC070]/35 bg-[#083323]/75 px-8 py-6 text-center"
      >
        <div className="mb-3 h-px w-24 bg-gradient-to-r from-transparent via-[#DFC070] to-transparent" />
        <p className="max-w-4xl font-[var(--font-display)] text-lg leading-relaxed font-bold text-[#FAF7F0] md:text-2xl">
          «إن المحافظة على الوقف لا تبدأ فقط بحفظ وثيقته، بل ببناء منظومة تحفظ الأصل وتوثق بياناته
          وتربط موقعه بإدارته وعوائده وحقوق المستفيدين».
        </p>
        <p className="mt-3 text-base font-semibold text-[#DFC070]">
          شكراً لحسن استماعكم، ونتطلع إلى ملاحظاتكم وتوجيهاتكم
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-4 border-t border-[#DFC070]/20 pt-4 text-xs text-[#FAF7F0]/80">
          <span>{metadata.projectTitle}</span>
          <span aria-hidden="true">·</span>
          <span>{metadata.university}</span>
          {logos.map((logo) => (
            <img
              key={logo.label}
              src={logo.asset!.dataUrl}
              alt={logo.label}
              referrerPolicy="no-referrer"
              className="h-8 w-8 rounded bg-white/95 object-contain p-0.5"
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};
