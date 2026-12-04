import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Building2,
  Coins,
  FileText,
  Landmark,
  MapPin,
  Network,
  Play,
  ScrollText,
  ShieldAlert,
  SearchX,
  Unlink,
  FileSpreadsheet,
} from 'lucide-react';
import { AssetSlotKey, ProjectMetadata, SlideDefinition, StoredAsset } from '../../types/presentation';
import {
  HistoricalWaqfDocumentSVG,
  IslamicGeometricLattice,
  SlideAssetImage,
  YemenIbbMap3D,
  YemeniPropertyArchSVG,
} from '../visuals/IslamicMotifs';
import { SlideFrame } from './SlideFrame';

export interface SlideComponentProps {
  slide: SlideDefinition;
  metadata: ProjectMetadata;
  assets: Partial<Record<AssetSlotKey, StoredAsset>>;
  isPrintMode?: boolean;
  onReplayOpening?: () => void;
}

/* SLIDE 01 — الغلاف الرسمي */
export const Slide01Cover: React.FC<SlideComponentProps> = ({
  metadata,
  assets,
  isPrintMode,
  onReplayOpening,
}) => {
  const anim = (delay: number) =>
    isPrintMode
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  const logos = [
    { asset: assets.universityLogo, label: 'شعار الجامعة' },
    { asset: assets.collegeLogo, label: 'شعار الكلية' },
    { asset: assets.departmentLogo, label: 'شعار القسم' },
    { asset: assets.projectLogo, label: 'شعار المشروع' },
    { asset: assets.awqafLogo, label: 'شعار الهيئة العامة للأوقاف' },
  ].filter((item) => Boolean(item.asset?.dataUrl));

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0E4D36] px-12 py-9 text-[#FAF7F0]">
      <IslamicGeometricLattice variant="dark" opacity={0.08} />

      {/* Radial spotlight depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[480px] w-[480px] rounded-full opacity-25"
        style={{ background: 'radial-gradient(circle, #C59B3B 0%, transparent 70%)' }}
      />

      {/* Gold outer frame */}
      <div className="pointer-events-none absolute inset-4 rounded-xl border border-[#DFC070]/30" />

      {/* Top Institutional Row */}
      <motion.div
        {...anim(0.1)}
        className="relative z-10 flex items-center justify-between gap-6 border-b border-[#DFC070]/25 pb-4"
      >
        <div className="flex flex-wrap items-center gap-3 text-sm text-[#DFC070]">
          <span className="font-semibold text-[#FAF7F0]">{metadata.university}</span>
          <span aria-hidden="true">·</span>
          <span>{metadata.college}</span>
          <span aria-hidden="true">·</span>
          <span>{metadata.department}</span>
        </div>

        <div className="flex items-center gap-3">
          {logos.map((logo) => (
            <div
              key={logo.label}
              className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg border border-[#DFC070]/35 bg-white/95 p-1"
              title={logo.label}
            >
              <img
                src={logo.asset!.dataUrl}
                alt={logo.label}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>
          ))}
          {!isPrintMode && onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="no-print inline-flex items-center gap-1.5 rounded-md border border-[#DFC070]/40 bg-[#083323]/60 px-3 py-1.5 text-xs font-medium text-[#DFC070] transition-colors hover:bg-[#DFC070] hover:text-[#083323]"
            >
              <Play className="h-3 w-3" />
              <span>الافتتاحية السينمائية</span>
            </button>
          )}
        </div>
      </motion.div>

      {/* Center Hero Composition */}
      <div className="relative z-10 grid flex-1 grid-cols-12 items-center gap-8 py-4">
        <div className="col-span-12 flex flex-col justify-center lg:col-span-7">
          <motion.div {...anim(0.25)} className="mb-3 flex items-center gap-3 text-sm font-semibold text-[#DFC070]">
            <span>{metadata.defenseType}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{metadata.academicYear}</span>
          </motion.div>

          <motion.h1
            {...anim(0.45)}
            className="font-[var(--font-display)] text-3xl leading-[1.4] font-extrabold text-[#FAF7F0] md:text-[42px]"
          >
            {metadata.projectTitle}
          </motion.h1>

          <motion.div
            {...anim(0.6)}
            className="mt-4 h-[2px] w-32 bg-gradient-to-l from-[#DFC070] to-transparent"
          />

          <motion.p {...anim(0.7)} className="mt-4 max-w-2xl text-base leading-relaxed text-[#FAF7F0]/85">
            دراسة وتصميم منظومة رقمية متكاملة لحصر الممتلكات الوقفية وأرشفة وثائقها وربطها مكانياً
            بإدارة العقود والعوائد وفق شروط الواقفين.
          </motion.p>

          {/* Team & Supervisor Grid */}
          <motion.div
            {...anim(0.85)}
            className="mt-7 grid grid-cols-1 gap-4 rounded-xl border border-[#DFC070]/25 bg-[#083323]/55 p-5 sm:grid-cols-12"
          >
            <div className="sm:col-span-8">
              <div className="mb-2 text-xs font-semibold text-[#DFC070]">إعداد الطلاب</div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-[#FAF7F0] sm:grid-cols-3">
                {metadata.students.map((st, idx) => (
                  <div key={st.id} className="flex items-center gap-1.5 truncate">
                    <span className="font-[var(--font-mono)] text-xs text-[#DFC070] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="truncate font-medium">{st.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-[#DFC070]/20 pt-3 sm:col-span-4 sm:border-t-0 sm:border-r sm:pt-0 sm:pr-4">
              <div className="mb-1.5 text-xs font-semibold text-[#DFC070]">المشرف الأكاديمي</div>
              <div className="text-sm font-semibold text-[#FAF7F0]">{metadata.supervisorName}</div>
            </div>
          </motion.div>
        </div>

        {/* Visual Composition: 3D Yemen Map (Ibb Highlight) + Partial Historical Document */}
        <motion.div
          {...anim(0.5)}
          className="relative col-span-12 flex h-[340px] items-center justify-center lg:col-span-5"
        >
          {/* Main 3D Map Frame */}
          <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#DFC070]/35 bg-[#083323]/70 p-3 shadow-2xl">
            <SlideAssetImage
              asset={assets.ibbPhoto ?? assets.mapPhoto}
              alt="خريطة اليمن وإبراز محافظة إب"
              fallback={<YemenIbbMap3D variant="dark" />}
              className="h-full w-full rounded-xl"
              imgClassName="h-full w-full rounded-xl object-cover"
            />
          </div>

          {/* Partial Historical Waqf Manuscript Card */}
          <div className="absolute -right-4 -bottom-4 h-36 w-48 overflow-hidden rounded-xl border border-[#DFC070]/60 bg-[#FAF7F0] p-1.5 shadow-2xl">
            <SlideAssetImage
              asset={assets.waqfDocument}
              alt="وثيقة وقفية تاريخية"
              fallback={<HistoricalWaqfDocumentSVG />}
              className="h-full w-full rounded-lg"
            />
          </div>
        </motion.div>
      </div>

      {/* Bottom Academic Footer */}
      <motion.div
        {...anim(0.95)}
        className="relative z-10 flex items-center justify-between border-t border-[#DFC070]/20 pt-3 text-xs text-[#DFC070]/85"
      >
        <span>العرض المعتمد: الفصول الثلاثة الأولى من وثيقة المشروع</span>
        <span className="font-[var(--font-mono)] tabular-nums">01 / 15</span>
      </motion.div>
    </div>
  );
};

/* SLIDE 02 — افتتاحية قوية: لماذا هذا المشروع؟ */
export const Slide02Story: React.FC<SlideComponentProps> = ({
  slide,
  metadata,
  assets,
  isPrintMode,
}) => {
  const speaker = metadata.students[0]?.name || 'الطالب الأول';
  const [activeStep, setActiveStep] = useState<number>(4);

  const storySteps = [
    {
      title: 'وثيقة وقفية قديمة',
      desc: 'بصيرة أو حجة محفوظة ورقياً تتضمن أصل الوقف وشروطه.',
      icon: ScrollText,
    },
    {
      title: 'العقار الذي تمثله الوثيقة',
      desc: 'أصل عقاري قائم في محافظة إب تتبدل بياناته بمرور الزمن.',
      icon: Building2,
    },
    {
      title: 'موقع العقار وحدوده',
      desc: 'إحداثيات وحدود جغرافية بحاجة لربط مكاني دقيق بالوثيقة.',
      icon: MapPin,
    },
    {
      title: 'عقد الإيجار',
      desc: 'التزامات المستأجر ومدد التعاقد ومتابعة التجديد يدوياً.',
      icon: FileText,
    },
    {
      title: 'الإيرادات والمستفيدون',
      desc: 'تحصيل العوائد وصرفها وفق مصارف وشروط الواقف.',
      icon: Coins,
    },
  ];

  return (
    <SlideFrame slide={slide} speakerName={speaker}>
      <div className="flex h-full flex-col justify-between gap-5">
        {/* Context Notice + Visual Pair */}
        <div className="grid grid-cols-12 items-center gap-6">
          <div className="col-span-12 space-y-3 lg:col-span-7">
            <div className="text-xs font-semibold text-[#C59B3B]">
              قصة بصرية: مثال توضيحي لعقار وقفي افتراضي في محافظة إب
            </div>
            <p className="text-base leading-relaxed text-[#1A1D1B]">
              يمتلك الأصل الوقفي الواحد دورة حياة متصلة تبدأ من وثيقة الإنشاء وتنتهي بصرف الريع
              لمستحقيه، إلا أن هذه الحلقات الخمس غالباً ما تكون موزعة بين ملفات ومكاتب منفصلة.
            </p>
          </div>

          <div className="col-span-12 grid grid-cols-2 gap-3 lg:col-span-5">
            <div className="h-32 overflow-hidden rounded-xl border border-[#0E4D36]/15 bg-white p-1.5 shadow-sm">
              <SlideAssetImage
                asset={assets.waqfDocument}
                alt="وثيقة وقفية افتراضية"
                fallback={<HistoricalWaqfDocumentSVG />}
                className="h-full w-full rounded-lg"
              />
            </div>
            <div className="h-32 overflow-hidden rounded-xl border border-[#0E4D36]/15 bg-white p-1.5 shadow-sm">
              <SlideAssetImage
                asset={assets.propertyPhoto}
                alt="عقار وقفي افتراضي"
                fallback={<YemeniPropertyArchSVG />}
                className="h-full w-full rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* 5-Stage Sequential Chain */}
        <div className="relative grid grid-cols-1 gap-3 md:grid-cols-5">
          {storySteps.map((step, index) => {
            const Icon = step.icon;
            const isHighlighted = index <= activeStep;
            return (
              <motion.button
                key={step.title}
                type="button"
                onClick={() => setActiveStep(index)}
                initial={isPrintMode ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: isPrintMode ? 0 : index * 0.14 }}
                className={`group relative flex flex-col justify-between rounded-xl border p-4 text-right transition-all ${
                  isHighlighted
                    ? 'border-[#0E4D36]/30 bg-white shadow-sm'
                    : 'border-[#0E4D36]/10 bg-white/50 opacity-70'
                }`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0E4D36]/8 text-[#0E4D36]">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <span className="font-[var(--font-mono)] text-xs font-semibold text-[#C59B3B] tabular-nums">
                    0{index + 1}
                  </span>
                </div>
                <div>
                  <h3 className="font-[var(--font-display)] text-sm font-bold text-[#1A1D1B]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#525B55]">{step.desc}</p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Concluding Central Question */}
        <motion.div
          initial={isPrintMode ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: isPrintMode ? 0 : 0.7 }}
          className="flex flex-col items-center justify-between gap-3 rounded-xl border border-[#C59B3B]/45 bg-[#0E4D36] px-8 py-4 text-center text-[#FAF7F0] md:flex-row md:text-right"
        >
          <span className="text-xs font-semibold text-[#DFC070]">السؤال المحوري</span>
          <p className="font-[var(--font-display)] text-lg font-bold md:text-xl">
            «كيف يمكن الوصول إلى جميع المعلومات المرتبطة بهذا الأصل الوقفي من مكان واحد؟»
          </p>
        </motion.div>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 03 — المشكلة البحثية */
export const Slide03Problem: React.FC<SlideComponentProps> = ({
  slide,
  metadata,
  isPrintMode,
}) => {
  const speaker = metadata.students[0]?.name || 'الطالب الأول';

  const challenges = [
    {
      num: '01',
      title: 'صعوبة حصر الممتلكات وتوثيقها وحمايتها',
      detail: 'تعدد مصادر القيد الورقي يزيد احتمالية الفقد أو عدم اكتمال بيانات الأصول.',
      icon: ShieldAlert,
    },
    {
      num: '02',
      title: 'صعوبة أرشفة الوثائق والبصائر والبحث داخلها',
      detail: 'تبقى الوثائق المصورة أو الورقية صعبة الاسترجاع عند الحاجة إلى معلومة محددة.',
      icon: SearchX,
    },
    {
      num: '03',
      title: 'عدم الربط بين الوثائق العقارية والمواقع والحدود',
      detail: 'غياب الإسقاط المكاني يحول دون التحقق البصري السريع من موقع الأصل وحدوده.',
      icon: Unlink,
    },
    {
      num: '04',
      title: 'الاعتماد على الإجراءات اليدوية في العقود والعوائد',
      detail: 'إدارة الإيجارات والتحصيل وتوزيع الريع يدوياً تبطئ المتابعة وتضعف التوثيق.',
      icon: FileSpreadsheet,
    },
  ];

  return (
    <SlideFrame slide={slide} speakerName={speaker}>
      <div className="grid h-full grid-cols-12 gap-6">
        {/* Left/Right Main Column: Problem Statement + 4 Challenges */}
        <div className="col-span-12 flex flex-col justify-between gap-4 lg:col-span-8">
          <div className="rounded-xl border border-[#C59B3B]/40 bg-[#FAF7F0] px-6 py-4">
            <div className="mb-1 text-xs font-semibold text-[#C59B3B]">المشكلة البحثية الرئيسية</div>
            <p className="font-[var(--font-display)] text-lg font-bold leading-relaxed text-[#0E4D36]">
              الاعتماد على الأساليب التقليدية والبيانات المتفرقة في حصر الممتلكات الوقفية وتوثيقها
              وإدارتها.
            </p>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-3.5 sm:grid-cols-2">
            {challenges.map((ch, idx) => {
              const Icon = ch.icon;
              return (
                <motion.div
                  key={ch.num}
                  initial={isPrintMode ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: isPrintMode ? 0 : idx * 0.12 }}
                  className="flex flex-col justify-between rounded-xl border border-[#0E4D36]/15 bg-white p-4"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0E4D36]/8 text-[#0E4D36]">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <span className="font-[var(--font-mono)] text-xs font-semibold text-[#C59B3B] tabular-nums">
                      {ch.num}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-[var(--font-display)] text-[15px] font-bold text-[#1A1D1B]">
                      {ch.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#525B55]">{ch.detail}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Visual Transformation Diagram: From Fragmentation to Integration Need */}
        <div className="col-span-12 flex flex-col justify-between rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] p-5 lg:col-span-4">
          <div className="text-center">
            <span className="text-xs font-semibold text-[#0E4D36]">التحول المنشود</span>
            <h3 className="mt-1 font-[var(--font-display)] text-base font-bold text-[#1A1D1B]">
              من التشتت إلى الترابط
            </h3>
          </div>

          <svg viewBox="0 0 280 280" className="my-2 w-full flex-1" aria-label="رسم الانتقال من التشتت إلى الترابط">
            {/* Scattered nodes top */}
            <g>
              <rect x="20" y="18" width="66" height="34" rx="6" fill="#FFFFFF" stroke="#C59B3B" strokeDasharray="3 2" />
              <text x="53" y="39" textAnchor="middle" fontSize="10" fill="#525B55">بصائر ورقية</text>

              <rect x="108" y="8" width="66" height="34" rx="6" fill="#FFFFFF" stroke="#C59B3B" strokeDasharray="3 2" />
              <text x="141" y="29" textAnchor="middle" fontSize="10" fill="#525B55">سجلات عقود</text>

              <rect x="194" y="22" width="66" height="34" rx="6" fill="#FFFFFF" stroke="#C59B3B" strokeDasharray="3 2" />
              <text x="227" y="43" textAnchor="middle" fontSize="10" fill="#525B55">مواقع متفرقة</text>

              <rect x="64" y="68" width="68" height="34" rx="6" fill="#FFFFFF" stroke="#C59B3B" strokeDasharray="3 2" />
              <text x="98" y="89" textAnchor="middle" fontSize="10" fill="#525B55">دفاتر مالية</text>

              <rect x="150" y="68" width="68" height="34" rx="6" fill="#FFFFFF" stroke="#C59B3B" strokeDasharray="3 2" />
              <text x="184" y="89" textAnchor="middle" fontSize="10" fill="#525B55">شروط الواقف</text>
            </g>

            {/* Converging lines */}
            <g stroke="#0E4D36" strokeWidth="1.4" strokeOpacity="0.55" fill="none">
              <path d="M53 52 Q90 128 140 164" />
              <path d="M141 42 L140 164" />
              <path d="M227 56 Q190 128 140 164" />
              <path d="M98 102 Q115 135 140 164" />
              <path d="M184 102 Q165 135 140 164" />
            </g>

            {/* Unified Core Hub */}
            <circle cx="140" cy="206" r="48" fill="#0E4D36" stroke="#DFC070" strokeWidth="2" />
            <text x="140" y="201" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FAF7F0">
              منظومة رقمية
            </text>
            <text x="140" y="219" textAnchor="middle" fontSize="11" fill="#DFC070">
              مترابطة وموحدة
            </text>
          </svg>

          <div className="flex items-center justify-center gap-2 text-xs text-[#525B55]">
            <Network className="h-4 w-4 text-[#0E4D36]" />
            <span>توحيد مرجعية الأصل الوقفي</span>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};
