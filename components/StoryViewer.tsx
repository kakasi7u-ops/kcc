'use client';

import { useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import * as Dialog from '@radix-ui/react-dialog';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MessageCircle, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { CollectionPiece } from '@/content/types';
import { siteConfig } from '@/content/site';
import PataFrame from './PataFrame';
import ArtworkFrame from './ArtworkFrame';
import {
  buildPieceEnquiryMessage,
  buildWhatsAppUrl,
  computeHotspotZoomTransform,
  filterConfirmedColours,
  filterConfirmedMotifs,
  formatRoleLabel,
  getNextHotspotIndex,
  getNextPieceInCollection,
  getVisibleChapters,
  resolveConfirmedText,
  shouldShowArtisan,
  type StoryChapterId,
} from '@/lib/content-helpers';

interface StoryViewerProps {
  piece: CollectionPiece;
}

interface TouchPinchState {
  initialDistance: number;
  initialScale: number;
  panStartX: number;
  panStartY: number;
  initialPanX: number;
  initialPanY: number;
  mode: 'none' | 'pinch' | 'pan';
}

function getTouchDistance(t1: React.Touch, t2: React.Touch): number {
  const dx = t2.clientX - t1.clientX;
  const dy = t2.clientY - t1.clientY;
  return Math.hypot(dx, dy);
}

function subscribeDesktopMedia(callback: () => void) {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return () => {};
  }
  const mq = window.matchMedia('(min-width: 1024px)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getDesktopSnapshot(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return true;
  return window.matchMedia('(min-width: 1024px)').matches;
}

function getDesktopServerSnapshot(): boolean {
  return true;
}

function chapterLabel(id: StoryChapterId, kind: 'saree' | 'painting'): string {
  switch (id) {
    case 'tale':
      return 'The tale';
    case 'motifs':
      return 'Read the motifs';
    case 'coloursAndCloth':
      return kind === 'saree' ? 'Colours and cloth' : 'Colours and surface';
    case 'hands':
      return 'The hands';
    case 'care':
      return 'Care';
  }
}

/**
 * Signature Feature: Story View (/collection/[slug]).
 * - Desktop (>= 1024px): artwork pinned left inside notched double-rule PataFrame;
 *   editorial chapters unroll on the right like a scroll.
 * - Hotspots work via click, tap, and keyboard (Arrow keys, Home, End, Escape).
 * - Mobile (< 1024px): pinch-zoom + double-tap image first; tappable hotspots
 *   open an accessible bottom sheet; chapters stacked below.
 * - Chapters and fields without confirmed data stay hidden in production.
 */
export default function StoryViewer({ piece }: StoryViewerProps) {
  const prefersReducedMotion = useReducedMotion();
  const motifs = filterConfirmedMotifs(piece.motifs);
  const confirmedColours = filterConfirmedColours(piece.colours);
  const motifImageIndex = piece.motifImageIndex ?? 0;
  const visibleChapters = getVisibleChapters(piece);
  const nextPiece = getNextPieceInCollection(piece);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedMotifIndex, setSelectedMotifIndex] = useState<number | null>(
    null
  );
  const [sheetOpen, setSheetOpen] = useState(false);
  const isDesktop = useSyncExternalStore(
    subscribeDesktopMedia,
    getDesktopSnapshot,
    getDesktopServerSnapshot
  );

  const pinRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastTapRef = useRef<number>(0);

  // Mobile pinch-zoom & pan state
  const [pinchScale, setPinchScale] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const touchRef = useRef<TouchPinchState>({
    initialDistance: 0,
    initialScale: 1,
    panStartX: 0,
    panStartY: 0,
    initialPanX: 0,
    initialPanY: 0,
    mode: 'none',
  });

  const currentImage = piece.images[activeImageIndex] ?? piece.images[0];
  const showingMotifPlate =
    motifs.length > 0 && activeImageIndex === motifImageIndex;
  const activeMotif =
    selectedMotifIndex !== null ? motifs[selectedMotifIndex] : null;

  const hotspotZoom =
    isDesktop && activeMotif && showingMotifPlate
      ? computeHotspotZoomTransform(activeMotif.x, activeMotif.y, 2.15)
      : { scale: 1, translateXPercent: 0, translateYPercent: 0 };

  const handleSelectMotif = (idx: number, openSheetOnMobile: boolean) => {
    if (activeImageIndex !== motifImageIndex) {
      setActiveImageIndex(motifImageIndex);
    }
    setPinchScale(1);
    setPanOffset({ x: 0, y: 0 });

    if (isDesktop) {
      setSelectedMotifIndex((prev) => (prev === idx ? null : idx));
    } else {
      setSelectedMotifIndex(idx);
      if (openSheetOnMobile) {
        setSheetOpen(true);
      }
    }
  };

  const handlePinKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (motifs.length === 0) return;

    if (
      e.key === 'ArrowRight' ||
      e.key === 'ArrowDown' ||
      e.key === 'ArrowLeft' ||
      e.key === 'ArrowUp' ||
      e.key === 'Home' ||
      e.key === 'End'
    ) {
      e.preventDefault();
      const direction =
        e.key === 'Home'
          ? 'first'
          : e.key === 'End'
            ? 'last'
            : e.key === 'ArrowRight' || e.key === 'ArrowDown'
              ? 'next'
              : 'prev';
      const nextIdx = getNextHotspotIndex(idx, motifs.length, direction);
      setSelectedMotifIndex(nextIdx);
      pinRefs.current[nextIdx]?.focus();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setSelectedMotifIndex(null);
      setSheetOpen(false);
    }
  };

  const handleRoleSwitch = (idx: number) => {
    setActiveImageIndex(idx);
    if (idx !== motifImageIndex) {
      setSelectedMotifIndex(null);
      setSheetOpen(false);
    }
    setPinchScale(1);
    setPanOffset({ x: 0, y: 0 });
  };

  const resetView = () => {
    setSelectedMotifIndex(null);
    setPinchScale(1);
    setPanOffset({ x: 0, y: 0 });
  };

  // Mobile pinch-zoom, double-tap zoom, and pan handlers
  // Keeps native vertical page scroll completely free when pinchScale === 1
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (isDesktop) return;
    if (e.touches.length === 2) {
      touchRef.current = {
        ...touchRef.current,
        initialDistance: getTouchDistance(e.touches[0], e.touches[1]),
        initialScale: pinchScale,
        mode: 'pinch',
      };
    } else if (e.touches.length === 1) {
      const target = e.target as HTMLElement;
      const isPinButton = Boolean(target.closest('button'));
      const now = Date.now();
      if (!isPinButton && now - lastTapRef.current < 280) {
        const nextScale = pinchScale > 1.05 ? 1 : 2;
        setPinchScale(nextScale);
        if (nextScale === 1) setPanOffset({ x: 0, y: 0 });
        lastTapRef.current = 0;
        return;
      }
      lastTapRef.current = now;

      if (pinchScale > 1.02) {
        touchRef.current = {
          ...touchRef.current,
          panStartX: e.touches[0].clientX,
          panStartY: e.touches[0].clientY,
          initialPanX: panOffset.x,
          initialPanY: panOffset.y,
          mode: 'pan',
        };
      } else {
        touchRef.current.mode = 'none';
      }
    } else {
      touchRef.current.mode = 'none';
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (isDesktop) return;
    if (e.touches.length === 2 && touchRef.current.mode === 'pinch') {
      const dist = getTouchDistance(e.touches[0], e.touches[1]);
      if (touchRef.current.initialDistance > 0) {
        const nextScale = Math.max(
          1,
          Math.min(
            3,
            touchRef.current.initialScale *
              (dist / touchRef.current.initialDistance)
          )
        );
        setPinchScale(Number(nextScale.toFixed(2)));
        if (nextScale <= 1.02) {
          setPanOffset({ x: 0, y: 0 });
        }
      }
    } else if (
      e.touches.length === 1 &&
      touchRef.current.mode === 'pan' &&
      pinchScale > 1.02
    ) {
      const dx = e.touches[0].clientX - touchRef.current.panStartX;
      const dy = e.touches[0].clientY - touchRef.current.panStartY;
      const maxPan = 110 * (pinchScale - 1);
      setPanOffset({
        x: Math.max(-maxPan, Math.min(maxPan, touchRef.current.initialPanX + dx)),
        y: Math.max(-maxPan, Math.min(maxPan, touchRef.current.initialPanY + dy)),
      });
    }
  };

  const handleTouchEnd = () => {
    touchRef.current.mode = 'none';
    if (pinchScale < 1.05) {
      setPinchScale(1);
      setPanOffset({ x: 0, y: 0 });
    }
  };

  const nameResolved = resolveConfirmedText(piece.name, 'Piece title');
  const displayName = nameResolved?.text ?? piece.name;
  const materialValue = piece.kind === 'saree' ? piece.fabric : piece.surface;
  const materialResolved = resolveConfirmedText(
    materialValue,
    piece.kind === 'saree' ? 'Fabric' : 'Surface'
  );
  const dimensionsResolved =
    piece.kind === 'painting' && piece.dimensions
      ? resolveConfirmedText(piece.dimensions, 'Dimensions')
      : null;
  const themeResolved = piece.theme?.trim()
    ? resolveConfirmedText(piece.theme, 'Theme')
    : null;
  const artisanVillageResolved = piece.artisan?.village
    ? resolveConfirmedText(piece.artisan.village, 'Village')
    : null;

  const enquiryMessage = buildPieceEnquiryMessage(
    displayName,
    piece.kind,
    siteConfig.brandName
  );
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    enquiryMessage
  );
  const whatsappPending = resolveConfirmedText(
    siteConfig.contact.whatsappNumber,
    'Studio WhatsApp number'
  );

  const backHref =
    piece.kind === 'painting' ? '/collection?tab=paintings' : '/collection';
  const categoryLabel = piece.kind === 'painting' ? 'Paintings' : 'Sarees';
  const enquiryButtonLabel =
    piece.kind === 'painting'
      ? 'Enquire about this painting'
      : 'Enquire about this saree';

  const canShowArtisan = shouldShowArtisan(piece.artisan);

  const chapterMotionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, clipPath: 'inset(0% 0% 10% 0%)' },
        whileInView: { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
      };

  const nextPieceTitle = nextPiece
    ? resolveConfirmedText(nextPiece.name, 'Next piece')?.text ?? nextPiece.name
    : null;

  return (
    <div className="mx-auto max-w-[1392px] px-4 pt-6 pb-20 sm:px-6 sm:pt-10 lg:px-8 lg:pt-12 lg:pb-28">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-kala-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link
              href="/collection"
              className="hover:text-hingula underline-offset-4 hover:underline"
            >
              Collection
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href={backHref}
              className="hover:text-hingula underline-offset-4 hover:underline"
            >
              {categoryLabel}
            </Link>
          </li>
        </ol>
      </nav>

      {/* Mobile title above image (< 1024px) */}
      <div className="mb-6 lg:hidden">
        <h1 className="font-display text-[length:var(--text-h1-inner)] leading-tight text-kala">
          {displayName}
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-kala-muted">
          {materialResolved && (
            <span className={materialResolved.isPending ? 'italic' : ''}>
              {materialResolved.text}
            </span>
          )}
          {themeResolved && !themeResolved.isPending && (
            <>
              {materialResolved && <span aria-hidden="true">·</span>}
              <span className="bg-patra px-2 py-0.5 text-xs font-medium text-sankha">
                {themeResolved.text}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Main 12-column Story View layout */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* LEFT (cols 1-6): Pinned double-rule artwork viewport */}
        <div className="lg:sticky lg:top-24 lg:col-span-6">
          <PataFrame
            tone="dark"
            notch={10}
            insetGap={6}
            className="bg-sankha p-3 sm:p-4"
          >
            <div
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className="relative overflow-hidden bg-sankha-deep"
              style={{
                touchAction: !isDesktop && pinchScale > 1.02 ? 'none' : 'pan-y',
              }}
            >
              <motion.div
                layoutId={
                  prefersReducedMotion
                    ? undefined
                    : `piece-artwork-${piece.slug}`
                }
                animate={
                  isDesktop
                    ? {
                        scale: hotspotZoom.scale,
                        x: `${hotspotZoom.translateXPercent}%`,
                        y: `${hotspotZoom.translateYPercent}%`,
                      }
                    : {
                        scale: pinchScale,
                        x: panOffset.x,
                        y: panOffset.y,
                      }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : isDesktop
                      ? { duration: 0.44, ease: [0.22, 1, 0.36, 1] }
                      : { duration: 0.16, ease: 'easeOut' }
                }
                style={{ transformOrigin: '50% 50%' }}
                className="relative w-full will-change-transform"
              >
                {currentImage && (
                  <ArtworkFrame
                    image={currentImage}
                    aspectRatio={currentImage.aspectRatio ?? '3 / 4'}
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    priority
                    className="border-0"
                  />
                )}

                {/* Motif hotspot markers (keyboard Arrow/Home/End/Escape + click/tap) */}
                {showingMotifPlate &&
                  motifs.map((motif, idx) => {
                    const isSelected = selectedMotifIndex === idx;
                    return (
                      <button
                        key={`story-pin-${idx}`}
                        ref={(el) => {
                          pinRefs.current[idx] = el;
                        }}
                        type="button"
                        aria-label={`Read motif ${idx + 1} of ${motifs.length}: ${motif.title}`}
                        aria-pressed={isSelected}
                        onClick={() => handleSelectMotif(idx, true)}
                        onKeyDown={(e) => handlePinKeyDown(e, idx)}
                        style={{
                          left: `${motif.x}%`,
                          top: `${motif.y}%`,
                        }}
                        className="group/pin absolute -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center focus-visible:outline-2"
                      >
                        <span
                          style={{
                            transform: `scale(${
                              isDesktop
                                ? (1 / hotspotZoom.scale).toFixed(3)
                                : (1 / pinchScale).toFixed(3)
                            })`,
                          }}
                          className={`flex h-7 w-7 items-center justify-center border text-xs font-medium tabular-nums transition-colors duration-200 ${
                            isSelected
                              ? 'border-haritala bg-hingula text-sankha'
                              : 'border-kala bg-sankha text-kala group-hover/pin:border-hingula group-hover/pin:bg-hingula group-hover/pin:text-sankha'
                          }`}
                        >
                          {idx + 1}
                        </span>
                      </button>
                    );
                  })}
              </motion.div>
            </div>

            {/* Artwork status & zoom controls bar */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-kala/15 pt-3 text-sm text-kala-muted">
              <div aria-live="polite" className="flex items-center gap-2">
                <span>
                  {isDesktop && activeMotif && showingMotifPlate
                    ? `Motif ${(selectedMotifIndex ?? 0) + 1} of ${motifs.length}: ${activeMotif.title}`
                    : !isDesktop && pinchScale > 1.02
                      ? `Zoomed ${pinchScale.toFixed(1)}×`
                      : showingMotifPlate
                        ? `${motifs.length} motif ${motifs.length === 1 ? 'mark' : 'marks'} · click or use arrow keys`
                        : formatRoleLabel(currentImage?.role ?? 'full')}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Mobile accessible zoom controls alongside pinch-zoom & double-tap */}
                <div className="flex items-center gap-1 lg:hidden">
                  <button
                    type="button"
                    aria-label="Zoom out image"
                    disabled={pinchScale <= 1}
                    onClick={() => {
                      const next = Math.max(
                        1,
                        Number((pinchScale - 0.5).toFixed(2))
                      );
                      setPinchScale(next);
                      if (next <= 1) setPanOffset({ x: 0, y: 0 });
                    }}
                    className="inline-flex h-11 w-11 items-center justify-center border border-kala/20 text-kala disabled:opacity-35"
                  >
                    <ZoomOut className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom in image"
                    disabled={pinchScale >= 3}
                    onClick={() =>
                      setPinchScale(
                        Math.min(3, Number((pinchScale + 0.5).toFixed(2)))
                      )
                    }
                    className="inline-flex h-11 w-11 items-center justify-center border border-kala/20 text-kala disabled:opacity-35"
                  >
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {((isDesktop && activeMotif) ||
                  (!isDesktop && pinchScale > 1.02)) && (
                  <button
                    type="button"
                    onClick={resetView}
                    className="inline-flex min-h-[36px] items-center gap-1.5 px-2 text-sm font-medium text-hingula underline underline-offset-4 hover:text-kala"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Full view</span>
                  </button>
                )}
              </div>
            </div>
          </PataFrame>

          {/* Image role selector strip directly below plate */}
          {piece.images.length > 1 && (
            <div
              role="group"
              aria-label="Choose photograph angle"
              className="mt-4 flex flex-wrap gap-2"
            >
              {piece.images.map((img, idx) => {
                const isActive = idx === activeImageIndex;
                const hasMotifsHere =
                  motifs.length > 0 && idx === motifImageIndex;
                return (
                  <button
                    key={`${img.role}-${idx}`}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleRoleSwitch(idx)}
                    className={`min-h-[44px] border px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border-kala bg-kala text-sankha'
                        : 'border-kala/25 bg-sankha text-kala hover:border-kala'
                    }`}
                  >
                    {formatRoleLabel(img.role)}
                    {hasMotifsHere ? ' · Motifs' : ''}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* RIGHT (cols 7-12): Unrolling editorial scroll manuscript */}
        <div className="lg:col-span-6 lg:pl-4">
          {/* Desktop H1 header */}
          <header className="hidden lg:block pb-6">
            <h1 className="font-display text-[length:var(--text-h1-inner)] leading-[1.1] text-kala">
              {displayName}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-base text-kala-muted">
              {materialResolved && (
                <span className={materialResolved.isPending ? 'italic' : ''}>
                  {materialResolved.text}
                </span>
              )}
              {typeof piece.daysToMake === 'number' && (
                <>
                  {materialResolved && <span aria-hidden="true">·</span>}
                  <span>{piece.daysToMake} days of painting</span>
                </>
              )}
              {themeResolved && !themeResolved.isPending && (
                <span className="bg-patra px-2.5 py-0.5 text-xs font-medium text-sankha">
                  {themeResolved.text}
                </span>
              )}
            </div>
          </header>

          {/* Quiet typographic chapter index (unboxed text, lists only visible chapters) */}
          {visibleChapters.length > 1 && (
            <nav
              aria-label="Story chapters"
              className="pb-5 text-sm text-kala-muted"
            >
              <ul className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                {visibleChapters.map((chapterId, idx) => (
                  <li key={chapterId} className="inline-flex items-center gap-2.5">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <a
                      href={`#chapter-${chapterId}`}
                      className="inline-flex min-h-[32px] items-center underline-offset-4 hover:text-hingula hover:underline"
                    >
                      {chapterLabel(chapterId, piece.kind)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* Chapters — render ONLY those that have data */}
          <div className="divide-y divide-kala/20 border-t border-kala/20">
            {/* Chapter 1: The tale */}
            {visibleChapters.includes('tale') && piece.tale && (
              <section
                id="chapter-tale"
                aria-labelledby="heading-tale"
                className="scroll-mt-28 py-8 sm:py-10"
              >
                <h2
                  id="heading-tale"
                  className="font-display text-2xl sm:text-3xl text-kala"
                >
                  The tale
                </h2>
                <p className="mt-4 prose-measure text-base sm:text-lg leading-relaxed text-kala/90">
                  {piece.tale}
                </p>
              </section>
            )}

            {/* Chapter 2: Read the motifs */}
            {visibleChapters.includes('motifs') && motifs.length > 0 && (
              <motion.section
                {...chapterMotionProps}
                id="chapter-motifs"
                aria-labelledby="heading-motifs"
                className="scroll-mt-28 py-8 sm:py-10"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2
                    id="heading-motifs"
                    className="font-display text-2xl sm:text-3xl text-kala"
                  >
                    Read the motifs
                  </h2>
                  <div className="flex items-center gap-3 text-sm text-kala-muted">
                    {!showingMotifPlate ? (
                      <button
                        type="button"
                        onClick={() => handleRoleSwitch(motifImageIndex)}
                        className="font-medium text-hingula underline underline-offset-4 hover:text-kala"
                      >
                        Show {formatRoleLabel(piece.images[motifImageIndex]?.role ?? 'pallu').toLowerCase()} marks
                      </button>
                    ) : isDesktop && activeMotif ? (
                      <button
                        type="button"
                        onClick={resetView}
                        className="font-medium text-hingula underline underline-offset-4 hover:text-kala"
                      >
                        Reset to full view
                      </button>
                    ) : (
                      <span>
                        {isDesktop
                          ? 'Select a motif to zoom the image'
                          : 'Tap a motif on the cloth or below'}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 divide-y divide-kala/15 border-t border-b border-kala/15">
                  {motifs.map((motif, idx) => {
                    const isSelected = selectedMotifIndex === idx;
                    return (
                      <div key={`chapter-motif-${idx}`}>
                        <button
                          type="button"
                          onClick={() => handleSelectMotif(idx, true)}
                          aria-expanded={isSelected}
                          className={`flex min-h-[52px] w-full items-baseline justify-between gap-4 py-4 text-left transition-colors ${
                            isSelected
                              ? 'text-hingula'
                              : 'text-kala hover:text-hingula'
                          }`}
                        >
                          <span className="flex items-baseline gap-3">
                            <span className="text-sm font-medium tabular-nums text-kala-muted">
                              {idx + 1}.
                            </span>
                            <span className="font-display text-xl">
                              {motif.title}
                            </span>
                          </span>
                          <span className="shrink-0 text-sm text-kala-muted">
                            {isSelected ? 'Selected' : 'Inspect'}
                          </span>
                        </button>
                        <p className="pb-5 pl-7 prose-measure text-base leading-relaxed text-kala-muted">
                          {motif.meaning}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </motion.section>
            )}

            {/* Chapter 3: Colours and cloth / surface */}
            {visibleChapters.includes('coloursAndCloth') && (
              <motion.section
                {...chapterMotionProps}
                id="chapter-coloursAndCloth"
                aria-labelledby="heading-colours"
                className="scroll-mt-28 py-8 sm:py-10"
              >
                <h2
                  id="heading-colours"
                  className="font-display text-2xl sm:text-3xl text-kala"
                >
                  {piece.kind === 'saree'
                    ? 'Colours and cloth'
                    : 'Colours and surface'}
                </h2>

                <dl className="mt-5 space-y-4">
                  {materialResolved && (
                    <div>
                      <dt className="text-sm font-medium text-kala-muted">
                        {piece.kind === 'saree' ? 'Cloth' : 'Surface'}
                      </dt>
                      <dd
                        className={`mt-1 text-base sm:text-lg text-kala ${
                          materialResolved.isPending
                            ? 'italic text-kala-muted'
                            : ''
                        }`}
                      >
                        {materialResolved.text}
                      </dd>
                    </div>
                  )}

                  {dimensionsResolved && (
                    <div>
                      <dt className="text-sm font-medium text-kala-muted">
                        Dimensions
                      </dt>
                      <dd
                        className={`mt-1 text-base text-kala ${
                          dimensionsResolved.isPending
                            ? 'italic text-kala-muted'
                            : ''
                        }`}
                      >
                        {dimensionsResolved.text}
                      </dd>
                    </div>
                  )}
                </dl>

                {confirmedColours.length > 0 && (
                  <div className="mt-6">
                    <p className="text-sm font-medium text-kala-muted">
                      Palette recorded for this piece
                    </p>
                    <ul className="mt-3 space-y-3">
                      {confirmedColours.map((colour, idx) => (
                        <li
                          key={`${colour.name}-${idx}`}
                          className="flex items-start gap-4 border-t border-kala/10 pt-3 first:border-t-0 first:pt-0"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1 h-7 w-7 shrink-0 border border-kala/25"
                            style={{
                              backgroundColor: colour.swatchHex ?? '#E5E1D6',
                            }}
                          />
                          <div>
                            <p className="text-base font-medium text-kala">
                              {colour.name}
                            </p>
                            {colour.source && (
                              <p className="text-sm text-kala-muted">
                                {colour.source}
                              </p>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.section>
            )}

            {/* Chapter 4: The hands — artisan shown ONLY when consent === true */}
            {visibleChapters.includes('hands') && (
              <motion.section
                {...chapterMotionProps}
                id="chapter-hands"
                aria-labelledby="heading-hands"
                className="scroll-mt-28 py-8 sm:py-10"
              >
                <h2
                  id="heading-hands"
                  className="font-display text-2xl sm:text-3xl text-kala"
                >
                  The hands
                </h2>
                <dl className="mt-5 space-y-4">
                  {canShowArtisan && piece.artisan && (
                    <div>
                      <dt className="text-sm font-medium text-kala-muted">
                        Artisan
                      </dt>
                      <dd className="mt-1 text-base sm:text-lg text-kala">
                        {piece.artisan.name}
                        {artisanVillageResolved
                          ? ` · ${artisanVillageResolved.text}`
                          : ''}
                      </dd>
                    </div>
                  )}
                  {typeof piece.daysToMake === 'number' && (
                    <div>
                      <dt className="text-sm font-medium text-kala-muted">
                        Time on the work
                      </dt>
                      <dd className="mt-1 text-base sm:text-lg text-kala">
                        {piece.daysToMake} days
                      </dd>
                    </div>
                  )}
                </dl>
              </motion.section>
            )}

            {/* Chapter 5: Care */}
            {visibleChapters.includes('care') && piece.care && (
              <motion.section
                {...chapterMotionProps}
                id="chapter-care"
                aria-labelledby="heading-care"
                className="scroll-mt-28 py-8 sm:py-10"
              >
                <h2
                  id="heading-care"
                  className="font-display text-2xl sm:text-3xl text-kala"
                >
                  Care
                </h2>
                <p className="mt-4 prose-measure text-base sm:text-lg leading-relaxed text-kala/90">
                  {piece.care}
                </p>
              </motion.section>
            )}
          </div>

          {/* Primary WhatsApp Enquiry CTA (no cart, no price, no arrow) */}
          <div className="mt-8 border-t border-kala/25 pt-8">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2.5 bg-hingula px-7 py-3.5 text-base font-medium text-sankha transition-colors hover:bg-hingula-deep"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{enquiryButtonLabel}</span>
            </a>

            <p className="mt-3 max-w-[56ch] text-sm text-kala-muted">
              Opens WhatsApp with this piece’s name prefilled so you can ask
              about availability, see more photographs, or arrange a viewing in{' '}
              {siteConfig.city}.
            </p>

            {whatsappPending?.isPending && (
              <p className="mt-2 text-xs italic text-kala-muted">
                {whatsappPending.text} — link currently opens WhatsApp with the
                prefilled message ready to send once a number is added in
                /content/site.ts.
              </p>
            )}
          </div>

          {/* Quiet next-piece continuity row */}
          {nextPiece && nextPieceTitle && (
            <div className="mt-10 flex flex-wrap items-baseline justify-between gap-3 border-t border-kala/15 pt-6 text-sm">
              <span className="text-kala-muted">
                Next {piece.kind === 'saree' ? 'saree' : 'painting'} in collection
              </span>
              <Link
                href={`/collection/${nextPiece.slug}`}
                className="font-display text-lg text-kala underline underline-offset-4 hover:text-hingula"
              >
                {nextPieceTitle}
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Motif Bottom Sheet (< 1024px) via accessible Radix Dialog */}
      <Dialog.Root
        open={sheetOpen && !isDesktop && activeMotif !== null}
        onOpenChange={(open) => {
          setSheetOpen(open);
          if (!open) setSelectedMotifIndex(null);
        }}
      >
        <AnimatePresence>
          {sheetOpen && !isDesktop && activeMotif && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 z-50 bg-kala/50 lg:hidden"
                />
              </Dialog.Overlay>

              <Dialog.Content asChild>
                <motion.div
                  initial={
                    prefersReducedMotion ? { opacity: 0 } : { y: '100%' }
                  }
                  animate={prefersReducedMotion ? { opacity: 1 } : { y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-hingula bg-sankha px-5 pt-5 pb-safe text-kala lg:hidden"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-kala-muted tabular-nums">
                        Motif {(selectedMotifIndex ?? 0) + 1} of {motifs.length}
                      </p>
                      <Dialog.Title className="mt-1 font-display text-2xl text-kala">
                        {activeMotif.title}
                      </Dialog.Title>
                    </div>
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label="Close motif details"
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-kala/20 text-kala"
                      >
                        <X className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </Dialog.Close>
                  </div>

                  <Dialog.Description className="mt-3 text-base leading-relaxed text-kala/90">
                    {activeMotif.meaning}
                  </Dialog.Description>

                  {motifs.length > 1 && (
                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-kala/15 pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedMotifIndex((prev) =>
                            getNextHotspotIndex(prev, motifs.length, 'prev')
                          )
                        }
                        className="min-h-[44px] flex-1 border border-kala/30 px-4 py-2 text-sm font-medium text-kala"
                      >
                        Previous motif
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedMotifIndex((prev) =>
                            getNextHotspotIndex(prev, motifs.length, 'next')
                          )
                        }
                        className="min-h-[44px] flex-1 bg-hingula px-4 py-2 text-sm font-medium text-sankha"
                      >
                        Next motif
                      </button>
                    </div>
                  )}
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </div>
  );
}
