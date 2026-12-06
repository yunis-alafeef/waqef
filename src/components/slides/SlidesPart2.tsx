import React from 'react';
import {
  BookOpen,
  Building,
  Coins,
  Compass,
  Cpu,
  FileArchive,
  FileCheck2,
  FolderKanban,
  Landmark,
  MapPinned,
  ScanText,
  Scale,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { SlideComponentProps } from './SlidesPart1';
import { SlideFrame } from './SlideFrame';
import { KeynoteReveal } from './MotionPrimitives';

/* SLIDE 03 — أهمية المشروع والأطراف المستفيدة (4 كيانات رئيسية) */
export const Slide03Importance: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[0]?.name || 'يونس العفيف';
  const step = isPrintMode ? 99 : visibleStep;

  const dimensions = [
    {
      title: 'الأهمية الإدارية',
      desc: 'تنظيم بيانات الممتلكات ومتابعتها ورفع كفاءة الحوكمة والإشراف المؤسسي.',
      icon: FolderKanban,
    },
    {
      title: 'الأهمية الوثائقية',
      desc: 'حفظ الوثائق والبصائر من التلف والضياع وتسهيل استرجاعها بالبحث النصي وبصمة SHA-256.',
      icon: FileArchive,
    },
    {
      title: 'الأهمية الجغرافية',
      desc: 'دعم تحديد مواقع الممتلكات وحدودها ومساحاتها بدقة مكانية واضحة عبر المضلعات.',
      icon: MapPinned,
    },
    {
      title: 'الأهمية المالية',
      desc: 'تنظيم العقود والإيرادات والمستحقات وصرف الغلة وفق مصارف وشروط الواقفين.',
      icon: Wallet,
    },
  ];

  const beneficiaries = [
    {
      name: 'موظف إدارة الأوقاف',
      role: 'الحصر الجغرافي، الأرشفة، إدارة الصلاحيات، وسجلات التدقيق',
      icon: Landmark,
    },
    {
      name: 'الناظر أو الوكيل',
      role: 'تحديث الأوقاف واعتماد العقود وشروط التوزيع والصرف المالي',
      icon: Scale,
    },
    {
      name: 'المستأجر',
      role: 'طلبات الاستئجار، استعراض العقود، وسداد الإيجارات والفواتير',
      icon: Building,
    },
    {
      name: 'المستفيد',
      role: 'متابعة الاستحقاقات، الحوالات، وحالة الطلبات الإلكترونية',
      icon: BookOpen,
    },
  ];

  return (
    <SlideFrame slide={slide} speakerName={speaker} hideStaticChrome={hideStaticChrome}>
      <div className="grid h-full grid-cols-12 gap-7">
        <div className="col-span-7 flex flex-col justify-between">
          <div className="mb-3 text-sm font-semibold text-[#C59B3B]">
            الأهمية العلمية والعملية للمشروع
          </div>
          <div className="grid flex-1 grid-cols-2 gap-4">
            {dimensions.map((dim, idx) => {
              const Icon = dim.icon;
              return (
                <KeynoteReveal
                  key={dim.title}
                  show={step >= Math.floor(idx / 2) + 1}
                  isPrintMode={isPrintMode}
                  delay={0.04 + (idx % 2) * 0.06}
                  className="flex flex-col justify-between rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0E4D36] text-[#FAF7F0]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-[var(--font-mono)] text-sm text-[#C59B3B] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="mt-4">
                    <h3 className="font-[var(--font-display)] text-lg font-bold text-[#1A1D1B]">
                      {dim.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#525B55]">{dim.desc}</p>
                  </div>
                </KeynoteReveal>
              );
            })}
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-between rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] p-6">
          <div className="mb-4 flex items-center justify-between border-b border-[#0E4D36]/12 pb-3">
            <div>
              <div className="text-xs font-semibold text-[#C59B3B]">الأطراف المستفيدة المعتمدة</div>
              <h3 className="font-[var(--font-display)] text-lg font-bold text-[#0E4D36]">
                الكيانات الأربع المرتبطة بالمنصة
              </h3>
            </div>
            <span className="rounded-md bg-[#0E4D36]/10 px-2.5 py-1 text-xs font-semibold text-[#0E4D36] tabular-nums">
              4 كيانات رئيسية
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-3.5">
            {beneficiaries.map((b, idx) => {
              const Icon = b.icon;
              return (
                <KeynoteReveal
                  key={b.name}
                  show={step >= (idx < 2 ? 3 : 4)}
                  isPrintMode={isPrintMode}
                  delay={0.04 + (idx % 2) * 0.06}
                  className="flex items-center gap-4 rounded-xl border border-[#0E4D36]/12 bg-white px-4 py-4 shadow-xs"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0E4D36]/10 text-[#0E4D36]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-[var(--font-display)] text-base font-bold text-[#1A1D1B]">
                      {b.name}
                    </div>
                    <div className="mt-0.5 text-xs leading-relaxed text-[#525B55]">{b.role}</div>
                  </div>
                  <span className="font-[var(--font-mono)] text-xs font-semibold text-[#C59B3B] tabular-nums">
                    0{idx + 1}
                  </span>
                </KeynoteReveal>
              );
            })}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
});
Slide03Importance.displayName = 'Slide03Importance';

