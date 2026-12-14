'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

interface LookCloserDetail {
  id: 'face' | 'border' | 'brushwork';
  label: string;
  heading: string;
  caption: string;
  scrollTarget: number;
  cropObjectPosition: string;
  cropScale: number;
}

const LOOK_CLOSER_IMAGE = '/demo/look-closer-pata.jpg';
const LOOK_CLOSER_ALT =
  'Reference archival image of an Odisha Patachitra cloth painting on deep hingula red ground showing a classical figure, three-band floral border, and flowering grove';

const DETAILS: LookCloserDetail[] = [
  {
    id: 'face',
    label: 'The gaze',
    heading: 'Elongated lotus eyes and steady ink contours',
    caption:
      'Every figure is drawn freehand with a fine brush — bold lamp-black outlines define the brow, nose ornament, and crown before colour is filled.',
    scrollTarget: 0.35,
    cropObjectPosition: '36% 48%',
    cropScale: 1.9,
  },
  {
    id: 'border',
    label: 'The border',
    heading: 'Three painted bands enclose the cloth',
    caption:
      'A pata begins at its edge: crimson selvage, a repeating floral creeper of rosettes and buds, and an inner track of conch-white beads.',
    scrollTarget: 0.64,
    cropObjectPosition: '12% 14%',
    cropScale: 2.1,
  },
  {
    id: 'brushwork',
    label: 'Brushwork',
    heading: 'Fine stippling across foliage and meadow',
    caption:
      'Tiny single-hair strokes build individual blossoms, spotted deer, and layered leaves directly over the flat crimson ground.',
    scrollTarget: 0.92,
    cropObjectPosition: '78% 56%',
    cropScale: 1.95,
  },
];

