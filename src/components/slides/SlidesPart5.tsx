import React from 'react';
import {
  CalendarClock,
  CheckCircle2,
  CircleDashed,
  Compass,
  Database,
  FlaskConical,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { SlideComponentProps } from './SlidesPart1';
import { SlideFrame } from './SlideFrame';
import {
  IbbParcelMapSVG,
  IslamicGeometricLattice,
  SlideAssetImage,
} from '../visuals/IslamicMotifs';
import { KeynoteArrowRTL, KeynoteReveal } from './MotionPrimitives';

/* SLIDE 13 — التكامل الجغرافي (GIS / DFD 2.2) والمعمارية ونمذجة البيانات */
export const Slide13OperationsTechGIS: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  assets,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[4]?.name || 'محمد شريف';
  const step = isPrintMode ? 99 : visibleStep;

  const processChain = [
    'الأصل والوقف',
    'الحصر الجغرافي (PostGIS)',
    'الأرشفة (OCR / SHA-256)',
    'شروط الواقفين والعقود',
    'المالية والخدمات',
  ];

  const gisSteps = [
    { code: '2.2.1', text: 'استقبال الإحداثيات الميدانية للأصل الوقفي' },
    { code: '2.2.2', text: 'التحقق الطوبولوجي ST_Intersects لمنع التداخل' },
    { code: '2.2.3', text: 'حساب المساحة والمركز الجغرافي (نظام WGS84)' },
    { code: '2.2.4', text: 'اعتماد المضلع في gis_parcels داخل المخزن (D2)' },
  ];

  return (
    <SlideFrame slide={slide} speakerName={speaker} hideStaticChrome={hideStaticChrome}>
      <div className="flex h-full flex-col justify-between gap-3.5">
        {/* Top 5-Step Operational Chain */}
        <div className="rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] px-4 py-3">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#C59B3B]">
              سلسلة تكامل العمليات من الحصر المكاني حتى الخدمات الإلكترونية
            </span>
            <span className="font-[var(--font-mono)] font-semibold text-[#0E4D36]">
              DFD 2.2 · PostGIS · Clean Architecture
            </span>
          </div>
          <div className="flex items-stretch gap-1">
            {processChain.map((item, idx) => (
              <React.Fragment key={item}>
                <KeynoteReveal
                  show={step >= 1}
                  isPrintMode={isPrintMode}
                  delay={0.04 + idx * 0.05}
                  className="flex flex-1"
                >
                  <div className="flex w-full items-center gap-2 rounded-lg border border-[#0E4D36]/15 bg-white px-3 py-2">
                    <span className="font-[var(--font-mono)] text-xs font-bold text-[#0E4D36] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="font-[var(--font-display)] text-xs font-bold text-[#1A1D1B]">
                      {item}
                    </span>
                  </div>
                </KeynoteReveal>
                {idx < processChain.length - 1 && (
                  <KeynoteArrowRTL
                    show={step >= 2}
                    isPrintMode={isPrintMode}
                    size="sm"
                    delay={0.04 + idx * 0.05}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Split Center: GIS DFD 2.2 Panel + Tech Layers (6 cards) */}
        <div className="grid flex-1 grid-cols-12 gap-4">
          {/* GIS Integration & ERD Summary Panel */}
          <KeynoteReveal
            show={step >= 2}
            isPrintMode={isPrintMode}
            direction="right"
            className="col-span-5 flex flex-col justify-between rounded-xl border border-[#0E4D36]/20 bg-[#FAF7F0] p-4"
          >
            <div className="flex items-center justify-between border-b border-[#0E4D36]/12 pb-2">
              <div>
                <div className="text-[11px] font-semibold text-[#C59B3B]">
                  تفصيل العملية (2.2) في المستوى الثاني
                </div>
                <h3 className="font-[var(--font-display)] text-base font-bold text-[#0E4D36]">
                  التكامل الجغرافي ومنع التداخل (GIS)
                </h3>
              </div>
              <Compass className="h-5 w-5 text-[#0E4D36]" />
            </div>

            <div className="my-2 h-36 overflow-hidden rounded-lg border border-[#0E4D36]/15 bg-white p-1">
              <SlideAssetImage
                asset={assets.mapPhoto}
                alt="الإسقاط المكاني للعقار الوقفي في إب عبر PostGIS"
                fallback={<IbbParcelMapSVG />}
                className="h-full w-full rounded"
              />
            </div>

            <div className="grid grid-cols-1 gap-1.5">
              {gisSteps.map((g) => (
                <div
                  key={g.code}
                  className="flex items-center gap-2.5 rounded-lg border border-[#0E4D36]/12 bg-white px-3 py-1.5 text-xs"
                >
                  <span
                    dir="ltr"
                    className="font-[var(--font-mono)] text-[11px] font-bold text-[#C59B3B] tabular-nums"
                  >
                    {g.code}
                  </span>
                  <span className="font-medium text-[#1A1D1B]">{g.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-2 flex items-center justify-between rounded-lg bg-[#0E4D36] px-3.5 py-2 text-xs text-[#FAF7F0]">
              <div className="flex items-center gap-1.5 font-semibold text-[#DFC070]">
                <Database className="h-4 w-4" />
                <span>نموذج البيانات (ERD):</span>
              </div>
              <span className="font-[var(--font-mono)] font-bold tabular-nums">
                19 جدولاً · 108 حقول · 8 مخازن D1–D8
              </span>
            </div>
          </KeynoteReveal>

          {/* 6 Architectural Tech Layers */}
          <div className="col-span-7 grid grid-cols-2 gap-3">
            {metadata.techLayers.map((layer, idx) => (
              <KeynoteReveal
                key={layer.id}
                show={step >= (idx < 3 ? 3 : 4)}
                isPrintMode={isPrintMode}
                delay={0.04 + (idx % 3) * 0.05}
                className="flex flex-col justify-between rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] p-4"
              >
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#C59B3B]">
                      {layer.layerName}
                    </span>
                    <Layers className="h-4 w-4 text-[#0E4D36]" />
                  </div>
                  <div className="font-[var(--font-display)] text-sm font-bold text-[#0E4D36]">
                    {layer.technology}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#525B55]">{layer.role}</p>
                </div>
              </KeynoteReveal>
            ))}
          </div>
        </div>

        {/* Bottom Clean Architecture Bar */}
        <KeynoteReveal
          show={step >= 5}
          isPrintMode={isPrintMode}
          direction="scale"
          className="flex items-center justify-between rounded-xl border border-[#C59B3B]/40 bg-[#0E4D36] px-6 py-3 text-sm text-[#FAF7F0]"
        >
          <div className="flex items-center gap-2 font-semibold text-[#DFC070]">
            <ShieldCheck className="h-4.5 w-4.5" />
            <span>المعمارية المعتمدة: Clean Architecture + PostGIS</span>
          </div>
          <span className="text-[#FAF7F0]/85">
            فصل واضح لمنطق الأعمال وشروط الواقفين عن الواجهات والتخزين يضمن قابلية الاختبار
            والتوسع والأمان.
          </span>
        </KeynoteReveal>
      </div>
    </SlideFrame>
  );
});
Slide13OperationsTechGIS.displayName = 'Slide13OperationsTechGIS';

/* SLIDE 14 — ما الذي أنجزناه وما الذي تبقى؟ + الاختبار المقترح */
export const Slide14ProgressTesting: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[4]?.name || 'محمد شريف';
  const step = isPrintMode ? 99 : visibleStep;

  const completedItems = [
    'إعداد الفصول الثلاثة الأولى ودراسة الجدوى ($1,100 / +35% تحصيل).',
    'تغطية المفاهيم التأسيسية والدراسات السابقة الثلاث المعتمدة.',
    'تحديد النطاق الجغرافي (إب) والأدوار الأربع والعمليات السبع.',
    'بناء المخطط البيئي (Context) والمخطط الصفري (DFD 0) والمستوى 1 و2.',
    'تصميم مخطط الكينونة والعلاقات (ERD): 19 جدولاً و108 حقول في 8 مخازن.',
    'هيكلة مسار التكامل الجغرافي (PostGIS / ST_Intersects) ونظام WGS84.',
    'تصميم مسار الأرشفة الذكية (OCR / SHA-256) والمراجعة البشرية الإلزامية.',
    'اعتماد معايير الجودة الثمانية ومعمارية Clean Architecture.',
  ];

  const remainingItems = [
    'الفصل الرابع: بناء قاعدة البيانات المكانية (PostgreSQL + PostGIS).',
    'برمجة الواجهات الأمامية (React/Next.js) وخادم Node.js وExpress.',
    'تطوير العمليات السبع وتكامل محرك Tesseract OCR وبصمة SHA-256.',
    'تنفيذ خطة الاختبار المقترحة والتحقق من مخازن البيانات D1–D8.',
    'تحسين الأداء وضبط صلاحيات RBAC للأدوار الأربع وسجل الرقابة (D8).',
    'الفصل الخامس: التشغيل الأولي والنشر النهائي واستكمال التوثيق.',
  ];

  const plannedTests = [
    'اختبار الوظائف',
    'اختبار التكامل',
    'اختبار الصلاحيات والأمان',
    'اختبار صحة البيانات',
    'اختبار الأداء وسهولة الاستخدام',
  ];

  return (
    <SlideFrame slide={slide} speakerName={speaker} hideStaticChrome={hideStaticChrome}>
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="grid flex-1 grid-cols-2 gap-6">
          <KeynoteReveal
            show={step >= 1}
            isPrintMode={isPrintMode}
            direction="right"
            className="flex flex-col rounded-xl border border-[#0E4D36]/25 bg-white p-6"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#0E4D36]/12 pb-2.5">
              <div>
                <div className="text-xs font-semibold text-[#1A7553]">الموقف الفعلي الراهن</div>
                <h3 className="font-[var(--font-display)] text-lg font-bold text-[#0E4D36]">
                  ما تم إنجازه فعلياً (الفصول 1–3)
                </h3>
              </div>
              <CheckCircle2 className="h-5 w-5 text-[#1A7553]" />
            </div>

            <ul className="grid flex-1 grid-cols-1 gap-2 text-sm text-[#1A1D1B]">
              {completedItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1A7553]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </KeynoteReveal>

          <KeynoteReveal
            show={step >= 2}
            isPrintMode={isPrintMode}
            direction="left"
            className="flex flex-col rounded-xl border border-[#C59B3B]/45 bg-white p-6"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#0E4D36]/10 pb-2.5">
              <div>
                <div className="text-xs font-semibold text-[#C59B3B]">نطاق التنفيذ القادم</div>
                <h3 className="font-[var(--font-display)] text-lg font-bold text-[#1A1D1B]">
                  ما تبقى من العمل (الفصل 4 و5)
                </h3>
              </div>
              <CircleDashed className="h-5 w-5 text-[#C59B3B]" />
            </div>

            <ul className="grid flex-1 grid-cols-1 gap-3 text-sm text-[#1A1D1B]">
              {remainingItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CircleDashed className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B3B]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </KeynoteReveal>
        </div>

        <KeynoteReveal
          show={step >= 3}
          isPrintMode={isPrintMode}
          direction="up"
          className="rounded-xl border border-[#0E4D36]/20 bg-[#0E4D36] p-5 text-[#FAF7F0]"
        >
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#DFC070]">
              <FlaskConical className="h-4 w-4" />
              <span>خطة الاختبار المقترحة (تُنفذ بعد إتمام مرحلة التطوير)</span>
            </div>
            <span className="text-xs text-[#FAF7F0]/75">
              خطة مقترحة — لا توجد نتائج اختبار منفذة في هذه المرحلة
            </span>
          </div>
          <div className="grid grid-cols-5 gap-3">
            {plannedTests.map((t, idx) => (
              <div
                key={t}
                className="flex items-center gap-2 rounded-lg border border-[#DFC070]/25 bg-[#083323]/65 px-3.5 py-2.5 text-xs font-medium"
              >
                <span className="font-[var(--font-mono)] text-xs text-[#DFC070] tabular-nums">
                  0{idx + 1}
                </span>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </KeynoteReveal>
      </div>
    </SlideFrame>
  );
});
Slide14ProgressTesting.displayName = 'Slide14ProgressTesting';

/* SLIDE 15 — الخطة الزمنية (مخطط غانت) والخاتمة */
export const Slide15TimelineClosing: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  assets,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[4]?.name || 'محمد شريف';
  const step = isPrintMode ? 99 : visibleStep;
  const logos = [
    { asset: assets.universityLogo, label: 'شعار الجامعة' },
    { asset: assets.projectLogo, label: 'شعار المشروع' },
    { asset: assets.awqafLogo, label: 'شعار الهيئة العامة للأوقاف' },
  ].filter((item) => Boolean(item.asset?.dataUrl));

  return (
    <div className="relative flex h-[810px] w-[1440px] flex-col justify-between overflow-hidden bg-[#0E4D36] px-14 py-10 text-[#FAF7F0]">
      <IslamicGeometricLattice variant="dark" opacity={0.075} />
      <div className="pointer-events-none absolute inset-5 rounded-xl border border-[#DFC070]/30" />

      <header className="relative z-10 flex items-end justify-between border-b border-[#DFC070]/25 pb-4">
        <div>
          {hideStaticChrome ? (
            <div className="mb-1.5 h-5" aria-hidden="true" />
          ) : (
            <div className="mb-1.5 flex items-center gap-2.5 text-sm font-medium text-[#DFC070]">
              <span>{slide.sectionTitle}</span>
              <span aria-hidden="true">·</span>
              <span>{speaker}</span>
            </div>
          )}
          <h2 className="font-[var(--font-display)] text-[34px] leading-snug font-bold">
            الخطة الزمنية (مخطط غانت) والخاتمة
          </h2>
        </div>
        {hideStaticChrome ? (
          <div className="w-28 shrink-0" aria-hidden="true" />
        ) : (
          <div className="text-left">
            <span className="font-[var(--font-mono)] text-[30px] font-semibold text-[#DFC070] tabular-nums">
              15
            </span>
            <span className="mr-1.5 text-sm text-[#DFC070]/80">من 15</span>
          </div>
        )}
      </header>

      <div className="relative z-10 my-4">
        <div className="mb-3.5 flex items-center justify-between text-sm font-semibold text-[#DFC070]">
          <div className="flex items-center gap-2">
            <CalendarClock className="h-4.5 w-4.5" />
            <span>المسار الزمني لمراحل العمل (جدول 2.3)</span>
          </div>
          <span className="font-[var(--font-mono)] text-xs text-[#FAF7F0]/80">
            أغسطس 2026 – يناير 2027
          </span>
        </div>

        <div className="flex items-stretch gap-1">
          {metadata.timelinePhases.map((phase, idx) => {
            const isCompleted = phase.status === 'completed';
            const cardVisible = step >= (idx < 3 ? 1 : 2);
            const arrowVisible = step >= (idx < 2 ? 1 : 2);
            return (
              <React.Fragment key={phase.id}>
                <KeynoteReveal
                  show={cardVisible}
                  isPrintMode={isPrintMode}
                  delay={0.04 + (idx % 3) * 0.06}
                  className="flex flex-1"
                >
                  <div
                    className={`flex w-full flex-col justify-between rounded-xl border p-4 ${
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
                        <span className="text-xs font-medium text-[#DFC070]">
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
                  </div>
                </KeynoteReveal>

                {idx < metadata.timelinePhases.length - 1 && (
                  <KeynoteArrowRTL
                    show={arrowVisible}
                    isPrintMode={isPrintMode}
                    color="#DFC070"
                    size="sm"
                    delay={0.04}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <KeynoteReveal
        show={step >= 3}
        isPrintMode={isPrintMode}
        direction="scale"
        className="relative z-10 flex flex-col items-center rounded-2xl border border-[#DFC070]/35 bg-[#083323]/75 px-10 py-6 text-center"
      >
        <div className="mb-3 h-px w-28 bg-gradient-to-r from-transparent via-[#DFC070] to-transparent" />
        <p className="max-w-4xl font-[var(--font-display)] text-2xl leading-relaxed font-bold text-[#FAF7F0]">
          «إن المحافظة على الوقف لا تبدأ فقط بحفظ وثيقته، بل ببناء منظومة تحفظ الأصل وتوثق حدوده
          المكانية وتربط موقعه بإدارته وعوائده وحقوق المستفيدين».
        </p>
        <p className="mt-3 text-lg font-semibold text-[#DFC070]">
          شكراً لحسن استماعكم، ونتطلع إلى ملاحظاتكم وتوجيهاتكم
        </p>

        <KeynoteReveal
          show={step >= 4}
          isPrintMode={isPrintMode}
          direction="up"
          className="mt-5 flex items-center justify-center gap-4 border-t border-[#DFC070]/20 pt-4 text-xs text-[#FAF7F0]/80"
        >
          <span>{metadata.projectTitle}</span>
          <span aria-hidden="true">·</span>
          <span>{metadata.university}</span>
          {logos.map((logo) => (
            <img
              key={logo.label}
              src={logo.asset!.dataUrl}
              alt={logo.label}
              referrerPolicy="no-referrer"
              className="h-9 w-9 rounded bg-white/95 object-contain p-0.5"
            />
          ))}
        </KeynoteReveal>
      </KeynoteReveal>
    </div>
  );
});
Slide15TimelineClosing.displayName = 'Slide15TimelineClosing';
