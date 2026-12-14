'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  getBorderColors,
  ThreeBandTileContent,
  type BorderPaletteTone,
} from './PataBorderBand';

interface PataFrameProps {
  children: React.ReactNode;
  className?: string;
  /** 'dark' = light ground (sankha) with kala/hingula ink; 'light' = dark ground (kala/hingula) */
  tone?: 'dark' | 'light' | 'hingula';
  /** Draw the perimeter framing stroke once on mount (Hero plate) */
  animateOnce?: boolean;
  /** Frame thickness in pixels (default 28px for full three-band museum frame) */
  bandSize?: number;
  /** Legacy prop kept optional for compatibility with existing pages */
  notch?: number;
  /** Legacy prop kept optional for compatibility with existing pages */
  insetGap?: number;
  /** Optional scanned strip URL from /public/ornament */
  scannedStripUrl?: string | null;
}

function CornerMedallion({
  x,
  y,
  size,
  paletteTone,
}: {
  x: number;
  y: number;
  size: number;
  paletteTone: BorderPaletteTone;
}) {
  const c = getBorderColors(paletteTone);
  const half = size / 2;
  const r = size * 0.28;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x="0.75"
        y="0.75"
        width={size - 1.5}
        height={size - 1.5}
        fill={c.outerBg}
        stroke={c.ink}
        strokeWidth="1.25"
      />
      <rect
        x="4"
        y="4"
        width={size - 8}
        height={size - 8}
        fill={c.channelBg}
        stroke={c.inkMuted}
        strokeWidth="0.75"
      />
      {/* 8-petal corner lotus rosette */}
      <g transform={`translate(${half}, ${half})`}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy={-r * 0.72}
            rx={r * 0.34}
            ry={r * 0.56}
            transform={`rotate(${deg})`}
            fill={deg % 90 === 0 ? c.petal : c.center}
            stroke={c.ink}
            strokeWidth="0.45"
          />
        ))}
        <circle cx="0" cy="0" r={r * 0.36} fill={c.bead} stroke={c.ink} strokeWidth="0.5" />
      </g>
    </g>
  );
}

/**
 * Signature 1: Full four-sided three-band Patachitra museum frame.
 * Combines repeatable SVG three-band strips (outer rope/diamond chain,
 * main floral creeper with lotus buds, thin inner line) with dedicated
 * corner lotus medallions. On Hero (`animateOnce`), the perimeter outline
 * draws once on load while the ornamental bands settle cleanly in place.
 */
