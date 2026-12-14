'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Saree } from '@/content/types';

interface SareesPortraitRailProps {
  sarees: Saree[];
}

function subscribeDesktop(callback: () => void) {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const mq = window.matchMedia('(min-width: 1024px)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getDesktopSnapshot(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(min-width: 1024px)').matches;
}

function getDesktopServerSnapshot(): boolean {
  return false;
}

function DesktopHorizontalRail({ sarees }: { sarees: Saree[] }) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [maxScrollPx, setMaxScrollPx] = useState(0);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxScrollPx(overflow);
    };

    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    ro.observe(track);
    return () => ro.disconnect();
  }, [sarees.length]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0.04, 0.96], [0, -maxScrollPx]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="sarees-rail-heading"
      className="surface-sankha-grain relative h-[250vh]"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-20 pb-8">
        {/* Header Row */}
        <div className="mx-auto w-full max-w-[1392px] px-8">
          <div className="flex items-end justify-between gap-8 border-b border-kala/18 pb-5">
            <div>
              <h2
                id="sarees-rail-heading"
                className="font-display text-[length:var(--text-display-section)] leading-[0.96] tracking-[-0.02em] text-kala"
              >
                Sarees, painted to drape
              </h2>
              <p className="mt-2.5 max-w-[56ch] text-base text-kala-muted">
                Each saree opens into its own scroll of motifs, cloth details,
                and direct studio enquiry — never listed with cart buttons or
                fixed prices.
              </p>
            </div>
            <div className="flex flex-col items-end gap-3 shrink-0">
              <Link
                href="/collection?tab=sarees"
                className="inline-flex min-h-[44px] items-center text-base font-medium text-hingula underline underline-offset-4 transition-colors hover:text-kala"
              >
                View all sarees
              </Link>
              <div
                aria-hidden="true"
                className="h-[2px] w-36 overflow-hidden bg-kala/15"
              >
                <motion.div
                  style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
                  className="h-full w-full bg-hingula"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Portrait Track */}
        <div
          ref={viewportRef}
          className="mt-8 w-full overflow-hidden pl-[max(2rem,calc((100vw-1392px)/2+2rem))] pr-8"
        >
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex w-max items-stretch gap-8 pr-12 will-change-transform"
          >
            {sarees.map((saree) => {
              const img = saree.images[0];
              return (
                <article
                  key={saree.slug}
                  className="group flex w-[380px] xl:w-[420px] shrink-0 flex-col"
                >
                  <Link
                    href={`/collection/${saree.slug}`}
                    className="block focus-visible:outline-2"
                  >
                    <div className="relative h-[50vh] min-h-[340px] max-h-[500px] w-full overflow-hidden border border-kala/20 bg-sankha-deep">
                      {img && (
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          sizes="420px"
                          referrerPolicy="no-referrer"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      )}
                      {img?.isReferenceDemo && (
                        <span className="pointer-events-none absolute right-2.5 bottom-2.5 bg-kala/78 px-2 py-0.5 text-[11px] leading-tight text-sankha">
                          Reference image, not KCC work
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-2xl leading-tight text-kala transition-colors group-hover:text-hingula">
                        {saree.name}
                      </h3>
                    </div>
                    {saree.fabric && (
                      <p className="mt-1 text-sm text-kala-muted">
                        {saree.fabric}
                      </p>
                    )}
                  </Link>
                </article>
              );
            })}

            {/* Architectural closing plate into full collection */}
            <div
              data-surface="dark"
              className="surface-dark flex w-[340px] shrink-0 flex-col justify-between bg-hingula p-8 text-sankha h-[50vh] min-h-[340px] max-h-[500px]"
            >
              <span className="font-odia text-2xl text-haritala" lang="or">
                ପଟ୍ଟଚିତ୍ର
              </span>
              <div>
                <h3 className="font-display text-3xl leading-tight text-sankha">
                  Read every saree in the collection
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-sankha/85">
                  Inspect motif notes, cloth textures, and enquire directly on
                  WhatsApp.
                </p>
                <Link
                  href="/collection?tab=sarees"
                  className="mt-6 inline-flex min-h-[46px] items-center justify-center bg-sankha px-6 py-2.5 text-sm font-medium text-kala transition-colors hover:bg-sankha-deep"
                >
                  Open full collection
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SnapSwipeRail({
  sarees,
  reducedMotion,
}: {
  sarees: Saree[];
  reducedMotion: boolean;
}) {
  const snapRailRef = useRef<HTMLDivElement | null>(null);

  const nudgeSnapRail = (direction: 'prev' | 'next') => {
    const el = snapRailRef.current;
    if (!el) return;
    const distance = Math.round(el.clientWidth * 0.8);
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      aria-labelledby="sarees-rail-heading-snap"
      className="surface-sankha-grain py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1392px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-kala/18 pb-5">
          <div>
            <h2
              id="sarees-rail-heading-snap"
              className="font-display text-[length:var(--text-display-section)] leading-[0.98] text-kala"
            >
              Sarees, painted to drape
            </h2>
            <p className="mt-2.5 max-w-[54ch] text-base text-kala-muted">
              Swipe across the portrait rail and open any saree to read its
              motifs and cloth details.
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <Link
              href="/collection?tab=sarees"
              className="inline-flex min-h-[44px] items-center text-base font-medium text-hingula underline underline-offset-4 hover:text-kala"
            >
              View all sarees
            </Link>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Scroll sarees left"
                onClick={() => nudgeSnapRail('prev')}
                className="inline-flex h-11 w-11 items-center justify-center border border-kala/30 bg-sankha text-kala hover:border-kala"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Scroll sarees right"
                onClick={() => nudgeSnapRail('next')}
                className="inline-flex h-11 w-11 items-center justify-center border border-kala/30 bg-sankha text-kala hover:border-kala"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={snapRailRef}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:px-6 lg:px-8"
      >
        {sarees.map((saree) => {
          const img = saree.images[0];
          return (
            <article
              key={saree.slug}
              className="group w-[82vw] max-w-[380px] sm:w-[54vw] lg:w-[32vw] shrink-0 snap-center"
            >
              <Link
                href={`/collection/${saree.slug}`}
                className="block focus-visible:outline-2"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden border border-kala/20 bg-sankha-deep">
                  {img && (
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 640px) 82vw, (max-width: 1024px) 54vw, 380px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  )}
                  {img?.isReferenceDemo && (
                    <span className="pointer-events-none absolute right-2.5 bottom-2.5 bg-kala/78 px-2 py-0.5 text-[11px] leading-tight text-sankha">
                      Reference image, not KCC work
                    </span>
                  )}
                </div>
                <h3 className="mt-3.5 font-display text-2xl leading-tight text-kala group-hover:text-hingula">
                  {saree.name}
                </h3>
                {saree.fabric && (
                  <p className="mt-1 text-sm text-kala-muted">{saree.fabric}</p>
                )}
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/**
 * Home Section 3: Sarees Large Portrait Rail.
 * Isolates DesktopHorizontalRail (which uses Motion useScroll) from SnapSwipeRail
 * so useScroll's target ref is always hydrated on the mounted element.
 */
export default function SareesPortraitRail({
  sarees,
}: SareesPortraitRailProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getDesktopServerSnapshot
  );

  if (isDesktop && !prefersReducedMotion) {
    return <DesktopHorizontalRail sarees={sarees} />;
  }

  return (
    <SnapSwipeRail sarees={sarees} reducedMotion={prefersReducedMotion} />
  );
}
