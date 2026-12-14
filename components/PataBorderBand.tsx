'use client';

import { useId } from 'react';

export type BorderPaletteTone = 'light' | 'dark' | 'hingula';

interface PataBorderBandProps {
  /** 'light' = drawn on sankha ground; 'dark' = drawn on kala ground; 'hingula' = drawn on crimson ground */
  tone?: BorderPaletteTone;
  /** Compact height (e.g. under navbar) vs full exhibition frieze (section transitions & footer) */
  density?: 'compact' | 'full';
  /** Flip vertical order so thin inner line sits at top and outer rope band sits at bottom */
  flip?: boolean;
  /** Optional scanned ornament strip path discovered in /public/ornament */
  scannedStripUrl?: string | null;
  className?: string;
}

export function getBorderColors(tone: BorderPaletteTone) {
  if (tone === 'dark') {
    return {
      ink: '#EFEDE6',
      inkMuted: 'rgba(239, 237, 230, 0.45)',
      channelBg: '#221B16',
      outerBg: '#17120F',
      petal: '#8E1F1B',
      petalStroke: '#EFEDE6',
      bud: '#D9A21B',
      leaf: '#3F5A3A',
      center: '#D9A21B',
      bead: '#EFEDE6',
    };
  }
  if (tone === 'hingula') {
    return {
      ink: '#EFEDE6',
      inkMuted: 'rgba(239, 237, 230, 0.5)',
      channelBg: '#731814',
      outerBg: '#5C120F',
      petal: '#EFEDE6',
      petalStroke: '#17120F',
      bud: '#D9A21B',
      leaf: '#EFEDE6',
      center: '#D9A21B',
      bead: '#EFEDE6',
    };
  }
  // 'light' on sankha
  return {
    ink: '#17120F',
    inkMuted: 'rgba(23, 18, 15, 0.48)',
    channelBg: '#E6E1D5',
    outerBg: '#DDD7C7',
    petal: '#8E1F1B',
    petalStroke: '#17120F',
    bud: '#8E1F1B',
    leaf: '#3F5A3A',
    center: '#D9A21B',
    bead: '#EFEDE6',
  };
}

/**
 * Repeatable SVG tile markup for Signature 1: Three-Band Patachitra Border.
 * Tile dimensions: 96 x 34 units (full) or 96 x 18 units (compact).
 *   Band 1: Outer geometric rope & conch-bead diamond chain
 *   Band 2: Main floral creeper (lata) with 6-petal rosettes, lotus buds & leaves
 *   Band 3: Thin inner hairline rule
 */
