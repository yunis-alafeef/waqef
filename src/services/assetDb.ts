import { AssetSlotKey, ProjectMetadata, StoredAsset } from '../types/presentation';

const DB_NAME = 'waqf_ibb_presentation_db';
const DB_VERSION = 1;
const ASSETS_STORE = 'assets';
const METADATA_STORE = 'metadata';
const METADATA_RECORD_KEY = 'project_metadata_v1';

export interface AssetSlotConfig {
  key: AssetSlotKey;
  label: string;
  description: string;
  usedInSlides: string;
  recommendedAspect: string;
  notice?: string;
}

export const ASSET_SLOT_CONFIGS: AssetSlotConfig[] = [
  {
    key: 'universityLogo',
    label: 'شعار الجامعة',
    description: 'يظهر في الغلاف الرسمي وخاتمة العرض',
    usedInSlides: 'الشريحة 01، الشريحة 15',
    recommendedAspect: '1:1 أو أفقي بخلفية شفافة',
  },
  {
    key: 'collegeLogo',
    label: 'شعار الكلية',
    description: 'يظهر ضمن الهوية الأكاديمية في الغلاف',
    usedInSlides: 'الشريحة 01',
    recommendedAspect: '1:1 بخلفية شفافة',
  },
  {
    key: 'departmentLogo',
    label: 'شعار القسم',
    description: 'شعار القسم العلمي إن وجد',
    usedInSlides: 'الشريحة 01',
    recommendedAspect: '1:1 بخلفية شفافة',
  },
  {
    key: 'projectLogo',
    label: 'شعار المشروع',
    description: 'الشعار المعتمد للمنصة الرقمية (إن وجد)',
    usedInSlides: 'الشريحة 01، الشريحة 08، الشريحة 15',
    recommendedAspect: '1:1 PNG أو SVG',
  },
  {
    key: 'awqafLogo',
    label: 'شعار الهيئة العامة للأوقاف',
    description: 'ملف الشعار الرسمي المستقل للهيئة',
    usedInSlides: 'الشريحة 01، الشريحة 15',
    recommendedAspect: 'PNG أو SVG رسمي مستقل',
    notice: 'يُرفع ملف الشعار الرسمي بشكل منفصل عند توفره فقط.',
  },
  {
    key: 'waqfDocument',
    label: 'صورة وثيقة وقفية تاريخية',
    description: 'تُستخدم في الافتتاحية السينمائية وشريحة الأرشفة بـ OCR',
    usedInSlides: 'الافتتاحية، الشريحة 01، 02، 12',
    recommendedAspect: '4:3 أو عمودي',
  },
  {
    key: 'propertyPhoto',
    label: 'صورة عقار وقفي',
    description: 'تُستخدم في قصة العقار الافتراضي وتوضيح الأصول',
    usedInSlides: 'الافتتاحية، الشريحة 02',
    recommendedAspect: '16:9 أو 4:3',
  },
  {
    key: 'ibbPhoto',
    label: 'صورة محافظة إب',
    description: 'مشهد بصري لمعالم أو طبيعة محافظة إب كنموذج للدراسة',
    usedInSlides: 'الشريحة 01، الشريحة 04',
    recommendedAspect: '16:9',
  },
  {
    key: 'mapPhoto',
    label: 'خريطة محافظة إب / GIS',
    description: 'خريطة معتمدة أو لقطة توضيحية لمحافظة إب',
    usedInSlides: 'الافتتاحية، الشريحة 13',
    recommendedAspect: '4:3 أو 16:9',
  },
  {
    key: 'previousStudiesPhoto',
    label: 'صورة أو وثيقة الدراسات السابقة',
    description: 'صورة مرجعية مساندة لشريحة الخلفية النظرية',
    usedInSlides: 'الشريحة 06',
    recommendedAspect: '4:3',
  },
  {
    key: 'fieldInspectionPhoto',
    label: 'صورة المعاينة الميدانية',
    description: 'أصل أرشيفي احتياطي للمعاينة الميدانية إن وجدت',
    usedInSlides: 'الأرشيف الاحتياطي',
    recommendedAspect: '16:9 أو 4:3',
  },
];

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB غير مدعوم في هذا المتصفح'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(ASSETS_STORE)) {
        db.createObjectStore(ASSETS_STORE, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(METADATA_STORE)) {
        db.createObjectStore(METADATA_STORE);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('تعذر فتح قاعدة البيانات المحلية'));
  });
}

interface OfflineSeedData {
  metadata?: ProjectMetadata;
  assets?: StoredAsset[];
}

let cachedOfflineSeedPromise: Promise<OfflineSeedData | null> | null = null;