function LookCloserScrollStage() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeStop, setActiveStop] = useState<
    'full' | 'face' | 'border' | 'brushwork'
  >('full');

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Motion applies translate before scale: tx = scale * (50 - focalX)%, clamped safely within 50 * (scale - 1)%
  const scale = useTransform(
    scrollYProgress,
    [0, 0.14, 0.3, 0.44, 0.58, 0.72, 0.86, 1],
    [1, 1, 2.25, 2.25, 2.4, 2.4, 2.25, 2.25]
  );
  const x = useTransform(
    scrollYProgress,
    [0, 0.14, 0.3, 0.44, 0.58, 0.72, 0.86, 1],
    ['0%', '0%', '30%', '30%', '62%', '62%', '-56%', '-56%']
  );
  const y = useTransform(
    scrollYProgress,
    [0, 0.14, 0.3, 0.44, 0.58, 0.72, 0.86, 1],
    ['0%', '0%', '2%', '2%', '58%', '58%', '-8%', '-8%']
  );

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.21) {
      setActiveStop('full');
    } else if (latest < 0.5) {
      setActiveStop('face');
    } else if (latest < 0.78) {
      setActiveStop('border');
    } else {
      setActiveStop('brushwork');
    }
  });

  const activeCaption =
    activeStop === 'full'
      ? {
          label: 'Scroll to inspect three details',
          heading: 'Read a Patachitra cloth from the face outward',
          caption:
            'The gaze, the three-band border, and single-hair brushwork — seen up close as you scroll.',
        }
      : (DETAILS.find((detail) => detail.id === activeStop) ?? DETAILS[0]);

  const jumpToProgress = (targetProgress: number) => {
    const el = trackRef.current;
    if (!el || typeof window === 'undefined') return;
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: top + scrollable * targetProgress,
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={trackRef}
      aria-labelledby="look-closer-heading"
      data-surface="dark"
      className="surface-dark relative h-[230vh] md:h-[320vh] bg-kala text-sankha"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden">
        {/* Pinned Full-Screen Painting Viewport */}
        <div className="absolute inset-0 overflow-hidden bg-kala">
          <motion.div
            style={{ scale, x, y, transformOrigin: '50% 50%' }}
            className="relative h-full w-full will-change-transform"
          >
            <Image
              src={LOOK_CLOSER_IMAGE}
              alt={LOOK_CLOSER_ALT}
              fill
              sizes="100vw"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </motion.div>

          {/* Subtle museum edge scrims solely for legible caption contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-kala/85 via-kala/40 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-kala/94 via-kala/65 to-transparent"
          />
        </div>

        {/* Top Curatorial Bar + Keyboard Detail Jump Controls */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1392px] flex-wrap items-center justify-between gap-4 px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
          <h2
            id="look-closer-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl leading-none text-sankha"
          >
            Look closer
          </h2>

          <div
            role="group"
            aria-label="Jump to painting detail"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              onClick={() => jumpToProgress(0)}
              aria-pressed={activeStop === 'full'}
              className={`min-h-[40px] border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                activeStop === 'full'
                  ? 'border-haritala bg-kala/90 text-sankha'
                  : 'border-sankha/35 bg-kala/65 text-sankha/85 hover:border-sankha hover:text-sankha'
              }`}
            >
              Full painting
            </button>
            {DETAILS.map((detail) => {
              const isActive = activeStop === detail.id;
              return (
                <button
                  key={detail.id}
                  type="button"
                  onClick={() => jumpToProgress(detail.scrollTarget)}
                  aria-pressed={isActive}
                  className={`min-h-[40px] border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border-haritala bg-hingula text-sankha'
                      : 'border-sankha/35 bg-kala/65 text-sankha/85 hover:border-sankha hover:text-sankha'
                  }`}
                >
                  {detail.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Caption Stage + Reference Image Notice */}
        <div className="relative z-20 mx-auto w-full max-w-[1392px] px-4 pb-12 sm:px-6 sm:pb-12 lg:px-8 lg:pb-14">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            {/* Single mounted caption keyed by activeStop so text never ghosts */}
            <div className="flex min-h-[132px] w-full max-w-[540px] items-end">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStop}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="w-full"
                >
                  <p className="text-sm font-medium text-haritala">
                    {activeCaption.label}
                  </p>
                  <p className="mt-1.5 font-display text-2xl sm:text-3xl leading-snug text-sankha">
                    {activeCaption.heading}
                  </p>
                  <p className="mt-2 text-sm sm:text-base text-sankha/90">
                    {activeCaption.caption}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Progress bar + mandatory reference caption */}
            <div className="flex flex-col items-start gap-2.5 sm:items-end shrink-0">
              <div
                aria-hidden="true"
                className="h-[2px] w-40 overflow-hidden bg-sankha/25"
              >
                <motion.div
                  style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
                  className="h-full w-full bg-haritala"
                />
              </div>
              <p className="bg-kala/80 px-2.5 py-1 text-xs text-sankha/90">
                Reference image, not KCC work
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LookCloserReducedCrops() {
  return (
    <section
      aria-labelledby="look-closer-heading-reduced"
      data-surface="dark"
      className="surface-dark bg-kala py-16 sm:py-20 lg:py-24 text-sankha"
    >
      <div className="mx-auto max-w-[1392px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="look-closer-heading-reduced"
              className="font-display text-[length:var(--text-display-section)] leading-[0.98] text-sankha"
            >
              Look closer
            </h2>
            <p className="mt-3 max-w-[54ch] text-base sm:text-lg text-sankha/80">
              Three still detail studies of a Patachitra cloth composition —
              face, painted border, and fine brushwork.
            </p>
          </div>
          <p className="text-xs text-sankha/75">Reference image, not KCC work</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {DETAILS.map((detail) => (
            <figure key={detail.id} className="flex flex-col">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-sankha/20 bg-kala-soft">
                <Image
                  src={LOOK_CLOSER_IMAGE}
                  alt={`${detail.label} detail — ${LOOK_CLOSER_ALT}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  referrerPolicy="no-referrer"
                  style={{
                    objectPosition: detail.cropObjectPosition,
                    transform: `scale(${detail.cropScale})`,
                    transformOrigin: detail.cropObjectPosition,
                  }}
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4">
                <p className="text-sm font-medium text-haritala">
                  {detail.label}
                </p>
                <h3 className="mt-1 font-display text-2xl leading-snug text-sankha">
                  {detail.heading}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-sankha/80">
                  {detail.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Signature 2: Look Closer.
 * Mounts the scroll-linked stage only when reduced motion is inactive so
 * Motion's useScroll target ref is always hydrated on the mounted DOM node.
 */
export default function LookCloserSection() {
  const prefersReducedMotion = useReducedMotion();
  return prefersReducedMotion ? (
    <LookCloserReducedCrops />
  ) : (
    <LookCloserScrollStage />
  );
}