export function ThreeBandTileContent({
  tone,
  compact = false,
}: {
  tone: BorderPaletteTone;
  compact?: boolean;
}) {
  const c = getBorderColors(tone);

  if (compact) {
    // 96 x 16 compact floral band for underneath the floating navbar
    return (
      <>
        <rect x="0" y="0" width="96" height="16" fill={c.channelBg} />
        {/* Band 1: Outer geometric rope dots */}
        <line x1="0" y1="0.75" x2="96" y2="0.75" stroke={c.ink} strokeWidth="1" />
        {[6, 18, 30, 42, 54, 66, 78, 90].map((cx) => (
          <circle key={cx} cx={cx} cy={3} r="0.9" fill={c.center} />
        ))}
        <line x1="0" y1="5" x2="96" y2="5" stroke={c.inkMuted} strokeWidth="0.6" />

        {/* Band 2: Floral creeper vine with alternating rosette & lotus bud */}
        <path
          d="M 0 9.5 C 12 6.2, 24 6.2, 36 9.5 C 48 12.8, 60 12.8, 72 9.5 C 80 7.2, 88 7.2, 96 9.5"
          fill="none"
          stroke={c.ink}
          strokeWidth="0.95"
        />
        {/* Tiny rosette at x=24 */}
        <g transform="translate(24, 9.2)">
          <circle cx="0" cy="-2.2" r="1.1" fill={c.petal} />
          <circle cx="2" cy="-0.8" r="1.1" fill={c.petal} />
          <circle cx="1.3" cy="1.8" r="1.1" fill={c.petal} />
          <circle cx="-1.3" cy="1.8" r="1.1" fill={c.petal} />
          <circle cx="-2" cy="-0.8" r="1.1" fill={c.petal} />
          <circle cx="0" cy="0" r="1" fill={c.center} />
        </g>
        {/* Pointed lotus bud at x=60 */}
        <g transform="translate(60, 9.5)">
          <path
            d="M -3.5 0 C -2 -2.6, 1.8 -2.8, 4.5 0 C 1.8 2.8, -2 2.6, -3.5 0 Z"
            fill={c.petal}
            stroke={c.ink}
            strokeWidth="0.55"
          />
          <circle cx="0.5" cy="0" r="0.8" fill={c.center} />
        </g>
        {/* Tiny leaf pair at x=84 */}
        <path
          d="M 80 9.2 Q 84 6.4 88 9.2 Q 84 11.4 80 9.2 Z"
          fill={c.leaf}
        />

        {/* Band 3: Thin inner hairline */}
        <line x1="0" y1="13.5" x2="96" y2="13.5" stroke={c.ink} strokeWidth="0.7" />
        <line x1="0" y1="15.4" x2="96" y2="15.4" stroke={c.inkMuted} strokeWidth="0.65" />
      </>
    );
  }

  // Full 96 x 34 three-band museum Patachitra border tile
  return (
    <>
      {/* Band 1: Outer geometric rope / diamond & conch-bead chain (y = 0..9) */}
      <rect x="0" y="0" width="96" height="9" fill={c.outerBg} />
      <line x1="0" y1="0.8" x2="96" y2="0.8" stroke={c.ink} strokeWidth="1.5" />
      {[0, 12, 24, 36, 48, 60, 72, 84].map((x) => (
        <g key={x}>
          {/* Rope diagonal slash */}
          <path
            d={`M ${x + 1} 7.6 L ${x + 5.2} 2.2`}
            stroke={c.inkMuted}
            strokeWidth="0.8"
          />
          {/* Geometric diamond lozenge */}
          <path
            d={`M ${x + 6} 2.2 L ${x + 9.2} 4.9 L ${x + 6} 7.6 L ${x + 2.8} 4.9 Z`}
            fill={x % 24 === 0 ? c.petal : c.center}
            stroke={c.ink}
            strokeWidth="0.6"
          />
          {/* Conch-shell bead dot */}
          <circle cx={x + 12} cy={4.9} r="1.05" fill={c.bead} stroke={c.ink} strokeWidth="0.45" />
        </g>
      ))}
      <line x1="0" y1="9" x2="96" y2="9" stroke={c.ink} strokeWidth="1.15" />

      {/* Band 2: Main floral creeper (lata) with lotus buds & rosettes (y = 9..28) */}
      <rect x="0" y="9" width="96" height="19" fill={c.channelBg} />

      {/* Continuous sinusoidal creeper stem */}
      <path
        d="M 0 18.5 C 12 11.2, 32 11.2, 48 18.5 C 64 25.8, 84 25.8, 96 18.5"
        fill="none"
        stroke={c.ink}
        strokeWidth="1.2"
      />
      {/* Secondary counter-tendril */}
      <path
        d="M 10 15.5 C 15 21.5, 22 23.5, 29 22.2 M 58 21.5 C 65 14.2, 74 13.5, 81 15.2"
        fill="none"
        stroke={c.leaf}
        strokeWidth="1"
      />

      {/* Paired botanical leaves */}
      <path
        d="M 10 14.5 C 6 12, 6 10.5, 11 11.2 C 13.5 11.8, 13.5 14, 10 14.5 Z"
        fill={c.leaf}
        stroke={c.ink}
        strokeWidth="0.45"
      />
      <path
        d="M 35 14.2 C 39 11.2, 42 11.2, 40.5 14.5 C 39.2 16.5, 36.2 16, 35 14.2 Z"
        fill={c.leaf}
        stroke={c.ink}
        strokeWidth="0.45"
      />
      <path
        d="M 55 22.5 C 51 25.2, 48 25.2, 50 22 C 51.4 20.2, 54 20.8, 55 22.5 Z"
        fill={c.leaf}
        stroke={c.ink}
        strokeWidth="0.45"
      />
      <path
        d="M 85 22.2 C 89.5 25, 92 24.5, 89.8 21.2 C 88.2 19.4, 85.8 20.4, 85 22.2 Z"
        fill={c.leaf}
        stroke={c.ink}
        strokeWidth="0.45"
      />

      {/* Full 6-petal Patachitra lotus rosette at x=24, y=18.5 */}
      <g transform="translate(24, 18.5)">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-3.6"
            rx="1.85"
            ry="2.6"
            transform={`rotate(${deg})`}
            fill={c.petal}
            stroke={c.petalStroke}
            strokeWidth="0.55"
          />
        ))}
        <circle cx="0" cy="0" r="2.05" fill={c.center} stroke={c.ink} strokeWidth="0.55" />
        <circle cx="0" cy="0" r="0.7" fill={c.bead} />
      </g>

      {/* Pointed lotus bud (padma-kali) at x=72, y=18.5 */}
      <g transform="translate(72, 18.5) rotate(-18)">
        {/* Outer cupping sepals */}
        <path
          d="M -6.5 0 C -4 -4.5, 1.5 -5, 7 0 C 1.5 5, -4 4.5, -6.5 0 Z"
          fill={c.petal}
          stroke={c.ink}
          strokeWidth="0.65"
        />
        {/* Inner glowing petal highlight */}
        <path
          d="M -3.6 0 C -1.8 -2.3, 1.5 -2.4, 4.6 0 C 1.5 2.4, -1.8 2.3, -3.6 0 Z"
          fill={c.center}
          stroke={c.ink}
          strokeWidth="0.45"
        />
        {/* Bud base calyx */}
        <path
          d="M -7.5 -2.2 L -5 0 L -7.5 2.2 Z"
          fill={c.leaf}
          stroke={c.ink}
          strokeWidth="0.45"
        />
      </g>

      {/* Secondary vertical mini-bud at x=48 */}
      <g transform="translate(48, 13.8)">
        <path
          d="M 0 -3.2 C 2.1 -1.1, 2.1 1.6, 0 3.2 C -2.1 1.6, -2.1 -1.1, 0 -3.2 Z"
          fill={c.bud}
          stroke={c.ink}
          strokeWidth="0.5"
        />
      </g>

      {/* Traditional shankha-bindu stipple dots */}
      <circle cx="4" cy="23.5" r="0.95" fill={c.bead} stroke={c.ink} strokeWidth="0.35" />
      <circle cx="48" cy="24" r="0.95" fill={c.bead} stroke={c.ink} strokeWidth="0.35" />
      <circle cx="92" cy="13.5" r="0.95" fill={c.bead} stroke={c.ink} strokeWidth="0.35" />

      {/* Band 3: Thin inner hairline rule separated by a clean channel (y = 28..34) */}
      <line x1="0" y1="28" x2="96" y2="28" stroke={c.ink} strokeWidth="1.1" />
      <rect x="0" y="28.5" width="96" height="5.5" fill="transparent" />
      <line x1="0" y1="32.6" x2="96" y2="32.6" stroke={c.inkMuted} strokeWidth="0.85" />
    </>
  );
}

