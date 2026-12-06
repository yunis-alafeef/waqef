import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Archive,
  Database,
  FileCheck,
  Globe2,
  KeyRound,
  Landmark,
  Layers,
  ReceiptText,
  Scale,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { SlideComponentProps } from './SlidesPart1';
import { SlideFrame } from './SlideFrame';
import { EASE_OUT_LUX, KeynoteReveal } from './MotionPrimitives';

/* SLIDE 07 — منهجية تطوير النظام (Waterfall Model) */
export const Slide07Waterfall: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[2]?.name || 'يعقوب الحكيم';
  const step = isPrintMode ? 99 : visibleStep;

  const stages = [
    {
      num: '01',
      title: 'جمع وتحليل المتطلبات',
      desc: 'تحديد الأدوار الأربعة الرئيسية والمتطلبات الوظيفية السبع وغير الوظيفية.',
      status: 'تم إنجازها ضمن الفصول الثلاثة الأولى',
      current: true,
    },
    {
      num: '02',
      title: 'تصميم النظام والنمذجة التحليلية',
      desc: 'التصور المعماري، المخطط البيئي للنظام، والمخطط الصفري لتدفق البيانات (DFD Level 0).',
      status: 'المرحلة الجارية (النمذجة مكتملة والتفصيل قيد الاستكمال)',
      current: true,
    },
    {
      num: '03',
      title: 'التطوير والبرمجة',
      desc: 'بناء طبقات النظام وواجهات البرمجة وتكامل OCR وPostGIS.',
      status: 'مخطط لها في المرحلة القادمة',
      current: false,
    },
    {
      num: '04',
      title: 'الاختبار والتكامل',
      desc: 'التحقق من الوظائف والأمان وسلامة البيانات وتجربة المستخدم.',
      status: 'مخطط لها وفق خطة الاختبار المقترحة',
      current: false,
    },
    {
      num: '05',
      title: 'التشغيل والصيانة',
      desc: 'الاعتماد والتجهيز النهائي والتوثيق ومتابعة التحسينات.',
      status: 'المرحلة الختامية في الخطة',
      current: false,
    },
  ];

  return (
    <SlideFrame slide={slide} speakerName={speaker} hideStaticChrome={hideStaticChrome}>
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="relative flex flex-1 flex-col justify-center gap-2">
          {stages.map((stage, idx) => (
            <React.Fragment key={stage.num}>
              <KeynoteReveal
                show={step >= idx + 1}
                isPrintMode={isPrintMode}
                delay={0.04}
                style={{ marginRight: `${idx * 4}%` }}
                className={`relative flex items-center justify-between gap-4 rounded-xl border px-6 py-3 ${
                  stage.current
                    ? 'border-[#0E4D36] bg-[#0E4D36] text-[#FAF7F0] shadow-sm'
                    : 'border-[#0E4D36]/18 bg-[#FAF7F0] text-[#1A1D1B]'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`font-[var(--font-mono)] text-base font-bold tabular-nums ${
                      stage.current ? 'text-[#DFC070]' : 'text-[#C59B3B]'
                    }`}
                  >
                    {stage.num}
                  </span>
                  <div>
                    <h3 className="font-[var(--font-display)] text-base font-bold">{stage.title}</h3>
                    <p
                      className={`text-xs ${
                        stage.current ? 'text-[#FAF7F0]/80' : 'text-[#525B55]'
                      }`}
                    >
                      {stage.desc}
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 text-xs font-medium ${
                    stage.current ? 'text-[#DFC070]' : 'text-[#525B55]'
                  }`}
                >
                  {stage.status}
                </span>
              </KeynoteReveal>
            </React.Fragment>
          ))}
        </div>

        <KeynoteReveal
          show={step >= 5}
          isPrintMode={isPrintMode}
          delay={0.06}
          className="rounded-xl border border-[#C59B3B]/45 bg-[#FAF7F0] px-6 py-3.5 text-sm leading-relaxed text-[#1A1D1B]"
        >
          <span className="font-bold text-[#0E4D36]">توضيح منهجي: </span>
          يمثل نموذج الشلال (Waterfall Model) منهجية التطوير المعتمدة في خطة المشروع لتسلسل مراحله
          الواضحة، ولا يعني اكتمال المراحل اللاحقة التي تقع ضمن نطاق التنفيذ القادم.
        </KeynoteReveal>
      </div>
    </SlideFrame>
  );
});
Slide07Waterfall.displayName = 'Slide07Waterfall';

