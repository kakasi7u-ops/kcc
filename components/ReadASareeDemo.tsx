'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import type { Saree } from '@/content/types';
import ArtworkFrame from './ArtworkFrame';
import {
  computeHotspotZoomTransform,
  resolveConfirmedText,
} from '@/lib/content-helpers';

interface ReadASareeDemoProps {
  saree: Saree;
}

/**
 * Home page full-bleed hingula section: "Read a saree".
 * Live example of motif hotspots with static notched square reticles (44px+ hit
 * targets, zero pulsing dots), keyboard arrow/Escape navigation, and
 * GPU-composited transform zoom.
 */
export default function ReadASareeDemo({ saree }: ReadASareeDemoProps) {
  const prefersReducedMotion = useReducedMotion();
  const motifs = saree.motifs ?? [];
  // Start in full view so all hotspot markers on the pallu are visible immediately;
  // selecting any marker or list item zooms smoothly into that motif.
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const pinRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const imageIndex = saree.motifImageIndex ?? 0;
  const targetImage = saree.images[imageIndex] ?? saree.images[0];

  const activeMotif = activeIndex !== null ? motifs[activeIndex] : null;
  const zoom = activeMotif
    ? computeHotspotZoomTransform(activeMotif.x, activeMotif.y, 1.95)
    : { scale: 1, translateXPercent: 0, translateYPercent: 0 };

  const sareeTitle = resolveConfirmedText(saree.name, 'Featured saree title');

  if (!targetImage || motifs.length === 0) {
    return null;
  }

  const handlePinKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (idx + 1) % motifs.length;
      setActiveIndex(next);
      pinRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (idx - 1 + motifs.length) % motifs.length;
      setActiveIndex(prev);
      pinRefs.current[prev]?.focus();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setActiveIndex(null);
    }
  };

  return (
    <section
      aria-labelledby="read-a-saree-heading"
      data-surface="dark"
      className="surface-dark bg-hingula text-sankha py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1392px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left 7 columns: Interactive zoomed saree plate */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden border border-sankha/35 bg-hingula-deep">
              <motion.div
                animate={{
                  scale: zoom.scale,
                  x: `${zoom.translateXPercent}%`,
                  y: `${zoom.translateYPercent}%`,
                }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
                }
                style={{ transformOrigin: '50% 50%' }}
                className="relative w-full will-change-transform"
              >
                <ArtworkFrame
                  image={targetImage}
                  aspectRatio="4 / 3"
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  surface="dark"
                  className="border-0"
                />

                {/* Static notched-square motif reticles (44px+ hit area, keyboard navigable) */}
                {motifs.map((motif, idx) => {
                  const isSelected = activeIndex === idx;
                  return (
                    <button
                      key={`${motif.x}-${motif.y}-${idx}`}
                      ref={(el) => {
                        pinRefs.current[idx] = el;
                      }}
                      type="button"
                      aria-label={`Inspect motif ${idx + 1} of ${motifs.length}: ${motif.title}`}
                      aria-pressed={isSelected}
                      onClick={() =>
                        setActiveIndex((prev) => (prev === idx ? null : idx))
                      }
                      onKeyDown={(e) => handlePinKeyDown(e, idx)}
                      style={{
                        left: `${motif.x}%`,
                        top: `${motif.y}%`,
                      }}
                      className="group/pin absolute -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center focus-visible:outline-2"
                    >
                      <span
                        style={{
                          transform: `scale(${(1 / zoom.scale).toFixed(3)})`,
                        }}
                        className={`flex h-7 w-7 items-center justify-center border text-xs font-medium tabular-nums transition-colors duration-200 ${
                          isSelected
                            ? 'border-haritala bg-kala text-haritala'
                            : 'border-sankha bg-kala/85 text-sankha group-hover/pin:border-haritala'
                        }`}
                      >
                        {idx + 1}
                      </span>
                    </button>
                  );
                })}
              </motion.div>

              {/* Status & reset bar with polite live region */}
              <div className="flex items-center justify-between gap-4 border-t border-sankha/25 bg-hingula-deep px-4 py-2.5 text-sm">
                <span aria-live="polite" className="text-sankha/85">
                  {activeMotif
                    ? `Zoomed to motif ${(activeIndex ?? 0) + 1} of ${motifs.length}`
                    : `Showing full pallu frame · ${motifs.length} motif marks`}
                </span>
                {activeMotif ? (
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    className="min-h-[36px] px-2 text-sm font-medium text-sankha underline underline-offset-4 hover:text-haritala"
                  >
                    Full view
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveIndex(0)}
                    className="min-h-[36px] px-2 text-sm font-medium text-sankha underline underline-offset-4 hover:text-haritala"
                  >
                    Inspect motif 1
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right 5 columns: Story explanation & selectable motif index */}
          <div className="lg:col-span-5">
            <h2
              id="read-a-saree-heading"
              className="font-display text-[length:var(--text-h2)] leading-tight text-sankha"
            >
              Read a saree
            </h2>
            <p className="mt-4 max-w-[50ch] text-base sm:text-lg text-sankha/90 leading-relaxed">
              Every Patachitra saree carries scenes across its pallu and borders.
              Select a mark on the cloth—or use arrow keys—to zoom into that
              detail and read what is painted there.
            </p>
            {sareeTitle && (
              <p className="mt-2 text-sm text-sankha/80">
                Shown: {sareeTitle.text}
              </p>
            )}

            <div className="mt-8 border-t border-sankha/25">
              {motifs.map((motif, idx) => {
                const isSelected = activeIndex === idx;
                return (
                  <div
                    key={`list-${idx}`}
                    className="border-b border-sankha/25"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) => (prev === idx ? null : idx))
                      }
                      aria-expanded={isSelected}
                      className="flex min-h-[52px] w-full items-baseline justify-between gap-4 py-3.5 text-left transition-colors"
                    >
                      <span className="flex items-baseline gap-3">
                        <span
                          className={`text-sm font-medium tabular-nums ${
                            isSelected ? 'text-haritala' : 'text-sankha/75'
                          }`}
                        >
                          {idx + 1}.
                        </span>
                        <span
                          className={`font-display text-lg sm:text-xl ${
                            isSelected ? 'text-sankha' : 'text-sankha/85'
                          }`}
                        >
                          {motif.title}
                        </span>
                      </span>
                      <span className="shrink-0 text-xs text-sankha/80">
                        {isSelected ? 'Zoomed' : 'Inspect'}
                      </span>
                    </button>

                    {isSelected && (
                      <div className="pb-4 pl-7 pr-2">
                        <p className="text-base text-sankha/90 leading-relaxed">
                          {motif.meaning}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <Link
                href={`/collection/${saree.slug}`}
                className="inline-flex min-h-[48px] items-center justify-center bg-sankha px-6 py-3 text-base font-medium text-kala transition-colors hover:bg-sankha-deep"
              >
                Read the full story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