/**
 * Full-width horizontal Patachitra three-band border strip.
 * Uses scanned strip from /public/ornament if present, otherwise renders a
 * crisp repeating SVG pattern tile.
 */
export default function PataBorderBand({
  tone = 'light',
  density = 'full',
  flip = false,
  scannedStripUrl = null,
  className = '',
}: PataBorderBandProps) {
  const rawId = useId();
  const patternId = `pata-band-${rawId.replace(/:/g, '')}`;
  const isCompact = density === 'compact';
  const height = isCompact ? 16 : 34;

  if (scannedStripUrl) {
    return (
      <div
        aria-hidden="true"
        className={`w-full overflow-hidden ${flip ? 'scale-y-[-1]' : ''} ${className}`}
        style={{
          height: `${height}px`,
          backgroundImage: `url(${scannedStripUrl})`,
          backgroundRepeat: 'repeat-x',
          backgroundSize: `auto ${height}px`,
          backgroundPosition: 'left center',
        }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none ${className}`}
      style={{ height: `${height}px` }}
    >
      <svg
        width="100%"
        height={height}
        className={`block h-full w-full ${flip ? 'scale-y-[-1]' : ''}`}
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id={patternId}
            width="96"
            height={height}
            patternUnits="userSpaceOnUse"
          >
            <ThreeBandTileContent tone={tone} compact={isCompact} />
          </pattern>
        </defs>
        <rect width="100%" height={height} fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
