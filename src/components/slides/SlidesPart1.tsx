import React from 'react';
import { motion } from 'motion/react';
import {
  Building2,
  Coins,
  FileSpreadsheet,
  FileText,
  MapPin,
  Network,
  Play,
  ScrollText,
  SearchX,
  ShieldAlert,
  Unlink,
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
import { EASE_OUT_LUX, KeynoteArrowRTL, KeynoteReveal } from './MotionPrimitives';

export interface SlideComponentProps {
  slide: SlideDefinition;
  metadata: ProjectMetadata;
  assets: Partial<Record<AssetSlotKey, StoredAsset>>;
  visibleStep?: number;
  isPrintMode?: boolean;
  hideStaticChrome?: boolean;
  onReplayOpening?: () => void;
}

/* SLIDE 01 — الغلاف الرسمي */
export const Slide01Cover: React.FC<SlideComponentProps> = React.memo(({
  metadata,
  assets,
  visibleStep = 99,
  isPrintMode,
  onReplayOpening,
}) => {
  const step = isPrintMode ? 99 : visibleStep;

  const logos = [
    { asset: assets.universityLogo, label: 'شعار الجامعة' },
    { asset: assets.collegeLogo, label: 'شعار الكلية' },
    { asset: assets.departmentLogo, label: 'شعار القسم' },
    { asset: assets.projectLogo, label: 'شعار المشروع' },
    { asset: assets.awqafLogo, label: 'شعار الهيئة العامة للأوقاف' },
  ].filter((item) => Boolean(item.asset?.dataUrl));

  return (
    <div className="relative flex h-[810px] w-[1440px] flex-col justify-between overflow-hidden bg-[#0E4D36] px-14 py-10 text-[#FAF7F0]">
      <IslamicGeometricLattice variant="dark" opacity={0.08} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[520px] w-[520px] rounded-full opacity-25"
        style={{ background: 'radial-gradient(circle, #C59B3B 0%, transparent 70%)' }}
      />

      <div className="pointer-events-none absolute inset-5 rounded-xl border border-[#DFC070]/30" />

      {/* Top Institutional Row (Step 1) */}
      <KeynoteReveal
        show={step >= 1}
        isPrintMode={isPrintMode}
        className="relative z-10 flex items-center justify-between gap-6 border-b border-[#DFC070]/25 pb-4"
      >
        <div className="flex items-center gap-3 text-base text-[#DFC070]">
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
              className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg border border-[#DFC070]/35 bg-white/95 p-1"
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
              className="no-print inline-flex items-center gap-1.5 rounded-md border border-[#DFC070]/40 bg-[#083323]/60 px-3.5 py-2 text-xs font-medium text-[#DFC070] transition-colors hover:bg-[#DFC070] hover:text-[#083323]"
            >
              <Play className="h-3.5 w-3.5" />
              <span>الافتتاحية السينمائية</span>
            </button>
          )}
        </div>
      </KeynoteReveal>

      {/* Center Hero Composition */}
      <div className="relative z-10 grid flex-1 grid-cols-12 items-center gap-10 py-4">
        <div className="col-span-7 flex flex-col justify-center">
          {/* Title, Gold Line, and Subtitle appear immediately in Step 1 */}
          <KeynoteReveal show={step >= 1} isPrintMode={isPrintMode} delay={0.04}>
            <div className="mb-3 flex items-center gap-3 text-base font-semibold text-[#DFC070]">
              <span>{metadata.defenseType}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{metadata.academicYear}</span>
            </div>

            <h1 className="font-[var(--font-display)] text-[44px] leading-[1.4] font-extrabold text-[#FAF7F0]">
              {metadata.projectTitle}
            </h1>

            <div className="mt-5 h-[2px] w-36 bg-gradient-to-l from-[#DFC070] to-transparent" />

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#FAF7F0]/85">
              دراسة وتصميم منظومة رقمية متكاملة لحصر الممتلكات الوقفية وأرشفة وثائقها وربطها
              مكانياً بإدارة العقود والعوائد وفق شروط الواقفين.
            </p>
          </KeynoteReveal>

          {/* Team & Supervisor Grid (Step 2) */}
          <KeynoteReveal
            show={step >= 2}
            isPrintMode={isPrintMode}
            className="mt-8 grid grid-cols-12 gap-5 rounded-xl border border-[#DFC070]/25 bg-[#083323]/55 p-5"
          >
            <div className="col-span-8">
              <div className="mb-2.5 text-xs font-semibold text-[#DFC070]">إعداد الطلاب</div>
              <div className="grid grid-cols-3 gap-x-4 gap-y-2 text-sm text-[#FAF7F0]">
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

            <div className="col-span-4 border-r border-[#DFC070]/20 pr-5">
              <div className="mb-2 text-xs font-semibold text-[#DFC070]">المشرف الأكاديمي</div>
              <div className="text-sm leading-relaxed font-semibold text-[#FAF7F0]">
                {metadata.supervisorName}
              </div>
            </div>
          </KeynoteReveal>
        </div>

        {/* Visual Composition: 3D Yemen Map (Step 3) + Partial Historical Document (Step 4) */}
        <div className="relative col-span-5 flex h-[380px] items-center justify-center">
          <KeynoteReveal
            show={step >= 3}
            isPrintMode={isPrintMode}
            className="h-full w-full"
          >
            <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#DFC070]/35 bg-[#083323]/70 p-3 shadow-2xl">
              <SlideAssetImage
                asset={assets.ibbPhoto ?? assets.mapPhoto}
                alt="خريطة اليمن وإبراز محافظة إب"
                fallback={<YemenIbbMap3D variant="dark" />}
                className="h-full w-full rounded-xl"
                imgClassName="h-full w-full rounded-xl object-cover"
              />
            </div>
          </KeynoteReveal>

          <KeynoteReveal
            show={step >= 4}
            isPrintMode={isPrintMode}
            className="absolute -right-5 -bottom-5 h-40 w-52 overflow-hidden rounded-xl border border-[#DFC070]/60 bg-[#FAF7F0] p-1.5 shadow-2xl"
          >
            <SlideAssetImage
              asset={assets.waqfDocument}
              alt="وثيقة وقفية تاريخية"
              fallback={<HistoricalWaqfDocumentSVG />}
              className="h-full w-full rounded-lg"
            />
          </KeynoteReveal>
        </div>
      </div>

      {/* Bottom Academic Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#DFC070]/20 pt-3 text-sm text-[#DFC070]/85">
        <span>العرض المعتمد: الفصول الثلاثة الأولى من وثيقة المشروع</span>
        <span className="font-[var(--font-mono)] tabular-nums">01 / 15</span>
      </div>
    </div>
  );
});
Slide01Cover.displayName = 'Slide01Cover';

/* SLIDE 02 — افتتاحية قوية: لماذا هذا المشروع؟ */
export const Slide02Story: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  assets,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[0]?.name || 'الطالب الأول';
  const step = isPrintMode ? 99 : visibleStep;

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
    <SlideFrame slide={slide} speakerName={speaker} hideStaticChrome={hideStaticChrome}>
      <div className="flex h-full flex-col justify-between gap-6">
        <KeynoteReveal
          show={step >= 1}
          isPrintMode={isPrintMode}
          className="grid grid-cols-12 items-center gap-8"
        >
          <div className="col-span-7 space-y-3">
            <div className="text-sm font-semibold text-[#C59B3B]">
              قصة بصرية: مثال توضيحي لعقار وقفي افتراضي في محافظة إب
            </div>
            <p className="text-lg leading-relaxed text-[#1A1D1B]">
              يمتلك الأصل الوقفي الواحد دورة حياة متصلة تبدأ من وثيقة الإنشاء وتنتهي بصرف الريع
              لمستحقيه، إلا أن هذه الحلقات الخمس غالباً ما تكون موزعة بين ملفات ومكاتب منفصلة.
            </p>
          </div>

          <div className="col-span-5 grid grid-cols-2 gap-4">
            <div className="h-36 overflow-hidden rounded-xl border border-[#0E4D36]/15 bg-white p-1.5 shadow-sm">
              <SlideAssetImage
                asset={assets.waqfDocument}
                alt="وثيقة وقفية افتراضية"
                fallback={<HistoricalWaqfDocumentSVG />}
                className="h-full w-full rounded-lg"
              />
            </div>
            <div className="h-36 overflow-hidden rounded-xl border border-[#0E4D36]/15 bg-white p-1.5 shadow-sm">
              <SlideAssetImage
                asset={assets.propertyPhoto}
                alt="عقار وقفي افتراضي"
                fallback={<YemeniPropertyArchSVG />}
                className="h-full w-full rounded-lg"
              />
            </div>
          </div>
        </KeynoteReveal>

        {/* 5-Stage Sequential Chain with Silky Animated Arrows */}
        <div className="relative flex items-stretch gap-1.5">
          {storySteps.map((item, index) => {
            const Icon = item.icon;
            const isCardVisible = step >= index + 1;
            const isArrowVisible = step >= index + 2;
            return (
              <React.Fragment key={item.title}>
                <KeynoteReveal
                  show={isCardVisible}
                  isPrintMode={isPrintMode}
                  delay={index === 0 ? 0.04 : 0.06}
                  className="flex flex-1"
                >
                  <div className="flex w-full flex-col justify-between rounded-xl border border-[#0E4D36]/25 bg-white p-5 shadow-sm">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0E4D36]/10 text-[#0E4D36]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-[var(--font-mono)] text-sm font-bold text-[#C59B3B] tabular-nums">
                        0{index + 1}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-[var(--font-display)] text-base font-bold text-[#1A1D1B]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#525B55]">{item.desc}</p>
                    </div>
                  </div>
                </KeynoteReveal>

                {index < storySteps.length - 1 && (
                  <KeynoteArrowRTL
                    show={isArrowVisible}
                    isPrintMode={isPrintMode}
                    size="md"
                    delay={0.04}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Concluding Central Question (Step 6) */}
        <KeynoteReveal
          show={step >= 6}
          isPrintMode={isPrintMode}
          className="flex items-center justify-between gap-6 rounded-xl border border-[#C59B3B]/45 bg-[#0E4D36] px-8 py-5 text-[#FAF7F0]"
        >
          <span className="shrink-0 text-sm font-semibold text-[#DFC070]">السؤال المحوري</span>
          <p className="font-[var(--font-display)] text-2xl font-bold">
            «كيف يمكن الوصول إلى جميع المعلومات المرتبطة بهذا الأصل الوقفي من مكان واحد؟»
          </p>
        </KeynoteReveal>
      </div>
    </SlideFrame>
  );
});
Slide02Story.displayName = 'Slide02Story';

/* SLIDE 03 — المشكلة البحثية */
export const Slide03Problem: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[0]?.name || 'الطالب الأول';
  const step = isPrintMode ? 99 : visibleStep;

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
    <SlideFrame slide={slide} speakerName={speaker} hideStaticChrome={hideStaticChrome}>
      <div className="grid h-full grid-cols-12 gap-7">
        <div className="col-span-8 flex flex-col justify-between gap-4">
          <KeynoteReveal
            show={step >= 1}
            isPrintMode={isPrintMode}
            className="rounded-xl border border-[#C59B3B]/40 bg-[#FAF7F0] px-6 py-4"
          >
            <div className="mb-1 text-xs font-semibold text-[#C59B3B]">المشكلة البحثية الرئيسية</div>
            <p className="font-[var(--font-display)] text-xl font-bold leading-relaxed text-[#0E4D36]">
              الاعتماد على الأساليب التقليدية والبيانات المتفرقة في حصر الممتلكات الوقفية وتوثيقها
              وإدارتها.
            </p>
          </KeynoteReveal>

          <div className="grid flex-1 grid-cols-2 gap-4">
            {challenges.map((ch, idx) => {
              const Icon = ch.icon;
              return (
                <KeynoteReveal
                  key={ch.num}
                  show={step >= idx + 2}
                  isPrintMode={isPrintMode}
                  delay={0.04}
                  className="flex flex-col justify-start gap-4 rounded-xl border border-[#0E4D36]/15 bg-white p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0E4D36]/8 text-[#0E4D36]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-[var(--font-mono)] text-sm font-semibold text-[#C59B3B] tabular-nums">
                      {ch.num}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-[var(--font-display)] text-base font-bold text-[#1A1D1B]">
                      {ch.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#525B55]">{ch.detail}</p>
                  </div>
                </KeynoteReveal>
              );
            })}
          </div>
        </div>

        {/* Visual Transformation Diagram */}
        <KeynoteReveal
          show={step >= 5}
          isPrintMode={isPrintMode}
          className="col-span-4 flex flex-col justify-between rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] p-6"
        >
          <div className="text-center">
            <span className="text-xs font-semibold text-[#0E4D36]">التحول المنشود</span>
            <h3 className="mt-1 font-[var(--font-display)] text-lg font-bold text-[#1A1D1B]">
              من التشتت إلى الترابط
            </h3>
          </div>

          <svg
            viewBox="0 0 280 290"
            className="my-2 w-full flex-1"
            aria-label="رسم الانتقال من التشتت إلى الترابط"
          >
            {/* Connector paths rendered behind the boxes so they never overlap labels */}
            {[
              'M48 54 C40 118, 72 148, 114 174',
              'M140 44 L140 162',
              'M232 56 C240 118, 208 148, 166 174',
              'M90 112 Q108 142 128 166',
              'M190 112 Q172 142 152 166',
            ].map((d, i) => (
              <motion.path
                key={d}
                d={d}
                stroke="#0E4D36"
                strokeWidth="1.7"
                strokeOpacity="0.7"
                fill="none"
                initial={isPrintMode ? false : { pathLength: 0, opacity: 0 }}
                animate={step >= 5 ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                transition={{ duration: 0.6, delay: isPrintMode ? 0 : i * 0.06, ease: EASE_OUT_LUX }}
              />
            ))}

            <g>
              <rect x="12" y="18" width="72" height="36" rx="6" fill="#FFFFFF" stroke="#C59B3B" strokeDasharray="3 2" />
              <text x="48" y="40" textAnchor="middle" fontSize="11" fill="#525B55">بصائر ورقية</text>

              <rect x="104" y="8" width="72" height="36" rx="6" fill="#FFFFFF" stroke="#C59B3B" strokeDasharray="3 2" />
              <text x="140" y="30" textAnchor="middle" fontSize="11" fill="#525B55">سجلات عقود</text>

              <rect x="196" y="20" width="72" height="36" rx="6" fill="#FFFFFF" stroke="#C59B3B" strokeDasharray="3 2" />
              <text x="232" y="42" textAnchor="middle" fontSize="11" fill="#525B55">مواقع متفرقة</text>

              <rect x="52" y="76" width="76" height="36" rx="6" fill="#FFFFFF" stroke="#C59B3B" strokeDasharray="3 2" />
              <text x="90" y="98" textAnchor="middle" fontSize="11" fill="#525B55">دفاتر مالية</text>

              <rect x="152" y="76" width="76" height="36" rx="6" fill="#FFFFFF" stroke="#C59B3B" strokeDasharray="3 2" />
              <text x="190" y="98" textAnchor="middle" fontSize="11" fill="#525B55">شروط الواقف</text>
            </g>

            <circle cx="140" cy="214" r="52" fill="#0E4D36" stroke="#DFC070" strokeWidth="2.2" />
            <text x="140" y="208" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FAF7F0">
              منظومة رقمية
            </text>
            <text x="140" y="228" textAnchor="middle" fontSize="12" fill="#DFC070">
              مترابطة وموحدة
            </text>
          </svg>

          <div className="flex items-center justify-center gap-2 text-xs text-[#525B55]">
            <Network className="h-4 w-4 text-[#0E4D36]" />
            <span>توحيد مرجعية الأصل الوقفي</span>
          </div>
        </KeynoteReveal>
      </div>
    </SlideFrame>
  );
});
Slide03Problem.displayName = 'Slide03Problem';