/* SLIDE 08 — التصور العام للمنصة الرقمية (شريحة محورية) */
export const Slide08Architecture: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  assets,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[2]?.name || 'يعقوب الحكيم';
  const step = isPrintMode ? 99 : visibleStep;
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const modules = [
    { name: 'إدارة الحسابات والصلاحيات', icon: KeyRound, angle: 0 },
    { name: 'إدارة الأوقاف والأصول', icon: Landmark, angle: 45 },
    { name: 'الأرشفة والوثائق', icon: Archive, angle: 90 },
    { name: 'الخرائط والمعلومات الجغرافية', icon: Globe2, angle: 135 },
    { name: 'شروط الواقفين والمستفيدون', icon: Scale, angle: 180 },
    { name: 'العقود والإيجارات', icon: FileCheck, angle: 225 },
    { name: 'الإدارة المالية والتحصيل', icon: Wallet, angle: 270 },
    { name: 'الخدمات الإلكترونية والطلبات', icon: ReceiptText, angle: 315 },
  ];

  const cx = 480;
  const cy = 235;
  const rx = 325;
  const ry = 172;

  return (
    <SlideFrame slide={slide} speakerName={speaker} hideStaticChrome={hideStaticChrome}>
      <div className="flex h-full flex-col justify-between gap-2">
        <div className="flex items-center justify-between text-xs text-[#DFC070]">
          <span>تصور معماري مقترح لمنظومة موحدة مترابطة</span>
          <span className="text-[#FAF7F0]/75">
            {selectedIdx !== null
              ? `الوحدة المحددة: ${modules[selectedIdx].name}`
              : '8 وحدات وظيفية متصلة بنواة المنصة'}
          </span>
        </div>

        <div className="relative flex flex-1 items-center justify-center">
          <svg
            viewBox="0 0 960 470"
            className="h-full max-h-[470px] w-full"
            role="img"
            aria-label="التصور العام المقترح للمنصة الرقمية ووحداتها الثماني"
          >
            <motion.ellipse
              cx={cx}
              cy={cy}
              rx={rx}
              ry={ry}
              fill="none"
              stroke="rgba(223, 192, 112, 0.25)"
              strokeWidth="1.2"
              strokeDasharray="6 4"
              initial={isPrintMode ? false : { opacity: 0 }}
              animate={{ opacity: step >= 2 ? 1 : 0 }}
              transition={{ duration: 0.38, ease: EASE_OUT_LUX }}
            />

            {modules.map((mod, idx) => {
              const rad = ((mod.angle - 90) * Math.PI) / 180;
              const mx = cx + rx * Math.cos(rad);
              const my = cy + ry * Math.sin(rad);
              const isActive = selectedIdx === idx;
              const lineVisible = step >= (idx < 4 ? 3 : 4);
              return (
                <motion.line
                  key={mod.name}
                  x1={cx}
                  y1={cy}
                  x2={mx}
                  y2={my}
                  stroke={isActive ? '#DFC070' : 'rgba(223, 192, 112, 0.5)'}
                  strokeWidth={isActive ? 2.6 : 1.5}
                  initial={isPrintMode ? false : { pathLength: 0, opacity: 0 }}
                  animate={
                    lineVisible
                      ? { pathLength: 1, opacity: 1 }
                      : { pathLength: 0, opacity: 0 }
                  }
                  transition={{
                    duration: 0.6,
                    delay: isPrintMode ? 0 : 0.04 + (idx % 4) * 0.06,
                    ease: EASE_OUT_LUX,
                  }}
                />
              );
            })}

            <motion.g
              initial={isPrintMode ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.38, ease: EASE_OUT_LUX }}
            >
              <circle cx={cx} cy={cy} r="82" fill="#083323" stroke="#DFC070" strokeWidth="2.5" />
              <circle
                cx={cx}
                cy={cy}
                r="70"
                fill="none"
                stroke="rgba(223, 192, 112, 0.35)"
                strokeWidth="1"
              />
              {assets.projectLogo?.dataUrl ? (
                <image
                  href={assets.projectLogo.dataUrl}
                  x={cx - 24}
                  y={cy - 48}
                  width="48"
                  height="34"
                  preserveAspectRatio="xMidYMid meet"
                />
              ) : (
                <Database x={cx - 13} y={cy - 42} width="26" height="26" color="#DFC070" />
              )}
              <text
                x={cx}
                y={cy + 4}
                textAnchor="middle"
                fill="#FAF7F0"
                fontSize="16"
                fontWeight="700"
                fontFamily="Alexandria, sans-serif"
              >
                المنصة الرقمية
              </text>
              <text
                x={cx}
                y={cy + 26}
                textAnchor="middle"
                fill="#DFC070"
                fontSize="12"
                fontFamily="IBM Plex Sans Arabic, sans-serif"
              >
                للأوقاف – نموذج إب
              </text>
            </motion.g>

            {modules.map((mod, idx) => {
              const rad = ((mod.angle - 90) * Math.PI) / 180;
              const mx = cx + rx * Math.cos(rad);
              const my = cy + ry * Math.sin(rad);
              const isActive = selectedIdx === idx;
              const modVisible = step >= (idx < 4 ? 3 : 4);
              return (
                <motion.g
                  key={mod.name}
                  className="cursor-pointer"
                  onClick={() => setSelectedIdx(isActive ? null : idx)}
                  initial={isPrintMode ? false : { opacity: 0, y: 10 }}
                  animate={
                    modVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
                  }
                  transition={{
                    duration: 0.38,
                    delay: isPrintMode ? 0 : 0.04 + (idx % 4) * 0.06,
                    ease: EASE_OUT_LUX,
                  }}
                >
                  <rect
                    x={mx - 114}
                    y={my - 28}
                    width="228"
                    height="56"
                    rx="10"
                    fill={isActive ? '#DFC070' : '#083323'}
                    stroke="#DFC070"
                    strokeWidth={isActive ? 2.2 : 1.3}
                  />
                  <text
                    x={mx}
                    y={my + 6}
                    textAnchor="middle"
                    fill={isActive ? '#083323' : '#FAF7F0'}
                    fontSize="13.5"
                    fontWeight="700"
                    fontFamily="Alexandria, sans-serif"
                  >
                    {mod.name}
                  </text>
                </motion.g>
              );
            })}
          </svg>
        </div>
      </div>
    </SlideFrame>
  );
});
Slide08Architecture.displayName = 'Slide08Architecture';

