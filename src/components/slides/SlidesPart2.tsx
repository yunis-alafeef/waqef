import React from 'react';
import {
  BookOpen,
  Building,
  Compass,
  FileArchive,
  FileCheck2,
  FolderKanban,
  Landmark,
  MapPinned,
  ScanText,
  Scale,
  Users,
  Wallet,
} from 'lucide-react';
import { SlideComponentProps } from './SlidesPart1';
import { SlideFrame } from './SlideFrame';
import { KeynoteReveal } from './MotionPrimitives';

/* SLIDE 04 — أهمية المشروع والمستفيدون */
export const Slide04Importance: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[1]?.name || 'الطالب الثاني';
  const step = isPrintMode ? 99 : visibleStep;

  const dimensions = [
    {
      title: 'الأهمية الإدارية',
      desc: 'تحسين تنظيم بيانات الممتلكات ومتابعتها ورفع كفاءة الإشراف المؤسسي.',
      icon: FolderKanban,
    },
    {
      title: 'الأهمية الوثائقية',
      desc: 'حفظ الوثائق والبصائر من التلف والضياع وتسهيل استرجاعها عند الحاجة.',
      icon: FileArchive,
    },
    {
      title: 'الأهمية الجغرافية',
      desc: 'دعم تحديد مواقع الممتلكات وحدودها ومساحاتها بدقة مكانية واضحة.',
      icon: MapPinned,
    },
    {
      title: 'الأهمية المالية',
      desc: 'تنظيم العقود والإيرادات والمستحقات وصرفها وفق مصارف الوقف.',
      icon: Wallet,
    },
  ];

  const beneficiaries = [
    { name: 'الهيئة أو الجهة المشرفة على الأوقاف', role: 'الحوكمة والرقابة وإصدار التقارير', icon: Landmark },
    { name: 'نظار الأوقاف والمتولون', role: 'متابعة الأصول والعقود والالتزام بالشروط', icon: Scale },
    { name: 'الوكلاء والموظفون الميدانيون', role: 'توثيق المعاينات الميدانية وتحديث البيانات', icon: Users },
    { name: 'المستأجرون', role: 'وضوح العقود والاستحقاقات وسهولة المعاملات', icon: Building },
    { name: 'المستفيدون', role: 'ضمان وصول العوائد لمستحقيها وفق شرط الواقف', icon: BookOpen },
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
                  className="flex flex-col justify-between rounded-xl border border-[#0E4D36]/15 bg-white p-6"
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

        <div className="col-span-5 flex flex-col justify-between rounded-xl border border-[#0E4D36]/15 bg-white p-6">
          <div className="mb-4 flex items-center justify-between border-b border-[#0E4D36]/10 pb-3">
            <div>
              <div className="text-xs font-semibold text-[#C59B3B]">الفئات المستفيدة</div>
              <h3 className="font-[var(--font-display)] text-lg font-bold text-[#0E4D36]">
                الأطراف المرتبطة بالمنصة
              </h3>
            </div>
            <span className="text-xs text-[#525B55] tabular-nums">5 فئات</span>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-3">
            {beneficiaries.map((b, idx) => {
              const Icon = b.icon;
              return (
                <KeynoteReveal
                  key={b.name}
                  show={step >= (idx < 3 ? 3 : 4)}
                  isPrintMode={isPrintMode}
                  delay={0.04 + (idx % 3) * 0.06}
                  className="flex items-center gap-3.5 rounded-lg border border-[#0E4D36]/10 bg-[#FAF7F0] px-4 py-3"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#0E4D36]/10 text-[#0E4D36]">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-bold text-[#1A1D1B]">{b.name}</div>
                    <div className="truncate text-xs text-[#525B55]">{b.role}</div>
                  </div>
                </KeynoteReveal>
              );
            })}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
});
Slide04Importance.displayName = 'Slide04Importance';

/* SLIDE 05 — أهداف المشروع ونطاقه */
export const Slide05Objectives: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  assets,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[1]?.name || 'الطالب الثاني';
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
    'إدارة الأصول الوقفية',
    'الوثائق والأرشفة',
    'البيانات الجغرافية',
    'العقود والإيجارات',
    'المعاملات المالية',
    'شروط الواقفين والمستفيدون',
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
            المكاني وإدارة عقودها وعوائدها في نموذج تطبيقي لمحافظة إب.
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
                className="flex items-start gap-4 rounded-xl border border-[#0E4D36]/15 bg-[#FAF7F0] p-5"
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
          <div className="col-span-5 flex items-center gap-4 rounded-xl border border-[#C59B3B]/40 bg-white p-4">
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

          <div className="col-span-7 rounded-xl border border-[#0E4D36]/15 bg-white p-4">
            <div className="mb-2 text-xs font-semibold text-[#C59B3B]">النطاق الوظيفي المعتمد</div>
            <div className="grid grid-cols-3 gap-x-4 gap-y-2 text-xs font-medium text-[#1A1D1B]">
              {functionalScope.map((item, i) => (
                <div key={item} className="flex items-center gap-1.5">
                  <span className="font-[var(--font-mono)] text-xs text-[#0E4D36] tabular-nums">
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
Slide05Objectives.displayName = 'Slide05Objectives';

/* SLIDE 06 — الخلفية النظرية والدراسات السابقة */
export const Slide06Literature: React.FC<SlideComponentProps> = React.memo(({
  slide,
  metadata,
  assets,
  visibleStep = 99,
  isPrintMode,
  hideStaticChrome,
}) => {
  const speaker = metadata.students[1]?.name || 'الطالب الثاني';
  const step = isPrintMode ? 99 : visibleStep;

  const concepts = [
    'الوقف والممتلكات الوقفية',
    'الحصر والتوثيق العقاري',
    'الأرشفة الرقمية',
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
              المفاهيم الأساسية المستند إليها المشروع
            </span>
            {assets.previousStudiesPhoto?.dataUrl && (
              <span className="text-xs text-[#525B55]">مدعم بوثيقة مرجعية مرفقة</span>
            )}
          </div>
          <div className="grid grid-cols-5 gap-3">
            {concepts.map((c, idx) => (
              <div
                key={c}
                className="flex items-center gap-2 rounded-lg border border-[#0E4D36]/12 bg-[#FAF7F0] px-3.5 py-2.5 text-xs font-semibold text-[#0E4D36]"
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
              className="flex flex-col justify-between rounded-xl border border-[#0E4D36]/15 bg-white p-5"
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
              توحيد الأرشفة بـ OCR والتمثيل المكاني بـ GIS مع إدارة العقود وتنفيذ شروط الواقفين في
              منصة واحدة لنموذج إب.
            </p>
          </div>
        </KeynoteReveal>
      </div>
    </SlideFrame>
  );
});
Slide06Literature.displayName = 'Slide06Literature';
