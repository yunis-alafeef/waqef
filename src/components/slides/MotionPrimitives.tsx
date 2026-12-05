import React from 'react';
import { motion } from 'motion/react';

export const KEYNOTE_EASE = [0.22, 1, 0.36, 1] as const;

interface KeynoteRevealProps {
  show: boolean;
  isPrintMode?: boolean;
  delay?: number;
  direction?: 'up' | 'right' | 'left' | 'scale';
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export const KeynoteReveal: React.FC<KeynoteRevealProps> = ({
  show,
  isPrintMode = false,
  delay = 0,
  direction = 'up',
  className = '',
  style,
  children,
}) => {
  if (isPrintMode) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  const hiddenState =
    direction === 'right'
      ? { opacity: 0, x: 24, y: 0, scale: 0.985 }
      : direction === 'left'
        ? { opacity: 0, x: -24, y: 0, scale: 0.985 }
        : direction === 'scale'
          ? { opacity: 0, x: 0, y: 6, scale: 0.94 }
          : { opacity: 0, x: 0, y: 18, scale: 0.985 };

  return (
    <motion.div
      initial={hiddenState}
      animate={
        show
          ? { opacity: 1, x: 0, y: 0, scale: 1 }
          : hiddenState
      }
      transition={{
        duration: 0.58,
        delay: show ? delay : 0,
        ease: KEYNOTE_EASE,
      }}
      style={{ willChange: 'transform, opacity', ...style }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface KeynoteArrowProps {
  show: boolean;
  isPrintMode?: boolean;
  color?: string;
  size?: 'sm' | 'md';
  delay?: number;
}

/**
 * Silky SVG directional arrow (RTL: points leftwards from right card to left card)
 * Draws shaft smoothly, then snaps arrowhead into place with a travelling golden bead.
 */
export const KeynoteArrowRTL: React.FC<KeynoteArrowProps> = ({
  show,
  isPrintMode = false,
  color = '#C59B3B',
  size = 'md',
  delay = 0.08,
}) => {
  const width = size === 'sm' ? 24 : 34;
  const height = size === 'sm' ? 20 : 24;

  if (isPrintMode) {
    return (
      <div className="flex shrink-0 items-center justify-center" style={{ width }}>
        <svg viewBox="0 0 36 24" width={width} height={height} aria-hidden="true">
          <path
            d="M33 12 L6 12"
            fill="none"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M13 6 L5 12 L13 18"
            fill="none"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex shrink-0 items-center justify-center" style={{ width }}>
      <svg viewBox="0 0 36 24" width={width} height={height} aria-hidden="true">
        {/* Subtle guide track */}
        <line
          x1="33"
          y1="12"
          x2="6"
          y2="12"
          stroke={color}
          strokeOpacity="0.14"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Animated shaft */}
        <motion.path
          d="M33 12 L6 12"
          fill="none"
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={
            show
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: 0, opacity: 0 }
          }
          transition={{
            duration: 0.42,
            delay: show ? delay : 0,
            ease: KEYNOTE_EASE,
          }}
        />

        {/* Animated arrowhead tip */}
        <motion.path
          d="M13 6 L5 12 L13 18"
          fill="none"
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0, scale: 0.8 }}
          animate={
            show
              ? { pathLength: 1, opacity: 1, scale: 1 }
              : { pathLength: 0, opacity: 0, scale: 0.8 }
          }
          transition={{
            duration: 0.28,
            delay: show ? delay + 0.24 : 0,
            ease: KEYNOTE_EASE,
          }}
        />

        {/* Subtle travelling pulse bead */}
        {show && (
          <motion.circle
            cy="12"
            r="2.4"
            fill={color}
            initial={{ cx: 33, opacity: 0 }}
            animate={{ cx: [33, 6], opacity: [0, 1, 0] }}
            transition={{
              duration: 0.55,
              delay: delay + 0.05,
              ease: KEYNOTE_EASE,
            }}
          />
        )}
      </svg>
    </div>
  );
};