/* SLIDE 09 — مستخدمو النظام والمتطلبات (4 أدوار معتمدة فقط بدون مدير النظام) */
export const Slide09Requirements: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[2]?.name || 'يعقوب الحكيم';
  const step = isPrintMode ? 99 : visibleStep;

  const roles = [
    {
      role: 'موظف إدارة الأوقاف',
      perm: 'إدارة الحسابات والصلاحيات (RBAC)، الحصر الجغرافي، الأرشفة، والتدقيق',
    },
    {
      role: 'الناظر أو الوكيل',
      perm: 'تحديث الأوقاف، اعتماد العقود، وشروط التوزيع والصرف المالي',
    },
    {
      role: 'المستأجر',
      perm: 'طلبات الاستئجار، استعراض العقود، سداد الإيجارات، ومتابعة الفواتير',
    },
    {
      role: 'المستفيد',
      perm: 'متابعة الاستحقاقات والحوالات وتقديم طلبات الخدمات الإلكترونية',
    },
  ];

  const functionalOps = [
    'إدارة الحسابات والصلاحيات وضبط الوصول (RBAC)',
    'إدارة الأوقاف والممتلكات الوقفية والحصر الجغرافي (GIS)',
    'إدارة الوثائق الوقفية والأرشفة الإلكترونية عبر OCR',
    'إدارة شروط الواقفين وتحديد المستفيدين ونسب التوزيع',
    'إدارة العقود والإيجارات ومتابعة جداول السداد',
    'إدارة المعاملات المالية والتحصيل وصرف الغلة',
    'إدارة الخدمات الإلكترونية والطلبات والإشعارات',
  ];

  const nonFunctional = [
    'الأمان وحماية الصلاحيات',
    'الأداء وسرعة الاستجابة',
    'الاعتمادية وتوفر الخدمة',
    'سهولة الاستخدام والوضوح',
    'قابلية التوسع مستقبلاً',
    'قابلية الصيانة والتطوير',
    'التوافق مع المتصفحات والبيئة',
    'سلامة وتكامل البيانات',
  ];

  return (
    <SlideFrame slide={slide} speakerName={speaker} hideStaticChrome={hideStaticChrome}>
      <div className="grid h-full grid-cols-12 gap-6">
        <KeynoteReveal
          show={step >= 1}
          isPrintMode={isPrintMode}
          direction="right"
          className="col-span-4 flex flex-col justify-between rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] p-5"
        >
          <div className="mb-3 flex items-center justify-between border-b border-[#0E4D36]/12 pb-2.5">
            <div>
              <div className="text-xs font-semibold text-[#C59B3B]">مستخدمو النظام</div>
              <h3 className="font-[var(--font-display)] text-lg font-bold text-[#0E4D36]">
                الأدوار الأربعة المعتمدة
              </h3>
            </div>
            <span className="rounded bg-[#0E4D36]/10 px-2 py-0.5 text-[11px] font-bold text-[#0E4D36] tabular-nums">
              4 أدوار
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-between gap-3">
            {roles.map((r, idx) => (
              <div
                key={r.role}
                className="flex flex-col justify-center rounded-lg border border-[#0E4D36]/12 bg-white px-4 py-3.5"
              >
                <div className="flex items-center justify-between">
                  <div className="font-[var(--font-display)] text-sm font-bold text-[#0E4D36]">
                    {r.role}
                  </div>
                  <span className="font-[var(--font-mono)] text-xs font-bold text-[#C59B3B] tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <div className="mt-1 text-xs leading-relaxed text-[#525B55]">{r.perm}</div>
              </div>
            ))}
          </div>
        </KeynoteReveal>

        <div className="col-span-8 flex flex-col justify-between gap-4">
          <KeynoteReveal
            show={step >= 2}
            isPrintMode={isPrintMode}
            direction="up"
            className="rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] p-5"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#0E4D36]/10 pb-2">
              <div>
                <div className="text-xs font-semibold text-[#C59B3B]">المتطلبات الوظيفية</div>
                <h3 className="font-[var(--font-display)] text-lg font-bold text-[#1A1D1B]">
                  العمليات والخدمات السبع الأساسية التي توفرها المنصة
                </h3>
              </div>
              <Layers className="h-5 w-5 text-[#0E4D36]" />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {functionalOps.map((item, i) => (
                <div
                  key={item}
                  className={`flex items-center gap-2.5 rounded-lg border border-[#0E4D36]/10 bg-white px-4 py-2.5 text-sm text-[#1A1D1B] ${
                    i === 6 ? 'col-span-2' : ''
                  }`}
                >
                  <span className="font-[var(--font-mono)] font-bold text-[#0E4D36] tabular-nums">
                    0{i + 1}
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </KeynoteReveal>

          <KeynoteReveal
            show={step >= 3}
            isPrintMode={isPrintMode}
            direction="scale"
            className="flex-1 rounded-xl border border-[#C59B3B]/40 bg-[#0E4D36] p-5 text-[#FAF7F0]"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#DFC070]/25 pb-2">
              <div>
                <div className="text-xs font-semibold text-[#DFC070]">المتطلبات غير الوظيفية</div>
                <h3 className="font-[var(--font-display)] text-lg font-bold">
                  معايير الجودة الثمانية المعتمدة في النظام
                </h3>
              </div>
              <ShieldCheck className="h-5 w-5 text-[#DFC070]" />
            </div>

            <div className="grid grid-cols-4 gap-3">
              {nonFunctional.map((nf, idx) => (
                <div
                  key={nf}
                  className="flex items-center gap-2 rounded-lg border border-[#DFC070]/25 bg-[#083323]/60 px-3.5 py-3 text-xs font-medium"
                >
                  <span className="font-[var(--font-mono)] text-xs text-[#DFC070] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{nf}</span>
                </div>
              ))}
            </div>
          </KeynoteReveal>
        </div>
      </div>
    </SlideFrame>
  );
});
Slide09Requirements.displayName = 'Slide09Requirements';