export default function PataFrame({
  children,
  className = '',
  tone = 'dark',
  animateOnce = false,
  bandSize = 30,
}: PataFrameProps) {
  const rawId = useId();
  const patternPrefix = `pata-frame-${rawId.replace(/:/g, '')}`;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const prefersReducedMotion = useReducedMotion();

  // Map legacy PataFrame tone ('dark' ink on sankha vs 'light' ink on dark/hingula)
  const paletteTone: BorderPaletteTone =
    tone === 'hingula' ? 'hingula' : tone === 'light' ? 'dark' : 'light';
  const colors = getBorderColors(paletteTone);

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

  const b = Math.max(22, Math.min(34, bandSize));
  const scaleFactor = b / 34;
  const shouldAnimate = animateOnce && !prefersReducedMotion;
  const hasMeasured = size.w > b * 2 + 12 && size.h > b * 2 + 12;

  const innerW = Math.max(0, size.w - b * 2);
  const innerH = Math.max(0, size.h - b * 2);

  const outerDrawPath = hasMeasured
    ? `M 1 1 L ${size.w - 1} 1 L ${size.w - 1} ${size.h - 1} L 1 ${size.h - 1} Z`
    : '';
  const innerDrawPath = hasMeasured
    ? `M ${b} ${b} L ${size.w - b} ${b} L ${size.w - b} ${size.h - b} L ${b} ${size.h - b} Z`
    : '';

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      style={{ padding: `${b}px` }}
    >
      {/* Artwork / inner content sits inside the three-band frame */}
      <div className="relative z-10 h-full w-full">{children}</div>

      {/* SSR fallback border before ResizeObserver reports exact pixel dimensions */}
      {!hasMeasured && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            border: `2px solid ${colors.ink}`,
            boxShadow: `inset 0 0 0 ${b - 4}px ${colors.channelBg}, inset 0 0 0 ${b - 3}px ${colors.ink}`,
          }}
        />
      )}

      {hasMeasured && (
        <svg
          aria-hidden="true"
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <pattern
              id={`${patternPrefix}-top`}
              width={96 * scaleFactor}
              height={b}
              patternUnits="userSpaceOnUse"
              patternTransform={`translate(${b}, 0)`}
            >
              <g transform={`scale(${scaleFactor})`}>
                <ThreeBandTileContent tone={paletteTone} />
              </g>
            </pattern>

            <pattern
              id={`${patternPrefix}-bottom`}
              width={96 * scaleFactor}
              height={b}
              patternUnits="userSpaceOnUse"
              patternTransform={`translate(${b}, ${size.h}) scale(1, -1)`}
            >
              <g transform={`scale(${scaleFactor})`}>
                <ThreeBandTileContent tone={paletteTone} />
              </g>
            </pattern>

            <pattern
              id={`${patternPrefix}-left`}
              width={b}
              height={96 * scaleFactor}
              patternUnits="userSpaceOnUse"
              patternTransform={`translate(0, ${b})`}
            >
              <g transform={`translate(${b}, 0) rotate(90) scale(${scaleFactor})`}>
                <ThreeBandTileContent tone={paletteTone} />
              </g>
            </pattern>

            <pattern
              id={`${patternPrefix}-right`}
              width={b}
              height={96 * scaleFactor}
              patternUnits="userSpaceOnUse"
              patternTransform={`translate(${size.w - b}, ${b})`}
            >
              <g transform={`translate(0, 0) rotate(90) scale(${scaleFactor}, ${-scaleFactor})`}>
                <ThreeBandTileContent tone={paletteTone} />
              </g>
            </pattern>
          </defs>

          {/* Ornamental three-band strips + 4 corner lotus medallions */}
          <motion.g
            initial={shouldAnimate ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            transition={
              shouldAnimate
                ? { duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0 }
            }
          >
            {/* Top band */}
            <rect
              x={b}
              y={0}
              width={innerW}
              height={b}
              fill={`url(#${patternPrefix}-top)`}
            />
            {/* Bottom band */}
            <rect
              x={b}
              y={size.h - b}
              width={innerW}
              height={b}
              fill={`url(#${patternPrefix}-bottom)`}
            />
            {/* Left band */}
            <rect
              x={0}
              y={b}
              width={b}
              height={innerH}
              fill={`url(#${patternPrefix}-left)`}
            />
            {/* Right band */}
            <rect
              x={size.w - b}
              y={b}
              width={b}
              height={innerH}
              fill={`url(#${patternPrefix}-right)`}
            />

            {/* Four corner lotus medallions */}
            <CornerMedallion x={0} y={0} size={b} paletteTone={paletteTone} />
            <CornerMedallion
              x={size.w - b}
              y={0}
              size={b}
              paletteTone={paletteTone}
            />
            <CornerMedallion
              x={0}
              y={size.h - b}
              size={b}
              paletteTone={paletteTone}
            />
            <CornerMedallion
              x={size.w - b}
              y={size.h - b}
              size={b}
              paletteTone={paletteTone}
            />
          </motion.g>

          {/* Crisp perimeter & inner draw-once framing strokes */}
          <motion.path
            d={outerDrawPath}
            stroke={colors.ink}
            strokeWidth={1.6}
            vectorEffect="non-scaling-stroke"
            initial={shouldAnimate ? { pathLength: 0, opacity: 0.5 } : false}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={
              shouldAnimate
                ? { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0 }
            }
          />
          <motion.path
            d={innerDrawPath}
            stroke={colors.ink}
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
            initial={shouldAnimate ? { pathLength: 0, opacity: 0.3 } : false}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={
              shouldAnimate
                ? { duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0 }
            }
          />
        </svg>
      )}
    </div>
  );
}
