'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import PataFrame from './PataFrame';
import type { PieceImage } from '@/content/types';

interface HomeHeroProps {
  headline: string;
  intro: string;
  city: string;
  state: string;
  heroSlug: string;
  heroTitle: string;
  heroImage: PieceImage;
  ornamentStripUrl?: string | null;
}

/**
 * Home Section 1: 100svh Exhibition Hero.
 * - Large three-band framed saree artwork on sankha with cloth grain
 * - Three-band border draws once on load; image settles from scale 1.06 -> 1
 * - Monumental Eczar headline (clamp(3rem, 8vw, 8rem)) overlaps the left edge of the frame
 */
export default function HomeHero({
  headline,
  intro,
  city,
  state,
  heroSlug,
  heroTitle,
  heroImage,
  ornamentStripUrl = null,
}: HomeHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative flex min-h-[calc(100svh-70px)] lg:min-h-[calc(100svh-98px)] items-center py-6 sm:py-8 lg:py-10"
    >
      <div className="mx-auto w-full max-w-[1392px] px-4 sm:px-6 lg:px-8">
        <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-0">
          {/* Framed Artwork: leads visually on right 7 columns on desktop, top plate on mobile */}
          <div className="order-1 lg:order-2 lg:col-start-6 lg:col-span-7 lg:row-start-1">
            <div className="mx-auto w-full max-w-[540px] lg:ml-auto lg:mr-0 lg:max-w-[680px]">
              <PataFrame
                tone="dark"
                animateOnce
                bandSize={28}
                scannedStripUrl={ornamentStripUrl}
                className="bg-sankha"
              >
                <Link
                  href={`/collection/${heroSlug}`}
                  className="group relative block w-full overflow-hidden bg-sankha-deep aspect-[4/5] lg:aspect-[5/6] lg:max-h-[calc(100svh-240px)] focus-visible:outline-2"
                >
                  <motion.div
                    initial={prefersReducedMotion ? false : { scale: 1.06 }}
                    animate={{ scale: 1 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 1.15, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="relative h-full w-full will-change-transform"
                  >
                    <Image
                      src={heroImage.src}
                      alt={heroImage.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 92vw, 640px"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </motion.div>

                  {heroImage.isReferenceDemo && (
                    <span className="pointer-events-none absolute right-2.5 bottom-2.5 bg-kala/80 px-2.5 py-1 text-[11px] leading-tight text-sankha">
                      Reference image, not KCC work
                    </span>
                  )}
                </Link>
              </PataFrame>

              <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2 text-sm text-kala-muted">
                <span>{heroTitle}</span>
                <Link
                  href={`/collection/${heroSlug}`}
                  className="font-medium text-kala underline underline-offset-4 transition-colors hover:text-hingula"
                >
                  Read this saree
                </Link>
              </div>
            </div>
          </div>

          {/* Monumental Typography Column: overlaps the left edge of the framed artwork */}
          <div className="order-2 lg:order-1 lg:col-start-1 lg:col-span-8 lg:row-start-1 relative z-20 flex flex-col justify-between lg:pointer-events-none">
            {/* Quiet Odia accent & Bhubaneswar dateline */}
            <div className="flex items-baseline gap-4 lg:mb-6 lg:max-w-[360px] border-b border-kala/20 pb-3 lg:pointer-events-auto">
              <span
                className="font-odia text-2xl sm:text-3xl text-hingula"
                lang="or"
              >
                ପଟ୍ଟଚିତ୍ର
              </span>
              <span className="text-sm text-kala-muted">
                {city}, {state}
              </span>
            </div>

            {/* Overlapping Eczar headline slab breaking across the frame edge */}
            <div className="mt-4 lg:mt-0 relative z-20 surface-sankha-grain pt-2 pb-2 lg:py-4 lg:pr-8 lg:pointer-events-auto lg:w-fit lg:max-w-[780px]">
              <h1
                id="home-hero-heading"
                className="font-display text-[length:var(--text-display-hero)] leading-[0.94] tracking-[-0.025em] text-kala"
              >
                {headline}
              </h1>
            </div>

            {/* Calm body copy & primary actions tucked cleanly into left 5 columns */}
            <div className="mt-4 lg:mt-8 lg:max-w-[430px] lg:pointer-events-auto">
              <p className="text-base sm:text-lg leading-relaxed text-kala-muted">
                {intro}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/collection"
                  className="inline-flex min-h-[48px] items-center justify-center bg-hingula px-7 py-3 text-base font-medium text-sankha transition-colors hover:bg-hingula-deep"
                >
                  Explore collection
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center border border-kala/45 bg-sankha px-7 py-3 text-base font-medium text-kala transition-colors hover:border-kala hover:bg-sankha-deep"
                >
                  Visit studio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
