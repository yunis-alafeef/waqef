import React, { useState } from 'react';
import {
  CheckCircle2,
  Download,
  Loader2,
  MonitorDown,
  Share,
  WifiOff,
  X,
} from 'lucide-react';
import { OfflineExportProgress } from '../services/offlineZipExport';

interface OfflineReadinessBadgeProps {
  isOnline: boolean;
  isOfflineReady: boolean;
  isCaching: boolean;
  cachedCount: number;
  isStandaloneFile: boolean;
  allAssetsPreloaded: boolean;
}

export const OfflineReadinessBadge: React.FC<OfflineReadinessBadgeProps> = ({
  isOnline,
  isOfflineReady,
  isCaching,
  cachedCount,
  isStandaloneFile,
  allAssetsPreloaded,
}) => {
  const fullyReady = isOfflineReady && allAssetsPreloaded;

  const statusText = !isOnline
    ? 'وضع عدم الاتصال (يعمل محلياً)'
    : fullyReady
      ? isStandaloneFile
        ? 'نسخة مستقلة جاهزة دون إنترنت'
        : 'جاهز للعمل دون إنترنت'
      : isCaching
        ? 'جاري تخزين موارد العرض...'
        : 'تجهيز الموارد المحلية...';

  const titleDetail = isStandaloneFile
    ? 'جميع الشرائح والخطوط والصور مدمجة محلياً وتعمل دون إنترنت'
    : fullyReady
      ? `تم تخزين ${cachedCount > 0 ? `${cachedCount} ملفاً` : 'كافة ملفات العرض'} وجميع الشرائح والخطوط في ذاكرة المتصفح (Service Worker)`
      : 'جاري تحميل وتخزين الخطوط والشرائح والصور في Service Worker للعمل دون إنترنت';

  return (
    <div
      title={titleDetail}
      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition-colors sm:text-xs ${
        !isOnline
          ? 'border-[#C59B3B]/45 bg-[#FFF9EB] text-[#8B6B1D]'
          : fullyReady
            ? 'border-[#0E4D36]/20 bg-[#EBF5F0] text-[#0E4D36]'
            : 'border-[#0E4D36]/15 bg-white text-[#525B55]'
      }`}
    >
      {!isOnline ? (
        <WifiOff className="h-3.5 w-3.5 shrink-0 text-[#C59B3B]" />
      ) : fullyReady ? (
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0E4D36]" />
      ) : (
        <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-[#C59B3B]" />
      )}
      <span>{statusText}</span>
      {fullyReady && cachedCount > 0 && !isStandaloneFile && (
        <span className="hidden rounded bg-[#0E4D36]/10 px-1.5 py-0.5 font-[var(--font-mono)] text-[10px] text-[#0E4D36] lg:inline">
          {cachedCount}
        </span>
      )}
    </div>
  );
};

interface OfflineDownloadButtonProps {
  isExporting: boolean;
  onExport: () => void;
}

export const OfflineDownloadButton: React.FC<OfflineDownloadButtonProps> = ({
  isExporting,
  onExport,
}) => {
  return (
    <button
      type="button"
      onClick={onExport}
      disabled={isExporting}
      title="تنزيل حزمة ZIP كاملة لتشغيل العرض بجميع شرائحه وخطوطه وصوره دون إنترنت من أي جهاز أو USB"
      className="inline-flex items-center gap-2 rounded-lg border border-[#C59B3B]/50 bg-[#0E4D36] px-3 py-1.5 text-xs font-bold text-[#FAF7F0] shadow-sm transition-all hover:bg-[#083323] hover:shadow disabled:cursor-wait disabled:opacity-75 sm:px-3.5 sm:py-2"
    >
      {isExporting ? (
        <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#DFC070]" />
      ) : (
        <Download className="h-4 w-4 shrink-0 text-[#DFC070]" />
      )}
      <span>تحميل العرض للتشغيل دون إنترنت</span>
    </button>
  );
};

interface PWAInstallButtonProps {
  isInstallable: boolean;
  isInstalled: boolean;
  isIOS: boolean;
  onInstall: () => Promise<boolean>;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  isInstallable,
  isInstalled,
  isIOS,
  onInstall,
}) => {
  const [showIOSModal, setShowIOSModal] = useState(false);

  if (isInstalled) return null;
  if (!isInstallable && !isIOS) return null;

  const handleClick = async () => {
    if (isIOS) {
      setShowIOSModal(true);
      return;
    }
    await onInstall();
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        title="تثبيت التطبيق كتطبيق مستقل يعمل دون إنترنت"
        className="inline-flex items-center gap-1.5 rounded-md border border-[#0E4D36]/15 bg-[#FAF7F0] px-2.5 py-1.5 text-xs font-bold text-[#0E4D36] transition-colors hover:bg-[#EFECE3]"
      >
        <MonitorDown className="h-3.5 w-3.5 text-[#0E4D36]" />
        <span className="hidden md:inline">تثبيت التطبيق</span>
      </button>

      {showIOSModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setShowIOSModal(false)}
          dir="rtl"
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#0E4D36]/15 bg-[#FAF7F0] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-[var(--font-display)] text-lg font-bold text-[#0E4D36]">
                تثبيت العرض على جهاز iOS
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSModal(false)}
                className="rounded-lg p-1 text-[#525B55] hover:bg-[#0E4D36]/10"
                aria-label="إغلاق"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-[#525B55]">
              لتشغيل العرض كتطبيق مستقل يعمل دون إنترنت على iPhone أو iPad:
            </p>
            <ol className="space-y-3 text-sm text-[#1A1D1B]">
              <li className="flex items-start gap-2.5 rounded-lg bg-white p-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0E4D36] text-xs font-bold text-[#FAF7F0]">
                  1
                </span>
                <span>
                  اضغط على زر المشاركة <Share className="inline h-4 w-4 text-[#0E4D36]" /> في شريط متصفح Safari.
                </span>
              </li>
              <li className="flex items-start gap-2.5 rounded-lg bg-white p-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0E4D36] text-xs font-bold text-[#FAF7F0]">
                  2
                </span>
                <span>اختر «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).</span>
              </li>
              <li className="flex items-start gap-2.5 rounded-lg bg-white p-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0E4D36] text-xs font-bold text-[#FAF7F0]">
                  3
                </span>
                <span>اضغط «إضافة» ليتم تشغيل العرض مباشرة دون إنترنت.</span>
              </li>
            </ol>
          </div>
        </div>
      )}
    </>
  );
};

interface OfflineExportDialogProps {
  isOpen: boolean;
  isExporting: boolean;
  progress: OfflineExportProgress | null;
  result: { fileName: string; sizeBytes: number } | null;
  error: string | null;
  onClose: () => void;
}

export const OfflineExportDialog: React.FC<OfflineExportDialogProps> = ({
  isOpen,
  isExporting,
  progress,
  result,
  error,
  onClose,
}) => {
  if (!isOpen) return null;

  const sizeMb = result ? (result.sizeBytes / (1024 * 1024)).toFixed(2) : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      dir="rtl"
      onClick={() => {
        if (!isExporting) onClose();
      }}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#C59B3B]/35 bg-[#FAF7F0] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between border-b border-[#0E4D36]/10 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0E4D36] text-[#DFC070]">
              {isExporting ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : error ? (
                <X className="h-5 w-5 text-red-300" />
              ) : (
                <CheckCircle2 className="h-5 w-5" />
              )}
            </div>
            <div>
              <h3 className="font-[var(--font-display)] text-base font-bold text-[#0E4D36]">
                {isExporting
                  ? 'تجهيز نسخة العرض دون إنترنت'
                  : error
                    ? 'تعذر تجهيز الحزمة'
                    : 'الحزمة جاهزة للتشغيل دون إنترنت'}
              </h3>
              <p className="text-xs text-[#525B55]">
                جميع الشرائح (15)، الصور، الخطوط المحلية، والحركات مضمنة بالكامل
              </p>
            </div>
          </div>
          {!isExporting && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-[#525B55] hover:bg-[#0E4D36]/10"
              aria-label="إغلاق"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {isExporting && (
          <div className="space-y-3 py-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#0E4D36]">
              <span>{progress?.stageLabel ?? 'جاري التجهيز...'}</span>
              <span className="font-[var(--font-mono)] tabular-nums">
                {progress?.percent ?? 0}%
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#0E4D36]/15">
              <div
                className="h-full rounded-full bg-[#0E4D36] transition-all duration-300"
                style={{ width: `${Math.max(5, progress?.percent ?? 5)}%` }}
              />
            </div>
          </div>
        )}

        {error && !isExporting && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            {error}
          </div>
        )}

        {result && !isExporting && !error && (
          <div className="space-y-4">
            <div className="rounded-xl border border-[#0E4D36]/15 bg-white p-4 text-sm">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-bold text-[#0E4D36]">اسم الملف المحمّل:</span>
                <span className="font-[var(--font-mono)] text-xs text-[#525B55]" dir="ltr">
                  {sizeMb} MB
                </span>
              </div>
              <div className="rounded-lg bg-[#FAF7F0] px-3 py-2 font-bold text-[#1A1D1B]">
                {result.fileName}
              </div>
            </div>

            <div className="space-y-2 rounded-xl border border-[#C59B3B]/30 bg-[#FFFDF7] p-4 text-xs leading-relaxed text-[#1A1D1B]">
              <div className="font-bold text-[#0E4D36]">
                خطوات التشغيل على أي جهاز أمام لجنة المناقشة (عبر USB أو محلياً):
              </div>
              <p>1. انقل ملف الـ ZIP إلى ذاكرة USB وفك الضغط بالكامل في مجلد واحد.</p>
              <p>
                2. للتشغيل الفوري بدون خادم: اضغط ضغطاً مزدوجاً على{' '}
                <strong className="text-[#0E4D36]">تشغيل-العرض-مباشرة.html</strong>.
              </p>
              <p>
                3. أو لتشغيل نسخة PWA الكاملة وشاشة المتحدث الثانية: افتح{' '}
                <strong className="text-[#0E4D36]">تشغيل-سيرفر-محلي-Windows.bat</strong> (أو{' '}
                <strong className="text-[#0E4D36]">.sh</strong> على ماك/لينكس).
              </p>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-[#0E4D36] px-5 py-2 text-xs font-bold text-[#FAF7F0] hover:bg-[#083323]"
              >
                تم
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
