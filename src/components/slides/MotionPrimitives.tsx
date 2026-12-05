import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export const EASE_OUT_LUX = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_QUICK = [0.4, 0, 1, 1] as const;
export const EASE_CURTAIN = [0.65, 0, 0.35, 1] as const;
export const KEYNOTE_EASE = EASE_OUT_LUX;

export const revealContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const revealItem = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.38,
      ease: EASE_OUT_LUX,
    },
  },
};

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
  className = '',
  style,
  children,
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (isPrintMode) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  const hiddenState = prefersReducedMotion
    ? { opacity: 0, y: 0 }
    : { opacity: 0, y: 10 };

  const visibleState = { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={hiddenState}
      animate={show ? visibleState : hiddenState}
      transition={{
        duration: prefersReducedMotion ? 0.2 : 0.38,
        delay: show && !prefersReducedMotion ? delay : 0,
        ease: EASE_OUT_LUX,
      }}
      style={style}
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
 * Draws shaft smoothly with pathLength 0 -> 1 over 600ms, then snaps arrowhead into place.
 */
export const KeynoteArrowRTL: React.FC<KeynoteArrowProps> = ({
  show,
  isPrintMode = false,
  color = '#C59B3B',
  size = 'md',
  delay = 0.04,
}) => {
  const prefersReducedMotion = useReducedMotion();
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

  if (prefersReducedMotion) {
    return (
      <motion.div
        className="flex shrink-0 items-center justify-center"
        style={{ width }}
        initial={{ opacity: 0 }}
        animate={{ opacity: show ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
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
      </motion.div>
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
            duration: 0.6,
            delay: show ? delay : 0,
            ease: EASE_OUT_LUX,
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
          initial={{ pathLength: 0, opacity: 0 }}
          animate={
            show
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: 0, opacity: 0 }
          }
          transition={{
            duration: 0.32,
            delay: show ? delay + 0.28 : 0,
            ease: EASE_OUT_LUX,
          }}
        />
      </svg>
    </div>
  );
};