async function getOfflineSeed(): Promise<OfflineSeedData | null> {
  if (cachedOfflineSeedPromise) return cachedOfflineSeedPromise;

  cachedOfflineSeedPromise = (async () => {
    if (typeof document !== 'undefined') {
      const el = document.getElementById('waqf-offline-seed');
      if (el?.textContent?.trim()) {
        try {
          return JSON.parse(el.textContent) as OfflineSeedData;
        } catch {
          // Ignore malformed inline seed
        }
      }
    }

    if (typeof window !== 'undefined' && window.location.protocol !== 'file:') {
      try {
        const res = await fetch('./offline-seed.json', { cache: 'no-store' });
        if (res.ok) {
          return (await res.json()) as OfflineSeedData;
        }
      } catch {
        // Optional file, ignore if absent
      }
    }

    return null;
  })();

  return cachedOfflineSeedPromise;
}

export async function loadAllAssets(): Promise<Partial<Record<AssetSlotKey, StoredAsset>>> {
  const seed = await getOfflineSeed();
  const seedMap: Partial<Record<AssetSlotKey, StoredAsset>> = {};
  if (seed?.assets) {
    for (const item of seed.assets) {
      if (item?.key) seedMap[item.key] = item;
    }
  }

  try {
    const db = await openDatabase();
    const dbMap = await new Promise<Partial<Record<AssetSlotKey, StoredAsset>>>((resolve, reject) => {
      const tx = db.transaction(ASSETS_STORE, 'readonly');
      const store = tx.objectStore(ASSETS_STORE);
      const req = store.getAll();
      req.onsuccess = () => {
        const result: Partial<Record<AssetSlotKey, StoredAsset>> = {};
        for (const item of req.result as StoredAsset[]) {
          result[item.key] = item;
        }
        resolve(result);
      };
      req.onerror = () => reject(req.error);
    });
    return { ...seedMap, ...dbMap };
  } catch {
    return seedMap;
  }
}

export async function saveAsset(asset: StoredAsset): Promise<void> {
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(ASSETS_STORE, 'readwrite');
    const store = tx.objectStore(ASSETS_STORE);
    const req = store.put(asset);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

export async function deleteAsset(key: AssetSlotKey): Promise<void> {
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(ASSETS_STORE, 'readwrite');
    const store = tx.objectStore(ASSETS_STORE);
    const req = store.delete(key);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

const LEGACY_PLACEHOLDER_STUDENT_NAMES = new Set([
  'الطالب الأول',
  'الطالب الثاني',
  'الطالب الثالث',
  'الطالب الرابع',
  'الطالب الخامس',
]);

const LEGACY_PLACEHOLDER_VALUES = {
  supervisorName: new Set(['د. / المشرف الأكاديمي (يُحدّث من استوديو المحتوى)']),
  university: new Set(['الجامعة (تُحدّث من استوديو المحتوى)']),
  college: new Set(['كلية الهندسة وتقنية المعلومات']),
  academicYear: new Set(['2025 – 2026 م']),
};

function mergeStudentsPreservingNames(
  fallbackStudents: ProjectMetadata['students'],
  savedStudents?: ProjectMetadata['students']
): ProjectMetadata['students'] {
  if (!savedStudents || savedStudents.length !== fallbackStudents.length) {
    return fallbackStudents;
  }
  return fallbackStudents.map((def, idx) => {
    const saved = savedStudents[idx];
    const cleanName = saved?.name?.trim();
    const shouldUseSaved = cleanName && !LEGACY_PLACEHOLDER_STUDENT_NAMES.has(cleanName);
    return {
      ...def,
      name: shouldUseSaved ? cleanName : def.name,
    };
  });
}

function resolveMetadataFields(
  base: ProjectMetadata,
  incoming: ProjectMetadata,
  fallback: ProjectMetadata
): ProjectMetadata {
  const pick = (val: string | undefined, legacySet: Set<string>, fb: string) => {
    const trimmed = val?.trim();
    if (!trimmed || legacySet.has(trimmed)) return fb;
    return trimmed;
  };

  return {
    ...base,
    ...incoming,
    supervisorName: pick(
      incoming.supervisorName,
      LEGACY_PLACEHOLDER_VALUES.supervisorName,
      fallback.supervisorName
    ),
    university: pick(incoming.university, LEGACY_PLACEHOLDER_VALUES.university, fallback.university),
    college: pick(incoming.college, LEGACY_PLACEHOLDER_VALUES.college, fallback.college),
    academicYear: pick(
      incoming.academicYear,
      LEGACY_PLACEHOLDER_VALUES.academicYear,
      fallback.academicYear
    ),
    students: mergeStudentsPreservingNames(fallback.students, incoming.students),
    previousStudies:
      incoming.previousStudies?.length &&
      !incoming.previousStudies[0]?.title?.includes('تُدرج من الفصل الأول')
        ? incoming.previousStudies
        : fallback.previousStudies,
    techLayers:
      incoming.techLayers?.length &&
      !incoming.techLayers[0]?.technology?.includes('تُحدد التفاصيل وفق الفصل الثالث')
        ? incoming.techLayers
        : fallback.techLayers,
    timelinePhases:
      incoming.timelinePhases?.length &&
      !incoming.timelinePhases[0]?.phaseTitle?.includes('إعداد الفصول الثلاثة الأولى والتحليل')
        ? incoming.timelinePhases
        : fallback.timelinePhases,
  };
}

export async function loadProjectMetadata(fallback: ProjectMetadata): Promise<ProjectMetadata> {
  const seed = await getOfflineSeed();
  const baseFallback = seed?.metadata
    ? resolveMetadataFields(fallback, seed.metadata, fallback)
    : fallback;

  try {
    const db = await openDatabase();
    const stored = await new Promise<ProjectMetadata | undefined>((resolve, reject) => {
      const tx = db.transaction(METADATA_STORE, 'readonly');
      const store = tx.objectStore(METADATA_STORE);
      const req = store.get(METADATA_RECORD_KEY);
      req.onsuccess = () => resolve(req.result as ProjectMetadata | undefined);
      req.onerror = () => reject(req.error);
    });

    if (!stored) return baseFallback;

    return resolveMetadataFields(baseFallback, stored, fallback);
  } catch {
    return baseFallback;
  }
}

export async function saveProjectMetadata(metadata: ProjectMetadata): Promise<void> {
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(METADATA_STORE, 'readwrite');
    const store = tx.objectStore(METADATA_STORE);
    const req = store.put(metadata, METADATA_RECORD_KEY);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

const ACCEPTED_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/svg+xml',
]);

export function isSupportedImageFile(file: File): boolean {
  if (ACCEPTED_MIME_TYPES.has(file.type.toLowerCase())) return true;
  const ext = file.name.split('.').pop()?.toLowerCase();
  return ext === 'png' || ext === 'jpg' || ext === 'jpeg' || ext === 'webp' || ext === 'svg';
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('تعذر قراءة ملف الصورة'));
    reader.readAsDataURL(file);
  });
}

