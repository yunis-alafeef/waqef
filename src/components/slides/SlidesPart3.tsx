import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Archive,
  ClipboardList,
  Database,
  FileCheck,
  FileSearch,
  Globe2,
  KeyRound,
  Landmark,
  MapPin,
  MessageSquareText,
  ReceiptText,
  Scale,
  Wallet,
} from 'lucide-react';
import { SlideComponentProps } from './SlidesPart1';
import { SlideFrame } from './SlideFrame';

/* SLIDE 07 — كيف درسنا المشكلة؟ */
export const Slide07MethodologyStudy: React.FC<SlideComponentProps> = ({
  slide,
  metadata,
  assets,
  isPrintMode,
}) => {
  const speaker = metadata.students[2]?.name || 'الطالب الثالث';

  const methods = [
    {
      num: '01',
      title: 'المقابلات الشخصية',
      desc: 'لقاءات مباشرة مع المختصين والمسؤولين لفهم إجراءات العمل اليومية والتحديات التشغيلية.',
      outcome: 'تحديد نقاط الاختناق في حصر السجلات ومتابعة العقود.',
      icon: MessageSquareText,
    },
    {
      num: '02',
      title: 'الاستبيانات',
      desc: 'أداة منظمة لاستطلاع آراء العاملين والمستفيدين حول متطلبات التحول الرقمي وأولوياته.',
      outcome: 'تأكيد الحاجة للبحث السريع داخل الوثائق ووضوح الصلاحيات.',
      icon: ClipboardList,
    },
    {
      num: '03',
      title: 'النزول الميداني والمعاينة',
      desc: 'زيارة ميدانية لواقع العمل والاطلاع على آليات حفظ البصائر والسجلات والملفات العقارية.',
      outcome: 'رصد التشتت بين الملف الورقي والموقع الجغرافي الفعلي.',
      icon: MapPin,
      hasPhoto: Boolean(assets.fieldInspectionPhoto?.dataUrl),
    },
    {
      num: '04',
      title: 'التحليل المستندي والوثائقي',
      desc: 'فحص نماذج الوثائق الوقفية وعقود الإيجار وسجلات التحصيل لاستخلاص البيانات والكيانات.',
      outcome: 'بناء هيكل البيانات والمتطلبات الوظيفية للمنصة المقترحة.',
      icon: FileSearch,
    },
  ];

  return (
    <SlideFrame slide={slide} speakerName={speaker}>
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2">
          {methods.map((m, idx) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.num}
                initial={isPrintMode ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: isPrintMode ? 0 : idx * 0.12 }}
                className="flex flex-col justify-between rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] p-5"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0E4D36] text-[#DFC070]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-[var(--font-display)] text-lg font-bold text-[#1A1D1B]">
                        {m.title}
                      </h3>
                    </div>
                    <span className="font-[var(--font-mono)] text-xs font-semibold text-[#C59B3B] tabular-nums">
                      {m.num}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-[#525B55]">{m.desc}</p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#0E4D36]/12 pt-3">
                  <div className="text-xs text-[#0E4D36]">
                    <span className="font-bold">الأثر التحليلي: </span>
                    {m.outcome}
                  </div>
                  {m.hasPhoto && assets.fieldInspectionPhoto && (
                    <img
                      src={assets.fieldInspectionPhoto.dataUrl}
                      alt="المعاينة الميدانية"
                      referrerPolicy="no-referrer"
                      className="h-12 w-16 shrink-0 rounded-md border border-[#C59B3B]/40 object-cover"
                    />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="flex items-center justify-between rounded-xl border border-[#0E4D36]/15 bg-white px-5 py-3 text-xs text-[#525B55]">
          <span className="font-semibold text-[#0E4D36]">النتيجة المنهجية</span>
          <span>
            تكامل الأدوات الأربع في الفصل الثالث أتاح صياغة متطلبات واقعية مستمدة من بيئة العمل
            الوقفية.
          </span>
        </div>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 08 — منهجية تطوير النظام (Waterfall Model) */
export const Slide08Waterfall: React.FC<SlideComponentProps> = ({
  slide,
  metadata,
  isPrintMode,
}) => {
  const speaker = metadata.students[2]?.name || 'الطالب الثالث';

  const stages = [
    {
      num: '01',
      title: 'جمع وتحليل المتطلبات',
      desc: 'دراسة الواقع وتحديد الأدوار والمتطلبات الوظيفية وغير الوظيفية.',
      status: 'تم إنجازها ضمن الفصول الثلاثة الأولى',
      current: true,
    },
    {
      num: '02',
      title: 'تصميم النظام والمعمارية',
      desc: 'التصور المعماري للمنصة، وهيكلة قواعد البيانات والمخططات.',
      status: 'المرحلة الجارية (التصور الأولي مكتمل والباقي قيد الاستكمال)',
      current: true,
    },
    {
      num: '03',
      title: 'التطوير والبرمجة',
      desc: 'بناء طبقات النظام وواجهات البرمجة وتكامل OCR وGIS.',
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
    <SlideFrame slide={slide} speakerName={speaker}>
      <div className="flex h-full flex-col justify-between gap-4">
        {/* Cascading Waterfall Visual */}
        <div className="flex flex-1 flex-col justify-center gap-2.5">
          {stages.map((stage, idx) => (
            <motion.div
              key={stage.num}
              initial={isPrintMode ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: isPrintMode ? 0 : idx * 0.14 }}
              style={{ marginRight: `${idx * 3.5}%` }}
              className={`flex items-center justify-between gap-4 rounded-xl border px-5 py-3.5 transition-all ${
                stage.current
                  ? 'border-[#0E4D36] bg-[#0E4D36] text-[#FAF7F0] shadow-sm'
                  : 'border-[#0E4D36]/18 bg-white text-[#1A1D1B]'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <span
                  className={`font-[var(--font-mono)] text-sm font-bold tabular-nums ${
                    stage.current ? 'text-[#DFC070]' : 'text-[#C59B3B]'
                  }`}
                >
                  {stage.num}
                </span>
                <div>
                  <h3 className="font-[var(--font-display)] text-sm font-bold md:text-base">
                    {stage.title}
                  </h3>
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
            </motion.div>
          ))}
        </div>

        {/* Academic Clarity Note */}
        <div className="rounded-xl border border-[#C59B3B]/45 bg-white px-5 py-3 text-xs leading-relaxed text-[#1A1D1B]">
          <span className="font-bold text-[#0E4D36]">توضيح منهجي: </span>
          يمثل نموذج الشلال (Waterfall Model) منهجية التطوير المعتمدة في خطة المشروع لتسلسل مراحله
          الواضحة، ولا يعني اكتمال المراحل اللاحقة التي تقع ضمن نطاق التنفيذ القادم.
        </div>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 09 — التصور العام للمنصة الرقمية (شريحة محورية) */
export const Slide09Architecture: React.FC<SlideComponentProps> = ({
  slide,
  metadata,
  assets,
  isPrintMode,
}) => {
  const speaker = metadata.students[2]?.name || 'الطالب الثالث';
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const modules = [
    { name: 'إدارة المستخدمين والصلاحيات', icon: KeyRound, angle: 0 },
    { name: 'إدارة الأوقاف والأصول', icon: Landmark, angle: 45 },
    { name: 'الأرشفة والوثائق', icon: Archive, angle: 90 },
    { name: 'الخرائط والمعلومات الجغرافية', icon: Globe2, angle: 135 },
    { name: 'شروط الواقفين والمستفيدون', icon: Scale, angle: 180 },
    { name: 'العقود والإيجارات', icon: FileCheck, angle: 225 },
    { name: 'الإدارة المالية والتحصيل', icon: Wallet, angle: 270 },
    { name: 'الطلبات والخدمات الإلكترونية', icon: ReceiptText, angle: 315 },
  ];

  // Coordinates inside 840x430 SVG canvas
  const cx = 420;
  const cy = 215;
  const rx = 285;
  const ry = 152;

  return (
    <SlideFrame slide={slide} speakerName={speaker}>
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
            viewBox="0 0 840 430"
            className="h-full max-h-[430px] w-full"
            role="img"
            aria-label="التصور العام المقترح للمنصة الرقمية ووحداتها الثماني"
          >
            {/* Outer orbital ring */}
            <ellipse
              cx={cx}
              cy={cy}
              rx={rx}
              ry={ry}
              fill="none"
              stroke="rgba(223, 192, 112, 0.22)"
              strokeWidth="1.2"
              strokeDasharray="6 4"
            />

            {/* Connecting lines from center to 8 modules */}
            {modules.map((mod, idx) => {
              const rad = ((mod.angle - 90) * Math.PI) / 180;
              const mx = cx + rx * Math.cos(rad);
              const my = cy + ry * Math.sin(rad);
              const isActive = selectedIdx === idx;
              return (
                <motion.line
                  key={mod.name}
                  x1={cx}
                  y1={cy}
                  x2={mx}
                  y2={my}
                  stroke={isActive ? '#DFC070' : 'rgba(223, 192, 112, 0.45)'}
                  strokeWidth={isActive ? 2.4 : 1.3}
                  initial={isPrintMode ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.7, delay: isPrintMode ? 0 : idx * 0.08 }}
                />
              );
            })}

            {/* Central Platform Node */}
            <g>
              <circle
                cx={cx}
                cy={cy}
                r="74"
                fill="#083323"
                stroke="#DFC070"
                strokeWidth="2.4"
              />
              <circle
                cx={cx}
                cy={cy}
                r="64"
                fill="none"
                stroke="rgba(223, 192, 112, 0.35)"
                strokeWidth="1"
              />
              {assets.projectLogo?.dataUrl ? (
                <image
                  href={assets.projectLogo.dataUrl}
                  x={cx - 22}
                  y={cy - 44}
                  width="44"
                  height="32"
                  preserveAspectRatio="xMidYMid meet"
                />
              ) : (
                <Database x={cx - 12} y={cy - 38} width="24" height="24" color="#DFC070" />
              )}
              <text
                x={cx}
                y={cy + 4}
                textAnchor="middle"
                fill="#FAF7F0"
                fontSize="14"
                fontWeight="700"
                fontFamily="Alexandria, sans-serif"
              >
                المنصة الرقمية
              </text>
              <text
                x={cx}
                y={cy + 23}
                textAnchor="middle"
                fill="#DFC070"
                fontSize="11"
                fontFamily="IBM Plex Sans Arabic, sans-serif"
              >
                للأوقاف – نموذج إب
              </text>
            </g>

            {/* 8 Surrounding Modules */}
            {modules.map((mod, idx) => {
              const rad = ((mod.angle - 90) * Math.PI) / 180;
              const mx = cx + rx * Math.cos(rad);
              const my = cy + ry * Math.sin(rad);
              const isActive = selectedIdx === idx;
              return (
                <g
                  key={mod.name}
                  className="cursor-pointer"
                  onClick={() => setSelectedIdx(isActive ? null : idx)}
                >
                  <rect
                    x={mx - 102}
                    y={my - 26}
                    width="204"
                    height="52"
                    rx="10"
                    fill={isActive ? '#DFC070' : '#083323'}
                    stroke="#DFC070"
                    strokeWidth={isActive ? 2 : 1.2}
                  />
                  <text
                    x={mx}
                    y={my + 5}
                    textAnchor="middle"
                    fill={isActive ? '#083323' : '#FAF7F0'}
                    fontSize="12.5"
                    fontWeight="700"
                    fontFamily="Alexandria, sans-serif"
                  >
                    {mod.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </SlideFrame>
  );
};