/* SLIDE 04 — أهداف المشروع ونطاقه (النطاق الوظيفي 7 عمليات) */
export const Slide04Objectives: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  assets,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[1]?.name || 'محمد السنباني';
  const step = isPrintMode ? 99 : visibleStep;

  const objectives = [
    {
      num: '01',
      title: 'حصر وتوثيق الممتلكات الوقفية والموروثة',
      desc: 'بناء سجل رقمي موحد للأصول الوقفية وخصائصها وبياناتها التأسيسية.',
      icon: FileCheck2,
    },
    {
      num: '02',
      title: 'أرشفة الوثائق والبصائر باستخدام OCR',
      desc: 'تحويل الوثائق المصورة إلى سجلات رقمية قابلة للبحث بعد التدقيق البشري.',
      icon: ScanText,
    },
    {
      num: '03',
      title: 'ربط الوثائق بالإسقاط المكاني باستخدام GIS',
      desc: 'توثيق المواقع والحدود الجغرافية للأصول وربطها مباشرة بملفاتها الوثائقية.',
      icon: Compass,
    },
    {
      num: '04',
      title: 'أتمتة إدارة العقود والتحصيل وتوزيع العوائد',
      desc: 'متابعة الإيجارات والمستحقات المالية وصرف الريع وفق شروط الواقفين.',
      icon: Wallet,
    },
  ];

  const functionalScope = [
    'الحسابات والصلاحيات',
    'الأوقاف والحصر الجغرافي',
    'الوثائق والأرشفة بـ OCR',
    'شروط الواقفين والمستفيدون',
    'العقود والإيجارات',
    'المعاملات المالية والتحصيل',
    'الخدمات الإلكترونية والطلبات',
  ];

  return (
    <SlideFrame slide={slide} speakerName={speaker} hideStaticChrome={hideStaticChrome}>
      <div className="flex h-full flex-col justify-between gap-5">
        <KeynoteReveal
          show={step >= 1}
          isPrintMode={isPrintMode}
          className="rounded-xl border border-[#0E4D36]/20 bg-[#0E4D36] px-7 py-4 text-[#FAF7F0]"
        >
          <div className="text-xs font-semibold text-[#DFC070]">الهدف العام للمشروع</div>
          <p className="mt-1 font-[var(--font-display)] text-xl font-bold">
            تصميم منظومة رقمية متكاملة توحّد حصر الممتلكات الوقفية وأرشفة وثائقها وإسقاطها
            المكاني وإدارة عقودها وعوائدها وخدماتها الإلكترونية في نموذج تطبيقي لمحافظة إب.
          </p>
        </KeynoteReveal>

        <div className="grid grid-cols-2 gap-4">
          {objectives.map((obj, idx) => {
            const Icon = obj.icon;
            return (
              <KeynoteReveal
                key={obj.num}
                show={step >= (idx < 2 ? 2 : 3)}
                isPrintMode={isPrintMode}
                delay={0.04 + (idx % 2) * 0.06}
                className="flex items-start gap-4 rounded-xl border border-[#0E4D36]/15 bg-white p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0E4D36] text-[#DFC070]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-[var(--font-mono)] text-xs font-semibold text-[#C59B3B] tabular-nums">
                      {obj.num}
                    </span>
                    <h3 className="font-[var(--font-display)] text-base font-bold text-[#1A1D1B]">
                      {obj.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#525B55]">{obj.desc}</p>
                </div>
              </KeynoteReveal>
            );
          })}
        </div>

        <KeynoteReveal
          show={step >= 4}
          isPrintMode={isPrintMode}
          direction="up"
          className="grid grid-cols-12 gap-5"
        >
          <div className="col-span-4 flex items-center gap-4 rounded-xl border border-[#C59B3B]/40 bg-white p-4">
            {assets.ibbPhoto?.dataUrl && (
              <img
                src={assets.ibbPhoto.dataUrl}
                alt="محافظة إب"
                referrerPolicy="no-referrer"
                className="h-16 w-24 shrink-0 rounded-lg object-cover"
              />
            )}
            <div>
              <div className="text-xs font-semibold text-[#C59B3B]">النطاق الجغرافي</div>
              <div className="mt-1 font-[var(--font-display)] text-lg font-bold text-[#0E4D36]">
                محافظة إب كنموذج للدراسة
              </div>
            </div>
          </div>

          <div className="col-span-8 rounded-xl border border-[#0E4D36]/15 bg-white p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#C59B3B]">النطاق الوظيفي المعتمد</span>
              <span className="font-[var(--font-mono)] text-xs font-semibold text-[#0E4D36]">
                7 عمليات متكاملة
              </span>
            </div>
            <div className="grid grid-cols-4 gap-x-3 gap-y-2 text-xs font-medium text-[#1A1D1B]">
              {functionalScope.map((item, i) => (
                <div
                  key={item}
                  className={`flex items-center gap-1.5 ${i === 6 ? 'col-span-2' : ''}`}
                >
                  <span className="font-[var(--font-mono)] text-xs font-bold text-[#0E4D36] tabular-nums">
                    0{i + 1}
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </KeynoteReveal>
      </div>
    </SlideFrame>
  );
});
Slide04Objectives.displayName = 'Slide04Objectives';

/* SLIDE 05 — دراسة الجدوى والعائد المتوقع (الجداول 2.1 و 2.2) */
export const Slide05Feasibility: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[1]?.name || 'محمد السنباني';
  const step = isPrintMode ? 99 : visibleStep;

  const techPoints = [
    { label: 'الواجهات الأمامية', val: 'React.js · Next.js · Tailwind CSS' },
    { label: 'الخادم ومنطق الأعمال', val: 'Node.js · Express.js (Clean Arch)' },
    { label: 'التخزين والمكانية', val: 'PostgreSQL + PostGIS (WGS84)' },
    { label: 'الجدوى التشغيلية', val: 'واجهات عربية لـ 4 أدوار بصلاحيات RBAC' },
  ];

  const costBreakdown = [
    { item: 'بيئة التطوير والأطر مفتوحة المصدر', cost: '$0' },
    { item: 'الاستضافة السحابية وقاعدة البيانات (سنة)', cost: '$600' },
    { item: 'واجهات برمجة الخرائط وخدمات OCR', cost: '$300' },
    { item: 'شهادات الأمان (SSL) واختبارات الحماية', cost: '$200' },
  ];

  const expectedReturns = [
    { metric: '+35%', title: 'نمو التحصيل الوقفي', desc: 'متابعة آلية للفواتير وتنبيه المتأخرات' },
    { metric: '-70%', title: 'خفض التكاليف الإدارية', desc: 'الاستغناء التدريجي عن السجلات الورقية' },
    { metric: 'دقائق', title: 'تقليص زمن المعاملة', desc: 'بدلاً من أسابيع البحث في الأرشيف الورقي' },
    { metric: '100%', title: 'حفظ البصائر والحدود', desc: 'بصمة SHA-256 ومنع التداخل في PostGIS' },
  ];

  return (
    <SlideFrame slide={slide} speakerName={speaker} hideStaticChrome={hideStaticChrome}>
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="grid flex-1 grid-cols-12 gap-5">
          {/* Technical & Operational Feasibility */}
          <KeynoteReveal
            show={step >= 1}
            isPrintMode={isPrintMode}
            direction="right"
            className="col-span-4 flex flex-col justify-between rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] p-5"
          >
            <div>
              <div className="mb-3 flex items-center justify-between border-b border-[#0E4D36]/12 pb-2.5">
                <div>
                  <div className="text-xs font-semibold text-[#C59B3B]">المحور الأول</div>
                  <h3 className="font-[var(--font-display)] text-lg font-bold text-[#0E4D36]">
                    الجدوى الفنية والتشغيلية
                  </h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0E4D36] text-[#DFC070]">
                  <Cpu className="h-5 w-5" />
                </div>
              </div>

              <div className="space-y-3">
                {techPoints.map((pt, idx) => (
                  <div
                    key={pt.label}
                    className="rounded-lg border border-[#0E4D36]/12 bg-white px-4 py-3"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-[#C59B3B]">
                      <span>{pt.label}</span>
                      <span className="font-[var(--font-mono)] tabular-nums">0{idx + 1}</span>
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#1A1D1B]">{pt.val}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 rounded-lg bg-[#0E4D36]/8 px-3.5 py-2.5 text-xs font-medium text-[#0E4D36]">
              تقنيات قياسية ناضجة تضمن استدامة التشغيل وتقليل مخاطر التطوير.
            </div>
          </KeynoteReveal>

          {/* Economic Cost Table 2.1 */}
          <KeynoteReveal
            show={step >= 2}
            isPrintMode={isPrintMode}
            direction="up"
            className="col-span-4 flex flex-col justify-between rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] p-5"
          >
            <div>
              <div className="mb-3 flex items-center justify-between border-b border-[#0E4D36]/12 pb-2.5">
                <div>
                  <div className="text-xs font-semibold text-[#C59B3B]">جدول (2.1) — التقدير المالي</div>
                  <h3 className="font-[var(--font-display)] text-lg font-bold text-[#0E4D36]">
                    التكلفة التأسيسية للمنصة
                  </h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0E4D36] text-[#DFC070]">
                  <Coins className="h-5 w-5" />
                </div>
              </div>

              <div className="space-y-2.5">
                {costBreakdown.map((row) => (
                  <div
                    key={row.item}
                    className="flex items-center justify-between gap-3 rounded-lg border border-[#0E4D36]/12 bg-white px-4 py-3"
                  >
                    <span className="text-xs font-medium leading-snug text-[#1A1D1B]">
                      {row.item}
                    </span>
                    <span
                      dir="ltr"
                      className="shrink-0 font-[var(--font-mono)] text-sm font-bold text-[#0E4D36] tabular-nums"
                    >
                      {row.cost}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-xl border border-[#C59B3B]/45 bg-white px-4 py-3 shadow-xs">
              <span className="text-xs font-bold text-[#525B55]">إجمالي التكلفة التأسيسية</span>
              <span
                dir="ltr"
                className="font-[var(--font-mono)] text-2xl font-extrabold text-[#0E4D36] tabular-nums"
              >
                $1,100
              </span>
            </div>
          </KeynoteReveal>

          {/* Expected Return Table 2.2 */}
          <KeynoteReveal
            show={step >= 3}
            isPrintMode={isPrintMode}
            direction="left"
            className="col-span-4 flex flex-col justify-between rounded-xl border border-[#C59B3B]/45 bg-[#0E4D36] p-5 text-[#FAF7F0]"
          >
            <div>
              <div className="mb-3 flex items-center justify-between border-b border-[#DFC070]/25 pb-2.5">
                <div>
                  <div className="text-xs font-semibold text-[#DFC070]">جدول (2.2) — الأثر المؤسسي</div>
                  <h3 className="font-[var(--font-display)] text-lg font-bold">
                    العوائد والمكاسب المتوقعة
                  </h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#083323] text-[#DFC070]">
                  <TrendingUp className="h-5 w-5" />
                </div>
              </div>

              <div className="space-y-2.5">
                {expectedReturns.map((ret) => (
                  <div
                    key={ret.title}
                    className="flex items-center gap-3.5 rounded-lg border border-[#DFC070]/25 bg-[#083323]/65 px-4 py-2.5"
                  >
                    <div
                      dir="ltr"
                      className="w-16 shrink-0 text-center font-[var(--font-mono)] text-base font-extrabold text-[#DFC070] tabular-nums"
                    >
                      {ret.metric}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-[var(--font-display)] text-sm font-bold text-[#FAF7F0]">
                        {ret.title}
                      </div>
                      <div className="text-xs text-[#FAF7F0]/75">{ret.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 rounded-lg border border-[#DFC070]/30 bg-[#083323]/75 px-3.5 py-2.5 text-xs font-medium text-[#DFC070]">
              تبرير اقتصادي قوي يغطي التكلفة الأولية مع أول دورة تحصيل منظمة.
            </div>
          </KeynoteReveal>
        </div>

        <KeynoteReveal
          show={step >= 4}
          isPrintMode={isPrintMode}
          direction="scale"
          className="flex items-center justify-between rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] px-6 py-3 text-sm text-[#1A1D1B]"
        >
          <span className="font-bold text-[#0E4D36]">خلاصة الجدوى (الفصل الثاني):</span>
          <span>
            الاعتماد على حزمة برمجية مفتوحة المصدر يخفض التكلفة التأسيسية إلى{' '}
            <strong className="font-[var(--font-mono)] text-[#0E4D36]" dir="ltr">
              $1,100
            </strong>{' '}
            ويعظم العائد التنظيمي والمالي لوقف محافظة إب.
          </span>
        </KeynoteReveal>
      </div>
    </SlideFrame>
  );
});
Slide05Feasibility.displayName = 'Slide05Feasibility';

/* SLIDE 06 — الخلفية النظرية والدراسات السابقة */
export const Slide06Literature: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  assets,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[1]?.name || 'محمد السنباني';
  const step = isPrintMode ? 99 : visibleStep;

  const concepts = [
    'الوقف (قانون رقم 23 لسنة 1992)',
    'الحصر والتوثيق العقاري',
    'الأرشفة الرقمية (OCR / SHA-256)',
    'الإدارة الرقمية والأتمتة المؤسسية',
    'نظم المعلومات الجغرافية (GIS)',
  ];

  return (
    <SlideFrame slide={slide} speakerName={speaker} hideStaticChrome={hideStaticChrome}>
      <div className="flex h-full flex-col justify-between gap-4">
        <KeynoteReveal
          show={step >= 1}
          isPrintMode={isPrintMode}
          className="rounded-xl border border-[#0E4D36]/15 bg-white p-4"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold text-[#C59B3B]">
              المفاهيم الأساسية المستند إليها المشروع (الفصل الأول)
            </span>
            {assets.previousStudiesPhoto?.dataUrl && (
              <span className="text-xs text-[#525B55]">مدعم بوثيقة مرجعية مرفقة</span>
            )}
          </div>
          <div className="grid grid-cols-5 gap-3">
            {concepts.map((c, idx) => (
              <div
                key={c}
                className="flex items-center gap-2 rounded-lg border border-[#0E4D36]/15 bg-[#FAF7F0] px-3 py-2.5 text-xs font-semibold text-[#0E4D36]"
              >
                <span className="font-[var(--font-mono)] text-xs text-[#C59B3B] tabular-nums">
                  0{idx + 1}
                </span>
                <span>{c}</span>
              </div>
            ))}
          </div>
        </KeynoteReveal>

        <div className="grid flex-1 grid-cols-3 gap-4">
          {metadata.previousStudies.map((study, idx) => (
            <KeynoteReveal
              key={study.id}
              show={step >= idx + 2}
              isPrintMode={isPrintMode}
              direction="up"
              className="flex flex-col justify-between rounded-xl border border-[#0E4D36]/15 bg-white p-5 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#525B55]">
                  <span>{study.domain}</span>
                  <span className="font-[var(--font-mono)] text-[#C59B3B] tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-2 font-[var(--font-display)] text-base font-bold text-[#1A1D1B]">
                  {study.title}
                </h3>
                <div className="mt-1 text-xs font-medium text-[#0E4D36]">{study.authorAndYear}</div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#525B55]">{study.findings}</p>
              </div>
              <div className="mt-3 border-t border-[#0E4D36]/10 pt-2.5 text-xs text-[#1A1D1B]">
                <span className="font-semibold text-[#0E4D36]">وجه الاستفادة: </span>
                {study.benefitToProject}
              </div>
            </KeynoteReveal>
          ))}
        </div>

        <KeynoteReveal
          show={step >= 4}
          isPrintMode={isPrintMode}
          direction="scale"
          className="grid grid-cols-2 gap-4 rounded-xl border border-[#C59B3B]/40 bg-[#0E4D36] p-4 text-[#FAF7F0]"
        >
          <div className="border-l border-[#DFC070]/25 pl-4">
            <div className="text-xs font-semibold text-[#DFC070]">ما الذي يستفيد منه المشروع؟</div>
            <p className="mt-1 text-xs leading-relaxed text-[#FAF7F0]/90">
              منهجيات الأرشفة الرقمية وفهرسة الوثائق، ومبادئ توظيف GIS في تمثيل العقارات مكانياً.
            </p>
          </div>
          <div>
            <div className="text-xs font-semibold text-[#DFC070]">الإضافة العلمية المقترحة</div>
            <p className="mt-1 text-xs leading-relaxed text-[#FAF7F0]/90">
              توحيد الأرشفة بـ OCR وبصمة SHA-256 والتمثيل المكاني بـ PostGIS مع إدارة العقود
              وتنفيذ شروط الواقفين والخدمات الإلكترونية في منصة واحدة لنموذج إب.
            </p>
          </div>
        </KeynoteReveal>
      </div>
    </SlideFrame>
  );
});
Slide06Literature.displayName = 'Slide06Literature';
