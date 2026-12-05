import React, { useEffect, useRef, useState } from 'react';

interface ScaledSlideStageProps {
  children: React.ReactNode;
  isFullscreen?: boolean;
  backgroundColor?: string;
}

export const SLIDE_BASE_WIDTH = 1440;
export const SLIDE_BASE_HEIGHT = 810;

export const ScaledSlideStage: React.FC<ScaledSlideStageProps> = ({
  children,
  isFullscreen = false,
  backgroundColor = '#FAF7F0',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number>(0.65);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const rect = el.getBoundingClientRect();
      const padX = isFullscreen ? 0 : 16;
      const padY = isFullscreen ? 0 : 12;
      const availW = Math.max(240, rect.width - padX);
      const availH = Math.max(160, rect.height - padY);
      const nextScale = Math.min(availW / SLIDE_BASE_WIDTH, availH / SLIDE_BASE_HEIGHT);
      setScale(nextScale);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    window.addEventListener('resize', updateScale);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [isFullscreen]);

  const scaledW = Math.round(SLIDE_BASE_WIDTH * scale);
  const scaledH = Math.round(SLIDE_BASE_HEIGHT * scale);

  return (
    <div
      ref={containerRef}
      className="flex h-full w-full items-center justify-center overflow-hidden"
    >
      <div
        style={{
          width: `${scaledW}px`,
          height: `${scaledH}px`,
          backgroundColor,
          transition: 'background-color 300ms ease',
        }}
        className={`relative shrink-0 overflow-hidden ${
          isFullscreen
            ? ''
            : 'rounded-xl border border-[#0E4D36]/15 shadow-[0_18px_48px_rgba(14,77,54,0.13)]'
        }`}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: `${SLIDE_BASE_WIDTH}px`,
            height: `${SLIDE_BASE_HEIGHT}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
