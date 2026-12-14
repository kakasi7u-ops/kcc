'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface PataFrameProps {
  children: React.ReactNode;
  className?: string;
  /** 'dark' draws kala ink rules on light sankha; 'light' draws sankha rules on dark hingula/neela */
  tone?: 'dark' | 'light';
  /** Draw the outer and inner rules once on mount (reserved for Hero plate) */
  animateOnce?: boolean;
  /** Corner step notch size in pixels */
  notch?: number;
  /** Gap between outer and inner rules in pixels */
  insetGap?: number;
}

/**
 * Generates a stepped notched-corner closed SVG path inspired by the painted
 * double-rule border of an Odisha pata. Pure geometry, no clip art.
 */
function buildNotchedPath(
  width: number,
  height: number,
  offset: number,
  notch: number
): string {
  const x0 = offset;
  const y0 = offset;
  const x1 = Math.max(offset + 4, width - offset);
  const y1 = Math.max(offset + 4, height - offset);
  const n = Math.max(0, Math.min(notch, (x1 - x0) / 4, (y1 - y0) / 4));

  return [
    `M ${x0 + n} ${y0}`,
    `L ${x1 - n} ${y0}`,
    `L ${x1 - n} ${y0 + n}`,
    `L ${x1} ${y0 + n}`,
    `L ${x1} ${y1 - n}`,
    `L ${x1 - n} ${y1 - n}`,
    `L ${x1 - n} ${y1}`,
    `L ${x0 + n} ${y1}`,
    `L ${x0 + n} ${y1 - n}`,
    `L ${x0} ${y1 - n}`,
    `L ${x0} ${y0 + n}`,
    `L ${x0 + n} ${y0 + n}`,
    'Z',
  ].join(' ');
}

export default function PataFrame({
  children,
  className = '',
  tone = 'dark',
  animateOnce = false,
  notch = 8,
  insetGap = 5,
}: PataFrameProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      setSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    };

    update();

    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const strokeOuter =
    tone === 'dark' ? 'rgba(23, 18, 15, 0.85)' : 'rgba(239, 237, 230, 0.78)';
  const strokeInner =
    tone === 'dark' ? 'rgba(23, 18, 15, 0.42)' : 'rgba(239, 237, 230, 0.36)';

  const outerPath =
    size.w > 24 && size.h > 24
      ? buildNotchedPath(size.w, size.h, 1, notch)
      : '';
  const innerPath =
    size.w > 24 && size.h > 24
      ? buildNotchedPath(size.w, size.h, 1 + insetGap, Math.max(4, notch - 2))
      : '';

  const shouldAnimate = animateOnce && !prefersReducedMotion;

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      style={{
        clipPath:
          notch > 0
            ? `polygon(${notch}px 0, calc(100% - ${notch}px) 0, calc(100% - ${notch}px) ${notch}px, 100% ${notch}px, 100% calc(100% - ${notch}px), calc(100% - ${notch}px) calc(100% - ${notch}px), calc(100% - ${notch}px) 100%, ${notch}px 100%, ${notch}px calc(100% - ${notch}px), 0 calc(100% - ${notch}px), 0 ${notch}px, ${notch}px ${notch}px)`
            : undefined,
      }}
    >
      {children}

      {/* SSR fallback border before ResizeObserver reports exact pixel dimensions */}
      {!outerPath && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            border: `1.5px solid ${strokeOuter}`,
            outline: `1px solid ${strokeInner}`,
            outlineOffset: `-${insetGap + 1}px`,
          }}
        />
      )}

      {outerPath && (
        <svg
          aria-hidden="true"
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <motion.path
            d={outerPath}
            stroke={strokeOuter}
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
            initial={shouldAnimate ? { pathLength: 0, opacity: 0.4 } : false}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={
              shouldAnimate
                ? { duration: 0.56, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0 }
            }
          />
          <motion.path
            d={innerPath}
            stroke={strokeInner}
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
            initial={shouldAnimate ? { pathLength: 0, opacity: 0.25 } : false}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={
              shouldAnimate
                ? { duration: 0.52, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0 }
            }
          />
        </svg>
      )}
    </div>
  );
}
