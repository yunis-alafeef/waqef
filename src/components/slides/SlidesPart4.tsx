import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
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

/* SLIDE 10 — مستخدمو النظام والمتطلبات */
export const Slide10Requirements: React.FC<SlideComponentProps> = ({
  slide,
  metadata,
  isPrintMode,
}) => {
  const speaker = metadata.students[3]?.name || 'الطالب الرابع';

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
    <SlideFrame slide={slide} speakerName={speaker}>
      <div className="grid h-full grid-cols-12 gap-5">
        {/* System Roles */}
        <div className="col-span-12 flex flex-col justify-between rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] p-5 lg:col-span-4">
          <div className="mb-3 border-b border-[#0E4D36]/12 pb-2">
            <div className="text-xs font-semibold text-[#C59B3B]">مستخدمو النظام</div>
            <h3 className="font-[var(--font-display)] text-base font-bold text-[#0E4D36]">
              الأدوار والصلاحيات الأساسية
            </h3>
          </div>
          <div className="flex flex-1 flex-col justify-between gap-2.5">
            {roles.map((r, idx) => (
              <motion.div
                key={r.role}
                initial={isPrintMode ? false : { opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: isPrintMode ? 0 : idx * 0.08 }}
                className="rounded-lg border border-[#0E4D36]/10 bg-white px-3.5 py-2.5"
              >
                <div className="text-xs font-bold text-[#0E4D36]">{r.role}</div>
                <div className="mt-0.5 text-[11px] text-[#525B55]">{r.perm}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Functional vs Non-Functional Split */}
        <div className="col-span-12 flex flex-col justify-between gap-4 lg:col-span-8">
          {/* Functional Requirements */}
          <div className="rounded-xl border border-[#0E4D36]/15 bg-white p-5">
            <div className="mb-3 flex items-center justify-between border-b border-[#0E4D36]/10 pb-2">
              <div>
                <div className="text-xs font-semibold text-[#C59B3B]">المتطلبات الوظيفية</div>
                <h3 className="font-[var(--font-display)] text-base font-bold text-[#1A1D1B]">
                  العمليات والخدمات الأساسية التي توفرها المنصة
                </h3>
              </div>
              <Layers className="h-5 w-5 text-[#0E4D36]" />
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {[
                'حصر الأصول الوقفية وتصنيفها وتوثيق حالتها',
                'أرشفة الوثائق والبصائر واستخراج نصوصها عبر OCR',
                'ربط العقارات بالخرائط والموقع المكاني عبر GIS',
                'إدارة عقود الإيجار وتنبيهات التجديد والتحصيل',
                'تمثيل شروط الواقفين ومصارف الريع للمستفيدين',
                'إدارة الطلبات الإلكترونية والتقارير الرقابية',
              ].map((item, i) => (
                <div
                  key={item}
                  className="flex items-start gap-2 rounded-lg bg-[#FAF7F0] px-3 py-2 text-xs text-[#1A1D1B]"
                >
                  <span className="font-[var(--font-mono)] font-bold text-[#0E4D36] tabular-nums">
                    0{i + 1}
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Non-Functional Requirements */}
          <div className="flex-1 rounded-xl border border-[#C59B3B]/40 bg-[#0E4D36] p-5 text-[#FAF7F0]">
            <div className="mb-3 flex items-center justify-between border-b border-[#DFC070]/25 pb-2">
              <div>
                <div className="text-xs font-semibold text-[#DFC070]">المتطلبات غير الوظيفية</div>
                <h3 className="font-[var(--font-display)] text-base font-bold">
                  معايير الجودة الثمانية المعتمدة في النظام
                </h3>
              </div>
              <ShieldCheck className="h-5 w-5 text-[#DFC070]" />
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {nonFunctional.map((nf, idx) => (
                <div
                  key={nf}
                  className="flex items-center gap-2 rounded-lg border border-[#DFC070]/25 bg-[#083323]/60 px-3 py-2.5 text-xs font-medium"
                >
                  <span className="font-[var(--font-mono)] text-[11px] text-[#DFC070] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{nf}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 11 — إدارة الوثائق والأرشفة الذكية */
export const Slide11OCR: React.FC<SlideComponentProps> = ({
  slide,
  metadata,
  assets,
  isPrintMode,
}) => {
  const speaker = metadata.students[3]?.name || 'الطالب الرابع';
  const [activeStage, setActiveStage] = useState<number>(0);

  const pipeline = [
    { label: 'وثيقة ورقية / ممسوحة ضوئياً', desc: 'تصوير أو مسح البصيرة مع حفظ النسخة الأصلية', icon: FileSearch },
    { label: 'الأرشفة الرقمية', desc: 'حفظ رقمي منظم مع بيانات فهرسة أولية', icon: Database },
    { label: 'تقنية OCR', desc: 'التعرف الضوئي على الحروف لقراءة النص المصور', icon: ScanText },
    { label: 'استخراج النصوص', desc: 'تحويل المحتوى إلى نص قابل للبحث والاسترجاع', icon: Layers },
    { label: 'المراجعة البشرية', desc: 'تدقيق الموظف المختص للنص المستخرج وتصحيحه', icon: UserCheck },
    { label: 'الربط بسجل الوقف', desc: 'اعتماد الوثيقة وربطها مباشرة بالأصل الوقفي', icon: CheckCircle2 },
  ];

  return (
    <SlideFrame slide={slide} speakerName={speaker}>
      <div className="flex h-full flex-col justify-between gap-5">
        {/* Top Row: Document Focal Center + OCR Clarification */}
        <div className="grid grid-cols-12 items-center gap-6">
          <div className="col-span-12 h-48 overflow-hidden rounded-xl border border-[#C59B3B]/45 bg-white p-2 shadow-sm lg:col-span-5">
            <SlideAssetImage
              asset={assets.waqfDocument}
              alt="الوثيقة الوقفية محور الأرشفة"
              fallback={<HistoricalWaqfDocumentSVG />}
              className="h-full w-full rounded-lg"
            />
          </div>

          <div className="col-span-12 space-y-3 lg:col-span-7">
            <div className="rounded-xl border border-[#0E4D36]/15 bg-white p-4">
              <div className="text-xs font-semibold text-[#C59B3B]">
                ما هي تقنية OCR في سياق المشروع؟
              </div>
              <p className="mt-1 text-sm leading-relaxed text-[#1A1D1B]">
                هي تقنية <strong className="text-[#0E4D36]">التعرف الضوئي على الحروف</strong> التي
                تحول صور الوثائق والبصائر إلى نصوص رقمية قابلة للفهرسة والبحث، مع الإبقاء التام على
                النسخة المصورة الأصلية كمرجع إثباتي.
              </p>
            </div>

            <div className="rounded-xl border border-[#C59B3B]/45 bg-[#0E4D36] p-4 text-[#FAF7F0]">
              <div className="text-xs font-semibold text-[#DFC070]">ضابط الدقة والمراجعة البشرية</div>
              <p className="mt-1 text-xs leading-relaxed text-[#FAF7F0]/90">
                نظراً لتنوع الخطوط اليدوية وحالة الوثائق التاريخية، لا تُعتمد مخرجات OCR تلقائياً
                كمصدر نهائي، بل تُعد أداة مساعدة تتبعها مرحلة{' '}
                <strong className="text-[#DFC070]">مراجعة بشرية إلزامية</strong> قبل ربط النص بسجل
                الوقف.
              </p>
            </div>
          </div>
        </div>

        {/* 6-Stage Document Journey Pipeline */}
        <div className="rounded-xl border border-[#0E4D36]/15 bg-white p-5">
          <div className="mb-3 flex items-center justify-between text-xs text-[#525B55]">
            <span className="font-semibold text-[#0E4D36]">رحلة الوثيقة الوقفية داخل المنصة</span>
            <span>6 مراحل متسلسلة</span>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-6">
            {pipeline.map((step, idx) => {
              const Icon = step.icon;
              const isSelected = activeStage === idx;
              return (
                <motion.button
                  key={step.label}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  initial={isPrintMode ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: isPrintMode ? 0 : idx * 0.09 }}
                  className={`relative flex flex-col justify-between rounded-xl border p-3 text-right transition-all ${
                    isSelected
                      ? 'border-[#0E4D36] bg-[#0E4D36] text-[#FAF7F0]'
                      : 'border-[#0E4D36]/15 bg-[#FAF7F0] text-[#1A1D1B] hover:border-[#C59B3B]'
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <Icon
                      className={`h-4.5 w-4.5 ${
                        isSelected ? 'text-[#DFC070]' : 'text-[#0E4D36]'
                      }`}
                    />
                    <span
                      className={`font-[var(--font-mono)] text-[11px] tabular-nums ${
                        isSelected ? 'text-[#DFC070]' : 'text-[#C59B3B]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <div>
                    <div className="font-[var(--font-display)] text-xs font-bold">{step.label}</div>
                    <p
                      className={`mt-1 text-[11px] leading-snug ${
                        isSelected ? 'text-[#FAF7F0]/85' : 'text-[#525B55]'
                      }`}
                    >
                      {step.desc}
                    </p>
                  </div>
                  {idx < pipeline.length - 1 && (
                    <ArrowLeft
                      aria-hidden="true"
                      className="absolute top-1/2 -left-2.5 hidden h-3.5 w-3.5 -translate-y-1/2 text-[#C59B3B] md:block"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 12 — التكامل الجغرافي GIS */
export const Slide12GIS: React.FC<SlideComponentProps> = ({
  slide,
  metadata,
  assets,
  isPrintMode,
}) => {
  const speaker = metadata.students[3]?.name || 'الطالب الرابع';

  const linkedEntities = [
    { title: 'بيانات العقار', desc: 'النوع، التصنيف، الوصف، والحالة الراهنة.' },
    { title: 'إحداثيات الموقع', desc: 'نقاط التموضع المكاني على خريطة محافظة إب.' },
    { title: 'الحدود والمساحة', desc: 'تمثيل هندسي يوضح الامتداد والجوار.' },
    { title: 'الوثيقة العقارية', desc: 'ربط مباشر مع البصيرة المؤرشفة في النظام.' },
    { title: 'سجل الأصل الوقفي', desc: 'مرجعية موحدة تربط العقود والمالية والمستفيدين.' },
  ];

  return (
    <SlideFrame slide={slide} speakerName={speaker}>
      <div className="grid h-full grid-cols-12 gap-5">
        {/* Maps Column: Ibb Governorate + Conceptual Parcel */}
        <div className="col-span-12 grid grid-cols-1 gap-4 lg:col-span-7">
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              initial={isPrintMode ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] p-3"
            >
              <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#0E4D36]">
                <span>النطاق: محافظة إب</span>
                <MapPin className="h-3.5 w-3.5 text-[#C59B3B]" />
              </div>
              <div className="h-44 overflow-hidden rounded-lg bg-white">
                <SlideAssetImage
                  asset={assets.mapPhoto}
                  alt="خريطة محافظة إب"
                  fallback={<YemenIbbMap3D variant="light" />}
                  className="h-full w-full"
                />
              </div>
            </motion.div>

            <motion.div
              initial={isPrintMode ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: isPrintMode ? 0 : 0.15 }}
              className="flex flex-col rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] p-3"
            >
              <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#0E4D36]">
                <span>مثال توضيحي افتراضي</span>
                <Lock className="h-3.5 w-3.5 text-[#C59B3B]" />
              </div>
              <div className="h-44 overflow-hidden rounded-lg bg-white">
                <IbbParcelMapSVG />
              </div>
            </motion.div>
          </div>

          {/* GIS + PostGIS Explanation */}
          <div className="rounded-xl border border-[#0E4D36]/20 bg-[#0E4D36] p-4 text-[#FAF7F0]">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="border-b border-[#DFC070]/25 pb-2 md:border-b-0 md:border-l md:pb-0 md:pl-4">
                <div className="text-xs font-semibold text-[#DFC070]">دور نظم المعلومات الجغرافية (GIS)</div>
                <p className="mt-1 text-xs leading-relaxed text-[#FAF7F0]/90">
                  تربط البيانات الوصفية والسجلية للأصل الوقفي بموقعه المكاني الفعلي، مما يدعم حماية
                  الأصول من التداخل أو التعدي.
                </p>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#DFC070]">الدعم المكاني عبر PostGIS</div>
                <p className="mt-1 text-xs leading-relaxed text-[#FAF7F0]/90">
                  تخزين الإحداثيات والمضلعات الجغرافية ضمن قاعدة البيانات العلائقية وإجراء
                  الاستعلامات المكانية بدقة (الرسم أعلاه مثال مفاهيمي غير موثق ميدانياً).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Linked Elements */}
        <div className="col-span-12 flex flex-col justify-between rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] p-5 lg:col-span-5">
          <div className="mb-3 border-b border-[#0E4D36]/12 pb-2">
            <div className="text-xs font-semibold text-[#C59B3B]">نموذج الترابط المكاني</div>
            <h3 className="font-[var(--font-display)] text-base font-bold text-[#0E4D36]">
              العناصر المرتبطة داخل السجل الجغرافي
            </h3>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-2.5">
            {linkedEntities.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={isPrintMode ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: isPrintMode ? 0 : idx * 0.1 }}
                className="flex items-start gap-3 rounded-lg border border-[#0E4D36]/12 bg-white px-4 py-3"
              >
                <span className="font-[var(--font-mono)] text-xs font-bold text-[#C59B3B] tabular-nums">
                  0{idx + 1}
                </span>
                <div>
                  <div className="font-[var(--font-display)] text-sm font-bold text-[#1A1D1B]">
                    {item.title}
                  </div>
                  <div className="mt-0.5 text-xs text-[#525B55]">{item.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};
