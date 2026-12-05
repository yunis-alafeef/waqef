import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { AssetSlotKey, ProjectMetadata, StoredAsset } from '../types/presentation';
import {
  HistoricalWaqfDocumentSVG,
  IslamicGeometricLattice,
  SlideAssetImage,
  YemenIbbMap3D,
  YemeniPropertyArchSVG,
} from './visuals/IslamicMotifs';
import { EASE_IN_QUICK, EASE_OUT_LUX } from './slides/MotionPrimitives';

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
  const prefersReducedMotion = useReducedMotion();
  const hasTransitionedRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const scheduleStages = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [
      window.setTimeout(() => {
        hasTransitionedRef.current = true;
        setStage(2);
      }, 2400),
      window.setTimeout(() => setStage(3), 4800),
      window.setTimeout(() => setStage(4), 7200),
      window.setTimeout(() => setStage(5), 9800),
    ];
  };

  useEffect(() => {
    scheduleStages();
    return () => timersRef.current.forEach((id) => window.clearTimeout(id));
  }, []);

  const jumpToStage = (nextStage: OpeningStage) => {
    hasTransitionedRef.current = true;
    timersRef.current.forEach((id) => window.clearTimeout(id));
    setStage(nextStage);
  };

  const replay = () => {
    hasTransitionedRef.current = true;
    setStage(1);
    scheduleStages();
  };

  const stageVariants = prefersReducedMotion
    ? {
        enter: { opacity: 0 },
        center: { opacity: 1, transition: { duration: 0.2 } },
        exit: { opacity: 0, transition: { duration: 0.2 } },
      }
    : {
        enter: { opacity: 0, y: 14, scale: 0.985 },
        center: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.6, delay: 0.06, ease: EASE_OUT_LUX },
        },
        exit: {
          opacity: 0,
          y: -10,
          scale: 0.995,
          transition: { duration: 0.35, ease: EASE_IN_QUICK },
        },
      };

  const initialStage1Transition = prefersReducedMotion
    ? { duration: 0.2 }
    : { duration: 0.26, ease: EASE_OUT_LUX };

  return (
    <div className="relative flex h-[810px] w-[1440px] flex-col items-center justify-center overflow-hidden bg-[#FAF7F0] text-[#1A1D1B]">
      <IslamicGeometricLattice variant="light" opacity={0.045} />

      {/* Subtle gold framing line */}
      <div className="pointer-events-none absolute inset-7 rounded-2xl border border-[#C59B3B]/35" />

      {/* Top academic label - visible within first 300ms */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={initialStage1Transition}
        className="relative z-10 mb-8 flex items-center gap-3 text-base font-semibold text-[#0E4D36]"
      >
        <span>{metadata.defenseType}</span>
        <span aria-hidden="true" className="text-[#C59B3B]">
          ·
        </span>
        <span className="text-[#525B55]">نموذج محافظة إب</span>
      </motion.div>

      {/* Camera Pan / Stage Sequence without mode="wait" */}
      <div className="relative z-10 h-[450px] w-full max-w-5xl">
        <AnimatePresence initial={true}>
          {stage === 1 && (
            <motion.div
              key="stage-document"
              initial={
                hasTransitionedRef.current
                  ? stageVariants.enter
                  : prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 8 }
              }
              animate={
                hasTransitionedRef.current
                  ? stageVariants.center
                  : { opacity: 1, y: 0, transition: initialStage1Transition }
              }
              exit={stageVariants.exit}
              style={{ transformOrigin: 'center' }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-12"
            >
              <div className="h-[340px] w-[470px] overflow-hidden rounded-xl border border-[#C59B3B]/55 bg-white shadow-xl">
                <SlideAssetImage
                  asset={assets.waqfDocument}
                  alt="وثيقة وقفية تاريخية"
                  fallback={<HistoricalWaqfDocumentSVG />}
                  className="h-full w-full"
                />
              </div>
              <p className="font-[var(--font-display)] text-2xl font-bold text-[#0E4D36]">
                وثيقة وقفية قديمة محفوظة منذ عقود...
              </p>
            </motion.div>
          )}

          {stage === 2 && (
            <motion.div
              key="stage-property"
              variants={stageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              style={{ transformOrigin: 'center' }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-12"
            >
              <div className="h-[340px] w-[490px] overflow-hidden rounded-xl border border-[#0E4D36]/25 bg-white shadow-xl">
                <SlideAssetImage
                  asset={assets.propertyPhoto}
                  alt="عقار وقفي"
                  fallback={<YemeniPropertyArchSVG />}
                  className="h-full w-full"
                />
              </div>
              <p className="font-[var(--font-display)] text-2xl font-bold text-[#0E4D36]">
                تمثل أصلاً عقارياً قائماً بحاجة إلى حصر وتوثيق دقيق...
              </p>
            </motion.div>
          )}

          {stage === 3 && (
            <motion.div
              key="stage-ibb-map"
              variants={stageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              style={{ transformOrigin: 'center' }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-12"
            >
              <div className="h-[340px] w-[540px] overflow-hidden rounded-xl border border-[#C59B3B]/45 bg-[#FAF7F0] p-3 shadow-xl">
                <SlideAssetImage
                  asset={assets.mapPhoto}
                  alt="خريطة محافظة إب"
                  fallback={<YemenIbbMap3D variant="light" />}
                  className="h-full w-full rounded-lg"
                />
              </div>
              <p className="font-[var(--font-display)] text-2xl font-bold text-[#0E4D36]">
                ضمن النطاق الجغرافي لمحافظة إب...
              </p>
            </motion.div>
          )}

          {stage === 4 && (
            <motion.div
              key="stage-question"
              variants={stageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              style={{ transformOrigin: 'center' }}
              className="absolute inset-0 flex flex-col items-center justify-center px-12 text-center"
            >
              <div className="mx-auto mb-7 h-px w-36 bg-gradient-to-r from-transparent via-[#C59B3B] to-transparent" />
              <h2 className="max-w-4xl font-[var(--font-display)] text-[40px] leading-[1.6] font-bold text-[#0E4D36]">
                «كيف نضمن أن تبقى الممتلكات الوقفية موثقة ومحفوظة وقابلة للإدارة والمتابعة؟»
              </h2>
              <div className="mx-auto mt-7 h-px w-36 bg-gradient-to-r from-transparent via-[#C59B3B] to-transparent" />
            </motion.div>
          )}

          {stage === 5 && (
            <motion.div
              key="stage-title"
              variants={stageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              style={{ transformOrigin: 'center' }}
              className="absolute inset-0 flex flex-col items-center justify-center px-12 text-center"
            >
              <span className="mb-4 text-base font-semibold tracking-wide text-[#C59B3B]">
                مقترح مشروع التخرج
              </span>
              <h1 className="max-w-4xl font-[var(--font-display)] text-[48px] leading-[1.45] font-extrabold text-[#0E4D36]">
                {metadata.projectTitle}
              </h1>
              <button
                type="button"
                onClick={onComplete}
                className="mt-10 inline-flex items-center gap-3 rounded-lg bg-[#0E4D36] px-8 py-3.5 text-lg font-semibold text-[#FAF7F0] shadow-md transition-colors hover:bg-[#1A7553]"
              >
                <span>الدخول إلى الغلاف الرسمي</span>
                <ArrowLeft className="h-5 w-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sequence progress indicators & quick controls */}
      <div className="relative z-10 mt-10 flex items-center gap-8">
        <div className="flex items-center gap-2.5" aria-label="مراحل الافتتاحية">
          {[1, 2, 3, 4, 5].map((step) => (
            <button
              key={step}
              type="button"
              onClick={() => jumpToStage(step as OpeningStage)}
              className={`h-2.5 rounded-full transition-all ${
                stage === step
                  ? 'w-10 bg-[#0E4D36]'
                  : stage > step
                    ? 'w-3.5 bg-[#C59B3B]'
                    : 'w-2.5 bg-[#0E4D36]/20'
              }`}
              aria-label={`المرحلة ${step}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={replay}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#525B55] transition-colors hover:text-[#0E4D36]"
        >
          <RotateCcw className="h-4 w-4" />
          <span>إعادة التسلسل</span>
        </button>

        <button
          type="button"
          onClick={onComplete}
          className="inline-flex items-center gap-2 rounded-lg border border-[#0E4D36]/25 bg-white px-5 py-2 text-sm font-semibold text-[#0E4D36] transition-colors hover:bg-[#0E4D36] hover:text-white"
        >
          <span>بدء العرض (الغلاف الرسمي)</span>
          <ArrowLeft className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
