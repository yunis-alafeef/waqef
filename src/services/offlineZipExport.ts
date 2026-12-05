import JSZip from 'jszip';
import { AssetSlotKey, ProjectMetadata, StoredAsset } from '../types/presentation';

interface SiteManifest {
  generatedAt: string;
  files: string[];
}

export interface OfflineExportProgress {
  percent: number;
  stageLabel: string;
}

function escapeJsonForScriptTag(json: string): string {
  return json.replace(/<\/script/gi, '<\\/script');
}

function buildReadmeTxt(metadata: ProjectMetadata): string {
  return [
    '====================================================================',
    `  ${metadata.projectTitle}`,
    '  حزمة التشغيل المحلي الكاملة دون الحاجة إلى إنترنت (Offline Bundle)',
    '====================================================================',
    '',
    'محتويات الحزمة:',
    '  1. تشغيل-العرض-مباشرة.html',
    '     -> نسخة مستقلة متكاملة (HTML واحدة) تضم كافة الشرائح والخطوط',
    '        والحركات والصور المرفوعة دون الحاجة إلى خادم أو اتصال بالإنترنت.',
    '',
    '  2. pwa-server/',
    '     -> نسخة ويب كاملة مع Service Worker وPWA (لتشغيل شاشة المتحدث',
    '        المستقلة على شاشة ثانية والتخزين المؤقت الكامل).',
    '',
    '  3. تشغيل-سيرفر-محلي-Windows.bat / تشغيل-سيرفر-محلي-Mac-Linux.sh',
    '     -> مشغلات بنقرة واحدة لفتح العرض عبر خادم محلي (localhost).',
    '',
    '--------------------------------------------------------------------',
    'طريقة التشغيل أمام لجنة المناقشة:',
    '  • أولاً: فك ضغط ملف الـ ZIP بالكامل إلى مجلد على الجهاز أو فلاش USB.',
    '  • الطريقة الأسرع (تعمل على أي جهاز فوراً بدون برامج):',
    '    اضغط ضغطاً مزدوجاً على الملف: تشغيل-العرض-مباشرة.html',
    '  • الطريقة المتقدمة (لتفعيل PWA ووضع الشاشة الثانية للمتحدث):',
    '    - على نظام ويندوز: شغّل الملف تشغيل-سيرفر-محلي-Windows.bat',
    '    - على نظام ماك/لينكس: شغّل الملف تشغيل-سيرفر-محلي-Mac-Linux.sh',
    '',
    'اختصارات لوحة المفاتيح أثناء العرض:',
    '  • السهم الأيمن / Space : الانتقال للشريحة التالية',
    '  • السهم الأيسر         : الرجوع للشريحة السابقة',
    '  • F                    : تفعيل / إلغاء وضع ملء الشاشة',
    '  • P                    : فتح / إغلاق وضع المتحدث والملاحظات',
    '  • G                    : فتح فهرس الشرائح السريع (15 شريحة)',
    '  • Home / End           : الانتقال لأول / آخر شريحة',
    '  • Esc                  : إغلاق النوافذ المنبثقة أو تخطي ستارة القسم',
    '====================================================================',
    '',
  ].join('\r\n');
}

const WINDOWS_BAT = `@echo off
chcp 65001 >nul
title Waqf Presentation - Offline Launcher
set PORT=4173
echo ============================================================
echo   تشغيل العرض التقديمي محلياً بدون إنترنت
echo ============================================================
echo.

where python >nul 2>nul
if %errorlevel%==0 (
  echo [1/2] Starting local server via Python on http://localhost:%PORT% ...
  start "" "http://localhost:%PORT%"
  python -m http.server %PORT% --directory "%~dp0pwa-server"
  goto :eof
)

where py >nul 2>nul
if %errorlevel%==0 (
  echo [1/2] Starting local server via Python Launcher on http://localhost:%PORT% ...
  start "" "http://localhost:%PORT%"
  py -m http.server %PORT% --directory "%~dp0pwa-server"
  goto :eof
)

where npx >nul 2>nul
if %errorlevel%==0 (
  echo [1/2] Starting local server via Node on http://localhost:%PORT% ...
  start "" "http://localhost:%PORT%"
  npx --yes serve "%~dp0pwa-server" -l %PORT%
  goto :eof
)

echo Python/Node not found. Opening standalone offline presentation directly...
start "" "%~dp0تشغيل-العرض-مباشرة.html"
`;

const UNIX_SH = `#!/usr/bin/env bash
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
PORT=4173

open_url() {
  local url="$1"
  if command -v open >/dev/null 2>&1; then
    open "$url" >/dev/null 2>&1 &
  elif command -v xdg-open >/dev/null 2>&1; then
    xdg-open "$url" >/dev/null 2>&1 &
  fi
}

if command -v python3 >/dev/null 2>&1; then
  echo "Starting local offline server at http://localhost:$PORT ..."
  open_url "http://localhost:$PORT"
  exec python3 -m http.server "$PORT" --directory "$DIR/pwa-server"
elif command -v python >/dev/null 2>&1; then
  echo "Starting local offline server at http://localhost:$PORT ..."
  open_url "http://localhost:$PORT"
  exec python -m http.server "$PORT" --directory "$DIR/pwa-server"
elif command -v npx >/dev/null 2>&1; then
  echo "Starting local offline server at http://localhost:$PORT ..."
  open_url "http://localhost:$PORT"
  exec npx --yes serve "$DIR/pwa-server" -l "$PORT"
else
  echo "No local HTTP runtime found. Opening standalone presentation directly..."
  open_url "$DIR/تشغيل-العرض-مباشرة.html"
fi
`;

