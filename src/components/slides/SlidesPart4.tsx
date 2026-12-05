import React from 'react';
import {
  CheckCircle2,
  Database,
  FileSearch,
  Layers,
  Lock,
  MapPin,
  ScanText,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { SlideComponentProps } from './SlidesPart1';
import { SlideFrame } from './SlideFrame';
import {
  HistoricalWaqfDocumentSVG,
  IbbParcelMapSVG,
  SlideAssetImage,
  YemenIbbMap3D,
} from '../visuals/IslamicMotifs';
import { KeynoteArrowRTL, KeynoteReveal } from './MotionPrimitives';

/* SLIDE 10 — مستخدمو النظام والمتطلبات */
export const Slide10Requirements: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[3]?.name || 'الطالب الرابع';
  const step = isPrintMode ? 99 : visibleStep;

  const roles = [
    { role: 'مدير النظام / الجهة المشرفة', perm: 'إدارة الصلاحيات، الاعتماد النهائي، الرقابة والتقارير' },
    { role: 'الناظر / المتولي', perm: 'متابعة الأصول الوقفية والعقود وشروط الواقفين' },
    { role: 'الموظف الميداني / الأرشيف', perm: 'رفع الوثائق، المراجعة البشرية، التحديث المكاني' },
    { role: 'المستأجر', perm: 'استعراض العقود، سداد المستحقات، تقديم الطلبات' },
    { role: 'المستفيد', perm: 'متابعة الاستحقاقات والمصارف المخصصة وفق الشروط' },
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
          <div className="mb-3 border-b border-[#0E4D36]/12 pb-2.5">
            <div className="text-xs font-semibold text-[#C59B3B]">مستخدمو النظام</div>
            <h3 className="font-[var(--font-display)] text-lg font-bold text-[#0E4D36]">
              الأدوار والصلاحيات الأساسية
            </h3>
          </div>
          <div className="flex flex-1 flex-col justify-between gap-2.5">
            {roles.map((r) => (
              <div
                key={r.role}
                className="rounded-lg border border-[#0E4D36]/10 bg-white px-4 py-3"
              >
                <div className="text-sm font-bold text-[#0E4D36]">{r.role}</div>
                <div className="mt-0.5 text-xs text-[#525B55]">{r.perm}</div>
              </div>
            ))}
          </div>
        </KeynoteReveal>

        <div className="col-span-8 flex flex-col justify-between gap-4">
          <KeynoteReveal
            show={step >= 2}
            isPrintMode={isPrintMode}
            direction="up"
            className="rounded-xl border border-[#0E4D36]/15 bg-white p-5"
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
              {[
                'حصر الأصول الوقفية وتصنيفها وتوثيق حالتها',
                'أرشفة الوثائق والبصائر واستخراج نصوصها عبر OCR',
                'ربط العقارات بالخرائط والموقع المكاني عبر GIS',
                'إدارة عقود الإيجار وتنبيهات التجديد والتحصيل',
                'تمثيل شروط الواقفين ومصارف الريع للمستفيدين',
                'إدارة الطلبات الإلكترونية والتقارير الرقابية',
                'إدارة الخدمات الإلكترونية والطلبات',
              ].map((item, i) => (
                <div
                  key={item}
                  className={`flex items-center gap-2.5 rounded-lg bg-[#FAF7F0] px-4 py-2.5 text-sm text-[#1A1D1B] ${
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
Slide10Requirements.displayName = 'Slide10Requirements';

/* SLIDE 11 — إدارة الوثائق والأرشفة الذكية */
export const Slide11OCR: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  assets,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[3]?.name || 'الطالب الرابع';
  const step = isPrintMode ? 99 : visibleStep;

  const pipeline = [
    { label: 'وثيقة ورقية / ممسوحة ضوئياً', desc: 'تصوير البصيرة مع حفظ النسخة الأصلية', icon: FileSearch },
    { label: 'الأرشفة الرقمية', desc: 'حفظ رقمي منظم مع فهرسة أولية', icon: Database },
    { label: 'تقنية OCR', desc: 'التعرف الضوئي على الحروف للنص المصور', icon: ScanText },
    { label: 'استخراج النصوص', desc: 'تحويل المحتوى إلى نص قابل للبحث', icon: Layers },
    { label: 'المراجعة البشرية', desc: 'تدقيق الموظف المختص وتصحيح النص', icon: UserCheck },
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
                ما هي تقنية OCR في سياق المشروع؟
              </div>
              <p className="mt-1.5 text-base leading-relaxed text-[#1A1D1B]">
                هي تقنية <strong className="text-[#0E4D36]">التعرف الضوئي على الحروف</strong> التي
                تحول صور الوثائق والبصائر إلى نصوص رقمية قابلة للفهرسة والبحث، مع الإبقاء التام على
                النسخة المصورة الأصلية كمرجع إثباتي.
              </p>
            </div>

            <div className="rounded-xl border border-[#C59B3B]/45 bg-[#0E4D36] p-5 text-[#FAF7F0]">
              <div className="text-xs font-semibold text-[#DFC070]">ضابط الدقة والمراجعة البشرية</div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#FAF7F0]/90">
                نظراً لتنوع الخطوط اليدوية وحالة الوثائق التاريخية، لا تُعتمد مخرجات OCR تلقائياً
                كمصدر نهائي، بل تُعد أداة مساعدة تتبعها مرحلة{' '}
                <strong className="text-[#DFC070]">مراجعة بشرية إلزامية</strong> قبل ربط النص بسجل
                الوقف.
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
Slide11OCR.displayName = 'Slide11OCR';

function indexDelay(idx: number): number {
  return idx === 0 ? 0.04 : 0.06;
}

/* SLIDE 12 — التكامل الجغرافي GIS */
export const Slide12GIS: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  assets,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[3]?.name || 'الطالب الرابع';
  const step = isPrintMode ? 99 : visibleStep;

  const linkedEntities = [
    { title: 'بيانات العقار', desc: 'النوع، التصنيف، الوصف، والحالة الراهنة.' },
    { title: 'إحداثيات الموقع', desc: 'نقاط التموضع المكاني على خريطة محافظة إب.' },
    { title: 'الحدود والمساحة', desc: 'تمثيل هندسي يوضح الامتداد والجوار.' },
    { title: 'الوثيقة العقارية', desc: 'ربط مباشر مع البصيرة المؤرشفة في النظام.' },
    { title: 'سجل الأصل الوقفي', desc: 'مرجعية موحدة تربط العقود والمالية والمستفيدين.' },
  ];

  return (
    <SlideFrame slide={slide} speakerName={speaker} hideStaticChrome={hideStaticChrome}>
      <div className="grid h-full grid-cols-12 gap-6">
        <div className="col-span-7 flex flex-col justify-between gap-4">
          <div className="grid flex-1 grid-cols-2 gap-4">
            <KeynoteReveal
              show={step >= 1}
              isPrintMode={isPrintMode}
              direction="scale"
              className="flex flex-col rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] p-3.5"
            >
              <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#0E4D36]">
                <span>النطاق: محافظة إب</span>
                <MapPin className="h-4 w-4 text-[#C59B3B]" />
              </div>
              <div className="flex-1 overflow-hidden rounded-lg bg-white">
                <SlideAssetImage
                  asset={assets.mapPhoto}
                  alt="خريطة محافظة إب"
                  fallback={<YemenIbbMap3D variant="light" />}
                  className="h-full w-full"
                />
              </div>
            </KeynoteReveal>

            <KeynoteReveal
              show={step >= 2}
              isPrintMode={isPrintMode}
              direction="scale"
              className="flex flex-col rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] p-3.5"
            >
              <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#0E4D36]">
                <span>مثال توضيحي افتراضي</span>
                <Lock className="h-4 w-4 text-[#C59B3B]" />
              </div>
              <div className="flex-1 overflow-hidden rounded-lg bg-white">
                <IbbParcelMapSVG />
              </div>
            </KeynoteReveal>
          </div>

          <KeynoteReveal
            show={step >= 3}
            isPrintMode={isPrintMode}
            direction="up"
            className="rounded-xl border border-[#0E4D36]/20 bg-[#0E4D36] p-5 text-[#FAF7F0]"
          >
            <div className="grid grid-cols-2 gap-5">
              <div className="border-l border-[#DFC070]/25 pl-4">
                <div className="text-xs font-semibold text-[#DFC070]">
                  دور نظم المعلومات الجغرافية (GIS)
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#FAF7F0]/90">
                  تربط البيانات الوصفية والسجلية للأصل الوقفي بموقعه المكاني الفعلي، مما يدعم حماية
                  الأصول من التداخل أو التعدي.
                </p>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#DFC070]">الدعم المكاني عبر PostGIS</div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#FAF7F0]/90">
                  تخزين الإحداثيات والمضلعات الجغرافية ضمن قاعدة البيانات العلائقية وإجراء
                  الاستعلامات المكانية بدقة (الرسم أعلاه مثال مفاهيمي غير موثق ميدانياً).
                </p>
              </div>
            </div>
          </KeynoteReveal>
        </div>

        <KeynoteReveal
          show={step >= 4}
          isPrintMode={isPrintMode}
          direction="left"
          className="col-span-5 flex flex-col justify-between rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] p-6"
        >
          <div className="mb-3 border-b border-[#0E4D36]/12 pb-2.5">
            <div className="text-xs font-semibold text-[#C59B3B]">نموذج الترابط المكاني</div>
            <h3 className="font-[var(--font-display)] text-lg font-bold text-[#0E4D36]">
              العناصر المرتبطة داخل السجل الجغرافي
            </h3>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-3">
            {linkedEntities.map((item, idx) => (
              <div
                key={item.title}
                className="flex items-start gap-3.5 rounded-lg border border-[#0E4D36]/12 bg-white px-4 py-3.5"
              >
                <span className="font-[var(--font-mono)] text-sm font-bold text-[#C59B3B] tabular-nums">
                  0{idx + 1}
                </span>
                <div>
                  <div className="font-[var(--font-display)] text-base font-bold text-[#1A1D1B]">
                    {item.title}
                  </div>
                  <div className="mt-0.5 text-xs text-[#525B55]">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </KeynoteReveal>
      </div>
    </SlideFrame>
  );
});
Slide12GIS.displayName = 'Slide12GIS';
