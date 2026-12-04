import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { AssetSlotKey, ProjectMetadata, StoredAsset } from '../types/presentation';
import {
  HistoricalWaqfDocumentSVG,
  IslamicGeometricLattice,
  SlideAssetImage,
  YemenIbbMap3D,
  YemeniPropertyArchSVG,
} from './visuals/IslamicMotifs';

interface CinematicOpeningProps {
  metadata: ProjectMetadata;
  assets: Partial<Record<AssetSlotKey, StoredAsset>>;
  onComplete: () => void;
}

type OpeningStage = 1 | 2 | 3 | 4 | 5;

export const CinematicOpening: React.FC<CinematicOpeningProps> = ({
  metadata,
  assets,
  onComplete,
}) => {
  const [stage, setStage] = useState<OpeningStage>(1);

  useEffect(() => {
    const timers: number[] = [];
    timers.push(window.setTimeout(() => setStage(2), 2600));
    timers.push(window.setTimeout(() => setStage(3), 5200));
    timers.push(window.setTimeout(() => setStage(4), 7800));
    timers.push(window.setTimeout(() => setStage(5), 11000));
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, []);

  const replay = () => {
    setStage(1);
  };

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#FAF7F0] text-[#1A1D1B]">
      <IslamicGeometricLattice variant="light" opacity={0.04} />

      {/* Subtle gold framing line */}
      <div className="pointer-events-none absolute inset-6 rounded-2xl border border-[#C59B3B]/30" />

      {/* Top academic label */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mb-6 flex items-center gap-3 text-sm font-medium text-[#0E4D36]"
      >
        <span>{metadata.defenseType}</span>
        <span aria-hidden="true" className="text-[#C59B3B]">
          ·
        </span>
        <span className="text-[#525B55]">نموذج محافظة إب</span>
      </motion.div>

      {/* Camera Pan / Stage Sequence */}
      <div className="relative z-10 flex h-[380px] w-full max-w-4xl items-center justify-center px-8">
        <AnimatePresence mode="wait">
          {stage === 1 && (
            <motion.div
              key="stage-document"
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: 1.03 }}
              exit={{ opacity: 0, x: 90, scale: 0.94 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-5"
            >
              <div className="h-[270px] w-[370px] overflow-hidden rounded-xl border border-[#C59B3B]/50 bg-white shadow-xl">
                <SlideAssetImage
                  asset={assets.waqfDocument}
                  alt="وثيقة وقفية تاريخية"
                  fallback={<HistoricalWaqfDocumentSVG />}
                  className="h-full w-full"
                />
              </div>
              <p className="font-[var(--font-display)] text-xl font-semibold text-[#0E4D36]">
                وثيقة وقفية قديمة محفوظة منذ عقود...
              </p>
            </motion.div>
          )}

          {stage === 2 && (
            <motion.div
              key="stage-property"
              initial={{ opacity: 0, x: -90, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1.02 }}
              exit={{ opacity: 0, x: 90, scale: 0.94 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-5"
            >
              <div className="h-[270px] w-[390px] overflow-hidden rounded-xl border border-[#0E4D36]/25 bg-white shadow-xl">
                <SlideAssetImage
                  asset={assets.propertyPhoto}
                  alt="عقار وقفي"
                  fallback={<YemeniPropertyArchSVG />}
                  className="h-full w-full"
                />
              </div>
              <p className="font-[var(--font-display)] text-xl font-semibold text-[#0E4D36]">
                تمثل أصلاً عقارياً قائماً بحاجة إلى حصر وتوثيق دقيق...
              </p>
            </motion.div>
          )}

          {stage === 3 && (
            <motion.div
              key="stage-ibb-map"
              initial={{ opacity: 0, x: -90, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1.02 }}
              exit={{ opacity: 0, scale: 1.08 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-5"
            >
              <div className="h-[280px] w-[440px] overflow-hidden rounded-xl border border-[#C59B3B]/45 bg-[#FAF7F0] p-2 shadow-xl">
                <SlideAssetImage
                  asset={assets.mapPhoto}
                  alt="خريطة محافظة إب"
                  fallback={<YemenIbbMap3D variant="light" />}
                  className="h-full w-full rounded-lg"
                />
              </div>
              <p className="font-[var(--font-display)] text-xl font-semibold text-[#0E4D36]">
                ضمن النطاق الجغرافي لمحافظة إب...
              </p>
            </motion.div>
          )}

          {stage === 4 && (
            <motion.div
              key="stage-question"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl text-center"
            >
              <div className="mx-auto mb-6 h-px w-28 bg-gradient-to-r from-transparent via-[#C59B3B] to-transparent" />
              <h2 className="font-[var(--font-display)] text-3xl leading-[1.6] font-bold text-[#0E4D36] md:text-4xl">
                «كيف نضمن أن تبقى الممتلكات الوقفية موثقة ومحفوظة وقابلة للإدارة والمتابعة؟»
              </h2>
              <div className="mx-auto mt-6 h-px w-28 bg-gradient-to-r from-transparent via-[#C59B3B] to-transparent" />
            </motion.div>
          )}

          {stage === 5 && (
            <motion.div
              key="stage-title"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="flex max-w-4xl flex-col items-center text-center"
            >
              <span className="mb-3 text-sm font-semibold tracking-wide text-[#C59B3B]">
                مقترح مشروع التخرج
              </span>
              <h1 className="font-[var(--font-display)] text-3xl leading-[1.45] font-extrabold text-[#0E4D36] md:text-5xl">
                {metadata.projectTitle}
              </h1>
              <button
                type="button"
                onClick={onComplete}
                className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#0E4D36] px-7 py-3 text-base font-semibold text-[#FAF7F0] shadow-md transition-colors hover:bg-[#1A7553]"
              >
                <span>الدخول إلى الغلاف الرسمي</span>
                <ArrowLeft className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sequence progress indicators & quick controls */}
      <div className="relative z-10 mt-8 flex items-center gap-6">
        <div className="flex items-center gap-2" aria-label="مراحل الافتتاحية">
          {[1, 2, 3, 4, 5].map((step) => (
            <button
              key={step}
              type="button"
              onClick={() => setStage(step as OpeningStage)}
              className={`h-2 rounded-full transition-all ${
                stage === step
                  ? 'w-8 bg-[#0E4D36]'
                  : stage > step
                    ? 'w-3 bg-[#C59B3B]'
                    : 'w-2 bg-[#0E4D36]/20'
              }`}
              aria-label={`المرحلة ${step}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={replay}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525B55] transition-colors hover:text-[#0E4D36]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>إعادة التسلسل</span>
        </button>

        <button
          type="button"
          onClick={onComplete}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#0E4D36]/25 bg-white px-4 py-1.5 text-xs font-semibold text-[#0E4D36] transition-colors hover:bg-[#0E4D36] hover:text-white"
        >
          <span>بدء العرض (الغلاف الرسمي)</span>
          <ArrowLeft className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