export async function buildAndDownloadOfflineZip(
  metadata: ProjectMetadata,
  assets: Partial<Record<AssetSlotKey, StoredAsset>>,
  onProgress?: (progress: OfflineExportProgress) => void
): Promise<{ fileName: string; sizeBytes: number }> {
  const zip = new JSZip();

  onProgress?.({ percent: 8, stageLabel: 'تجهيز البيانات والصور المخصصة...' });

  const seedPayload = JSON.stringify({
    version: 1,
    exportedAt: new Date().toISOString(),
    metadata,
    assets: Object.values(assets).filter(Boolean),
  });

  // 1. Fetch & personalize standalone.html (works via file:// double click!)
  onProgress?.({ percent: 22, stageLabel: 'تجهيز النسخة المستقلة الفورية (HTML)...' });
  const isAlreadyStandalone =
    (typeof __IS_STANDALONE_HTML__ !== 'undefined' && __IS_STANDALONE_HTML__) ||
    window.location.protocol === 'file:';

  let standaloneHtml = '';
  if (!isAlreadyStandalone) {
    try {
      const standaloneRes = await fetch('./offline-pack/standalone.html');
      if (standaloneRes.ok) {
        standaloneHtml = await standaloneRes.text();
      }
    } catch {
      // Fallback below if running inside an extracted offline folder
    }
  }

  if (!standaloneHtml) {
    // Capture current standalone DOM if offline-pack is unavailable (e.g. re-exporting from USB)
    const clonedDoc = document.documentElement.cloneNode(true) as HTMLElement;
    const existingSeed = clonedDoc.querySelector('#waqf-offline-seed');
    existingSeed?.remove();
    standaloneHtml = `<!doctype html>\n${clonedDoc.outerHTML}`;
  }

  const openTag = '<' + 'script id="waqf-offline-seed" type="application/json">';
  const closeTag = '<' + '/script>';
  const seedScript = `${openTag}${escapeJsonForScriptTag(seedPayload)}${closeTag}`;
  const bodyCloseIdx = standaloneHtml.lastIndexOf('</body>');
  if (bodyCloseIdx !== -1) {
    standaloneHtml =
      standaloneHtml.slice(0, bodyCloseIdx) +
      `${seedScript}\n` +
      standaloneHtml.slice(bodyCloseIdx);
  } else {
    standaloneHtml += `\n${seedScript}`;
  }
  zip.file('تشغيل-العرض-مباشرة.html', standaloneHtml);

  // 2. Fetch full multi-file PWA site bundle into pwa-server/
  onProgress?.({ percent: 35, stageLabel: 'جلب ملفات التطبيق والخطوط والأيقونات وService Worker...' });
  let siteManifest: SiteManifest | null = null;
  if (!isAlreadyStandalone) {
    try {
      const manifestRes = await fetch('./offline-pack/site-manifest.json');
      if (manifestRes.ok) {
        siteManifest = (await manifestRes.json()) as SiteManifest;
      }
    } catch {
      siteManifest = null;
    }
  }

  if (siteManifest && siteManifest.files.length > 0) {
    const pwaFolder = zip.folder('pwa-server');
    if (!pwaFolder) {
      throw new Error('تعذر إنشاء مجلد الحزمة المضغوطة');
    }

    pwaFolder.file('offline-seed.json', seedPayload);

    const totalFiles = siteManifest.files.length;
    let fetchedCount = 0;

    // Fetch files in small batches for fast parallel retrieval
    const batchSize = 6;
    for (let i = 0; i < totalFiles; i += batchSize) {
      const batch = siteManifest.files.slice(i, i + batchSize);
      await Promise.all(
        batch.map(async (relPath) => {
          const res = await fetch(`./offline-pack/site/${relPath}`);
          if (!res.ok) {
            throw new Error(`تعذر تحميل الملف: ${relPath}`);
          }
          const buf = await res.arrayBuffer();
          pwaFolder.file(relPath, buf);
          fetchedCount++;
          const ratio = fetchedCount / Math.max(1, totalFiles);
          onProgress?.({
            percent: Math.round(35 + ratio * 45),
            stageLabel: `تجميع الموارد والخطوط (${fetchedCount}/${totalFiles})...`,
          });
        })
      );
    }
  }

  // 3. Add one-click launchers & Arabic instructions
  onProgress?.({ percent: 84, stageLabel: 'إضافة ملفات التشغيل والتعليمات...' });
  zip.file('تشغيل-سيرفر-محلي-Windows.bat', WINDOWS_BAT);
  zip.file('تشغيل-سيرفر-محلي-Mac-Linux.sh', UNIX_SH, { unixPermissions: '755' });
  zip.file('اقرأني-تعليمات-التشغيل.txt', buildReadmeTxt(metadata));

  // 4. Generate ZIP archive
  onProgress?.({ percent: 90, stageLabel: 'ضغط الحزمة النهائية (ZIP)...' });
  const blob = await zip.generateAsync(
    {
      type: 'blob',
      compression: 'DEFLATE',
      compressionOptions: { level: 6 },
    },
    (meta) => {
      onProgress?.({
        percent: Math.round(90 + (meta.percent / 100) * 9),
        stageLabel: 'ضغط الحزمة النهائية (ZIP)...',
      });
    }
  );

  const fileName = 'عرض-الأوقاف-نموذج-إب-دون-إنترنت.zip';
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);

  onProgress?.({ percent: 100, stageLabel: 'اكتمل تجهيز وتحميل النسخة دون إنترنت!' });

  return { fileName, sizeBytes: blob.size };
}