export async function processImageFile(
  file: File,
  key: AssetSlotKey,
  label: string
): Promise<StoredAsset> {
  if (!isSupportedImageFile(file)) {
    throw new Error('صيغة الملف غير مدعومة. الصيغ المتاحة: PNG, JPG, WebP, SVG');
  }

  const rawDataUrl = await readFileAsDataUrl(file);
  const isSvg =
    file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg');

  if (isSvg) {
    return {
      key,
      label,
      fileName: file.name,
      mimeType: 'image/svg+xml',
      dataUrl: rawDataUrl,
      width: 800,
      height: 800,
      sizeBytes: file.size,
      updatedAt: Date.now(),
    };
  }

  return await new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 1920;
      let targetWidth = img.naturalWidth || 1200;
      let targetHeight = img.naturalHeight || 900;

      if (targetWidth > maxDim || targetHeight > maxDim) {
        const ratio = Math.min(maxDim / targetWidth, maxDim / targetHeight);
        targetWidth = Math.round(targetWidth * ratio);
        targetHeight = Math.round(targetHeight * ratio);
      }

      const needsReencode =
        targetWidth !== img.naturalWidth ||
        targetHeight !== img.naturalHeight ||
        file.size > 1_200_000;

      if (!needsReencode) {
        resolve({
          key,
          label,
          fileName: file.name,
          mimeType: file.type || 'image/png',
          dataUrl: rawDataUrl,
          width: img.naturalWidth,
          height: img.naturalHeight,
          sizeBytes: file.size,
          updatedAt: Date.now(),
        });
        return;
      }

      const canvas = document.createElement('canvas');
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve({
          key,
          label,
          fileName: file.name,
          mimeType: file.type || 'image/png',
          dataUrl: rawDataUrl,
          width: img.naturalWidth,
          height: img.naturalHeight,
          sizeBytes: file.size,
          updatedAt: Date.now(),
        });
        return;
      }

      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
      const outputMime =
        file.type === 'image/png' ? 'image/png' : 'image/webp';
      const optimizedUrl = canvas.toDataURL(outputMime, 0.88);
      const estimatedBytes = Math.round((optimizedUrl.length * 3) / 4);

      resolve({
        key,
        label,
        fileName: file.name,
        mimeType: outputMime,
        dataUrl: optimizedUrl,
        width: targetWidth,
        height: targetHeight,
        sizeBytes: estimatedBytes,
        updatedAt: Date.now(),
      });
    };
    img.onerror = () => reject(new Error('تعذر معالجة الصورة المختارة'));
    img.src = rawDataUrl;
  });
}

export async function exportPresentationBundle(
  metadata: ProjectMetadata,
  assets: Partial<Record<AssetSlotKey, StoredAsset>>
): Promise<string> {
  return JSON.stringify(
    {
      version: 1,
      exportedAt: new Date().toISOString(),
      metadata,
      assets: Object.values(assets).filter(Boolean),
    },
    null,
    2
  );
}
