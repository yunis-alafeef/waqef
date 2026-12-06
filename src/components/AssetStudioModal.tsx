import React, { useRef, useState } from 'react';
import {
  Check,
  Download,
  ImagePlus,
  RotateCcw,
  Trash2,
  Upload,
  X,
  AlertCircle,
} from 'lucide-react';
import {
  ASSET_SLOT_CONFIGS,
  deleteAsset,
  exportPresentationBundle,
  processImageFile,
  saveAsset,
  saveProjectMetadata,
} from '../services/assetDb';
import { AssetSlotKey, ProjectMetadata, StoredAsset } from '../types/presentation';
import { DEFAULT_PROJECT_METADATA } from '../data/defaultContent';

interface AssetStudioModalProps {
  metadata: ProjectMetadata;
  assets: Partial<Record<AssetSlotKey, StoredAsset>>;
  onUpdateMetadata: (next: ProjectMetadata) => void;
  onUpdateAssets: (next: Partial<Record<AssetSlotKey, StoredAsset>>) => void;
  onClose: () => void;
}

type TabId = 'metadata' | 'images' | 'academic';

export const AssetStudioModal: React.FC<AssetStudioModalProps> = ({
  metadata,
  assets,
  onUpdateMetadata,
  onUpdateAssets,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<TabId>('images');
  const [draftMetadata, setDraftMetadata] = useState<ProjectMetadata>(metadata);
  const [pendingPreview, setPendingPreview] = useState<StoredAsset | null>(null);
  const [dragTarget, setDragTarget] = useState<AssetSlotKey | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  const notify = (msg: string) => {
    setErrorMessage(null);
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(null), 3500);
  };

  const handleFileSelect = async (file: File, key: AssetSlotKey, label: string) => {
    try {
      setErrorMessage(null);
      const processed = await processImageFile(file, key, label);
      setPendingPreview(processed);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'تعذر معالجة الصورة');
    }
  };

  const confirmPendingPreview = async () => {
    if (!pendingPreview) return;
    try {
      await saveAsset(pendingPreview);
      onUpdateAssets({ ...assets, [pendingPreview.key]: pendingPreview });
      notify(`تم حفظ «${pendingPreview.label}» محلياً في IndexedDB.`);
      setPendingPreview(null);
    } catch {
      setErrorMessage('تعذر حفظ الصورة في المتصفح.');
    }
  };

  const handleRemoveAsset = async (key: AssetSlotKey, label: string) => {
    try {
      await deleteAsset(key);
      const copy = { ...assets };
      delete copy[key];
      onUpdateAssets(copy);
      notify(`تم حذف «${label}» والعودة إلى الصورة الافتراضية.`);
    } catch {
      setErrorMessage('تعذر حذف الصورة.');
    }
  };

  const handleSaveMetadata = async () => {
    try {
      await saveProjectMetadata(draftMetadata);
      onUpdateMetadata(draftMetadata);
      notify('تم حفظ بيانات المشروع والفريق في التخزين الدائم بنجاح.');
    } catch {
      setErrorMessage('تعذر حفظ بيانات المشروع.');
    }
  };

  const handleResetDefaults = async () => {
    setDraftMetadata(DEFAULT_PROJECT_METADATA);
    await saveProjectMetadata(DEFAULT_PROJECT_METADATA);
    onUpdateMetadata(DEFAULT_PROJECT_METADATA);
    notify('تمت استعادة البيانات النصية الافتراضية.');
  };

  const handleExportBundle = async () => {
    const json = await exportPresentationBundle(draftMetadata, assets);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'waqf-ibb-presentation-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    notify('تم تصدير حزمة النسخ الاحتياطي للعرض.');
  };

  const handleImportBundle = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as {
        metadata?: ProjectMetadata;
        assets?: StoredAsset[];
      };
      if (parsed.metadata) {
        setDraftMetadata(parsed.metadata);
        await saveProjectMetadata(parsed.metadata);
        onUpdateMetadata(parsed.metadata);
      }
      if (Array.isArray(parsed.assets)) {
        const nextAssets: Partial<Record<AssetSlotKey, StoredAsset>> = { ...assets };
        for (const item of parsed.assets) {
          if (item?.key && item?.dataUrl) {
            await saveAsset(item);
            nextAssets[item.key] = item;
          }
        }
        onUpdateAssets(nextAssets);
      }
      notify('تم استيراد الحزمة واسترجاع كافة الصور والبيانات بنجاح.');
    } catch {
      setErrorMessage('ملف النسخ الاحتياطي غير صالح.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      dir="rtl"
    >
      <div className="flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#C59B3B]/40 bg-[#FAF7F0] text-[#1A1D1B] shadow-2xl">
        {/* Studio Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0E4D36]/15 bg-[#0E4D36] px-6 py-4 text-[#FAF7F0]">
          <div>
            <h2 className="font-[var(--font-display)] text-lg font-bold">
              استوديو إدارة المحتوى والصور (Asset Studio)
            </h2>
            <p className="text-xs text-[#DFC070]">
              تخصيص بيانات الفريق والوثائق والشعارات وحفظها محلياً عبر IndexedDB
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportBundle}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFC070]/40 bg-[#083323]/60 px-3 py-1.5 text-xs font-medium text-[#DFC070] hover:bg-[#DFC070] hover:text-[#083323]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>تصدير نسخة احتياطية</span>
            </button>
            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFC070]/40 bg-[#083323]/60 px-3 py-1.5 text-xs font-medium text-[#DFC070] hover:bg-[#DFC070] hover:text-[#083323]"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>استيراد نسخة</span>
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleImportBundle(file);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/25"
            >
              <X className="h-4 w-4" />
              <span>العودة للعرض</span>
            </button>
          </div>
        </header>

        {/* Tabs Bar */}
        <div className="flex items-center justify-between border-b border-[#0E4D36]/12 bg-white px-6 py-2.5">
          <div className="flex items-center gap-2">
            {[
              { id: 'images' as TabId, label: 'الصور والشعارات (11 موضعاً)' },
              { id: 'metadata' as TabId, label: 'بيانات المشروع والطلاب الخمسة' },
              { id: 'academic' as TabId, label: 'الدراسات السابقة والتقنيات والجدول الزمني' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#0E4D36] text-[#FAF7F0]'
                    : 'text-[#525B55] hover:bg-[#FAF7F0] hover:text-[#0E4D36]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {statusMessage && (
            <span className="text-xs font-semibold text-[#1A7553]">{statusMessage}</span>
          )}
          {errorMessage && (
            <span className="flex items-center gap-1 text-xs font-semibold text-red-700">
              <AlertCircle className="h-3.5 w-3.5" />
              {errorMessage}
            </span>
          )}
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 waqf-scroll">
          {/* Pending Image Confirmation Bar */}
          {pendingPreview && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#C59B3B] bg-white p-4 shadow-md">
              <div className="flex items-center gap-4">
                <img
                  src={pendingPreview.dataUrl}
                  alt={pendingPreview.label}
                  className="h-20 w-28 rounded-lg border border-[#0E4D36]/15 bg-[#FAF7F0] object-contain p-1"
                />
                <div>
                  <div className="text-xs font-semibold text-[#C59B3B]">معاينة قبل الاعتماد</div>
                  <div className="font-[var(--font-display)] text-sm font-bold text-[#0E4D36]">
                    {pendingPreview.label}
                  </div>
                  <div className="mt-1 text-xs text-[#525B55] tabular-nums">
                    {pendingPreview.fileName} · {pendingPreview.width}×{pendingPreview.height} بكسل ·{' '}
                    {Math.round(pendingPreview.sizeBytes / 1024)} كيلوبايت
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPendingPreview(null)}
                  className="rounded-lg border border-[#0E4D36]/20 px-4 py-2 text-xs font-semibold text-[#525B55] hover:bg-[#FAF7F0]"
                >
                  إلغاء
                </button>
                <button
                  type="button"
                  onClick={confirmPendingPreview}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E4D36] px-5 py-2 text-xs font-semibold text-[#FAF7F0] hover:bg-[#1A7553]"
                >
                  <Check className="h-4 w-4" />
                  <span>اعتماد وحفظ الصورة</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 1: IMAGES */}
          {activeTab === 'images' && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {ASSET_SLOT_CONFIGS.map((slot) => {
                const current = assets[slot.key];
                const isDragging = dragTarget === slot.key;

                return (
                  <div
                    key={slot.key}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragTarget(slot.key);
                    }}
                    onDragLeave={() => setDragTarget(null)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDragTarget(null);
                      const file = e.dataTransfer.files?.[0];
                      if (file) handleFileSelect(file, slot.key, slot.label);
                    }}
                    className={`flex flex-col justify-between rounded-xl border p-4 transition-all ${
                      isDragging
                        ? 'border-[#0E4D36] bg-[#0E4D36]/8'
                        : 'border-[#0E4D36]/15 bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-[var(--font-display)] text-sm font-bold text-[#0E4D36]">
                            {slot.label}
                          </h3>
                          <p className="mt-0.5 text-[11px] text-[#525B55]">{slot.description}</p>
                        </div>
                        <span className="text-[10px] font-medium text-[#C59B3B]">
                          {current ? 'مرفوعة' : 'افتراضية'}
                        </span>
                      </div>

                      {/* Preview Frame */}
                      <div className="mt-3 flex h-32 items-center justify-center overflow-hidden rounded-lg border border-dashed border-[#0E4D36]/20 bg-[#FAF7F0] p-2">
                        {current?.dataUrl ? (
                          <img
                            src={current.dataUrl}
                            alt={slot.label}
                            className="h-full w-full object-contain"
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-1.5 text-center text-[#525B55]">
                            <ImagePlus className="h-6 w-6 text-[#0E4D36]/45" />
                            <span className="text-[11px]">اسحب الصورة وأفلتها هنا أو اختر ملفاً</span>
                            <span className="text-[10px] text-[#C59B3B]">{slot.recommendedAspect}</span>
                          </div>
                        )}
                      </div>

                      {slot.notice && (
                        <p className="mt-2 text-[11px] font-medium text-[#0E4D36]">
                          ملاحظة: {slot.notice}
                        </p>
                      )}
                      <div className="mt-1.5 text-[10px] text-[#525B55]">
                        المواضع: {slot.usedInSlides}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#0E4D36]/10 pt-3">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#0E4D36] px-3 py-1.5 text-xs font-semibold text-[#FAF7F0] hover:bg-[#1A7553]">
                        <Upload className="h-3.5 w-3.5" />
                        <span>{current ? 'استبدال' : 'رفع صورة'}</span>
                        <input
                          type="file"
                          accept=".png,.jpg,.jpeg,.webp,.svg,image/png,image/jpeg,image/webp,image/svg+xml"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleFileSelect(file, slot.key, slot.label);
                            e.target.value = '';
                          }}
                        />
                      </label>

                      {current && (
                        <button
                          type="button"
                          onClick={() => handleRemoveAsset(slot.key, slot.label)}
                          className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>حذف</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 2: PROJECT & TEAM METADATA */}
          {activeTab === 'metadata' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#0E4D36]/15 bg-white p-5 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-[#0E4D36]">
                    عنوان المشروع الكامل
                  </label>
                  <input
                    type="text"
                    value={draftMetadata.projectTitle}
                    onChange={(e) =>
                      setDraftMetadata({ ...draftMetadata, projectTitle: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#0E4D36]/20 bg-[#FAF7F0] px-3.5 py-2 text-sm focus:border-[#0E4D36] focus:outline-none"
                  />
                </div>

                {[
                  { label: 'الجامعة', field: 'university' as const },
                  { label: 'الكلية', field: 'college' as const },
                  { label: 'القسم العلمي', field: 'department' as const },
                  { label: 'المشرف الأكاديمي', field: 'supervisorName' as const },
                  { label: 'العام الجامعي', field: 'academicYear' as const },
                  { label: 'وصف نوع المناقشة', field: 'defenseType' as const },
                ].map((item) => (
                  <div key={item.field}>
                    <label className="mb-1 block text-xs font-semibold text-[#0E4D36]">
                      {item.label}
                    </label>
                    <input
                      type="text"
                      value={draftMetadata[item.field]}
                      onChange={(e) =>
                        setDraftMetadata({ ...draftMetadata, [item.field]: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#0E4D36]/20 bg-[#FAF7F0] px-3.5 py-2 text-sm focus:border-[#0E4D36] focus:outline-none"
                    />
                  </div>
                ))}
              </div>

              {/* 5 Students */}
              <div className="rounded-xl border border-[#0E4D36]/15 bg-white p-5">
                <h3 className="mb-4 font-[var(--font-display)] text-sm font-bold text-[#0E4D36]">
                  أسماء الطلاب الخمسة وتوزيع الشرائح (3 دقائق لكل طالب)
                </h3>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
                  {draftMetadata.students.map((st, idx) => (
                    <div
                      key={st.id}
                      className="rounded-lg border border-[#0E4D36]/15 bg-[#FAF7F0] p-3"
                    >
                      <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[#C59B3B]">
                        <span>الشرائح {st.slideStart}–{st.slideEnd}</span>
                        <span className="font-[var(--font-mono)] tabular-nums">0{idx + 1}</span>
                      </div>
                      <input
                        type="text"
                        value={st.name}
                        onChange={(e) => {
                          const updated = draftMetadata.students.map((s) =>
                            s.id === st.id ? { ...s, name: e.target.value } : s
                          );
                          setDraftMetadata({ ...draftMetadata, students: updated });
                        }}
                        className="w-full rounded border border-[#0E4D36]/20 bg-white px-2.5 py-1.5 text-xs font-semibold focus:border-[#0E4D36] focus:outline-none"
                      />
                      <div className="mt-1.5 text-[10px] text-[#525B55]">{st.roleLabel}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleResetDefaults}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#0E4D36]/20 px-4 py-2 text-xs font-semibold text-[#525B55] hover:bg-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>استعادة القيم الافتراضية</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveMetadata}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0E4D36] px-6 py-2.5 text-sm font-semibold text-[#FAF7F0] hover:bg-[#1A7553]"
                >
                  <Check className="h-4 w-4" />
                  <span>حفظ بيانات المشروع</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: CHAPTER 1 STUDIES & CHAPTER 3 STACK/TIMELINE */}
          {activeTab === 'academic' && (
            <div className="space-y-6">
              {/* Previous Studies */}
              <div className="rounded-xl border border-[#0E4D36]/15 bg-white p-5">
                <div className="mb-3">
                  <h3 className="font-[var(--font-display)] text-sm font-bold text-[#0E4D36]">
                    الدراسات السابقة الفعلية من الفصل الأول (تظهر في الشريحة 06)
                  </h3>
                  <p className="text-xs text-[#525B55]">
                    أدرج هنا أسماء الدراسات والباحثين والسنوات كما وردت حرفياً في وثيقة الفصل الأول
                    لديكم.
                  </p>
                </div>

                <div className="space-y-3">
                  {draftMetadata.previousStudies.map((study, idx) => (
                    <div
                      key={study.id}
                      className="grid grid-cols-1 gap-2.5 rounded-lg border border-[#0E4D36]/12 bg-[#FAF7F0] p-3 md:grid-cols-2"
                    >
                      <input
                        type="text"
                        value={study.title}
                        placeholder="عنوان الدراسة"
                        onChange={(e) => {
                          const next = [...draftMetadata.previousStudies];
                          next[idx] = { ...study, title: e.target.value };
                          setDraftMetadata({ ...draftMetadata, previousStudies: next });
                        }}
                        className="rounded border border-[#0E4D36]/20 bg-white px-3 py-1.5 text-xs font-semibold"
                      />
                      <input
                        type="text"
                        value={study.authorAndYear}
                        placeholder="الباحث والسنة"
                        onChange={(e) => {
                          const next = [...draftMetadata.previousStudies];
                          next[idx] = { ...study, authorAndYear: e.target.value };
                          setDraftMetadata({ ...draftMetadata, previousStudies: next });
                        }}
                        className="rounded border border-[#0E4D36]/20 bg-white px-3 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        value={study.findings}
                        placeholder="أبرز النتائج"
                        onChange={(e) => {
                          const next = [...draftMetadata.previousStudies];
                          next[idx] = { ...study, findings: e.target.value };
                          setDraftMetadata({ ...draftMetadata, previousStudies: next });
                        }}
                        className="rounded border border-[#0E4D36]/20 bg-white px-3 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        value={study.benefitToProject}
                        placeholder="وجه الاستفادة للمشروع"
                        onChange={(e) => {
                          const next = [...draftMetadata.previousStudies];
                          next[idx] = { ...study, benefitToProject: e.target.value };
                          setDraftMetadata({ ...draftMetadata, previousStudies: next });
                        }}
                        className="rounded border border-[#0E4D36]/20 bg-white px-3 py-1.5 text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Layers */}
              <div className="rounded-xl border border-[#0E4D36]/15 bg-white p-5">
                <h3 className="mb-3 font-[var(--font-display)] text-sm font-bold text-[#0E4D36]">
                  التكامل الجغرافي والتقنيات المعتمدة في المشروع (الشريحة 13)
                </h3>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {draftMetadata.techLayers.map((layer, idx) => (
                    <div
                      key={layer.id}
                      className="space-y-1.5 rounded-lg border border-[#0E4D36]/12 bg-[#FAF7F0] p-3"
                    >
                      <div className="text-xs font-bold text-[#0E4D36]">{layer.layerName}</div>
                      <input
                        type="text"
                        value={layer.technology}
                        onChange={(e) => {
                          const next = [...draftMetadata.techLayers];
                          next[idx] = { ...layer, technology: e.target.value };
                          setDraftMetadata({ ...draftMetadata, techLayers: next });
                        }}
                        className="w-full rounded border border-[#0E4D36]/20 bg-white px-2.5 py-1.5 text-xs font-semibold"
                      />
                      <input
                        type="text"
                        value={layer.role}
                        onChange={(e) => {
                          const next = [...draftMetadata.techLayers];
                          next[idx] = { ...layer, role: e.target.value };
                          setDraftMetadata({ ...draftMetadata, techLayers: next });
                        }}
                        className="w-full rounded border border-[#0E4D36]/20 bg-white px-2.5 py-1.5 text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline Phases */}
              <div className="rounded-xl border border-[#0E4D36]/15 bg-white p-5">
                <h3 className="mb-3 font-[var(--font-display)] text-sm font-bold text-[#0E4D36]">
                  مراحل الخطة الزمنية الفعلية (الشريحة 15)
                </h3>
                <div className="space-y-2.5">
                  {draftMetadata.timelinePhases.map((phase, idx) => (
                    <div
                      key={phase.id}
                      className="grid grid-cols-1 gap-2 rounded-lg border border-[#0E4D36]/12 bg-[#FAF7F0] p-3 md:grid-cols-3"
                    >
                      <input
                        type="text"
                        value={phase.phaseTitle}
                        onChange={(e) => {
                          const next = [...draftMetadata.timelinePhases];
                          next[idx] = { ...phase, phaseTitle: e.target.value };
                          setDraftMetadata({ ...draftMetadata, timelinePhases: next });
                        }}
                        className="rounded border border-[#0E4D36]/20 bg-white px-2.5 py-1.5 text-xs font-semibold"
                      />
                      <input
                        type="text"
                        value={phase.timeframe}
                        onChange={(e) => {
                          const next = [...draftMetadata.timelinePhases];
                          next[idx] = { ...phase, timeframe: e.target.value };
                          setDraftMetadata({ ...draftMetadata, timelinePhases: next });
                        }}
                        className="rounded border border-[#0E4D36]/20 bg-white px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        value={phase.deliverables}
                        onChange={(e) => {
                          const next = [...draftMetadata.timelinePhases];
                          next[idx] = { ...phase, deliverables: e.target.value };
                          setDraftMetadata({ ...draftMetadata, timelinePhases: next });
                        }}
                        className="rounded border border-[#0E4D36]/20 bg-white px-2.5 py-1.5 text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveMetadata}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0E4D36] px-6 py-2.5 text-sm font-semibold text-[#FAF7F0] hover:bg-[#1A7553]"
                >
                  <Check className="h-4 w-4" />
                  <span>حفظ المحتوى الأكاديمي</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
