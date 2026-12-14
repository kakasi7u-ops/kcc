'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as Dialog from '@radix-ui/react-dialog';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLenis } from 'lenis/react';
import { ChevronDown, Menu, Phone, MessageCircle, X } from 'lucide-react';
import PataBorderBand from './PataBorderBand';
import ArtworkFrame from './ArtworkFrame';
import DemoPreviewBadge from './DemoPreviewBadge';
import { siteConfig } from '@/content/site';
import { sarees } from '@/content/sarees';
import { paintings } from '@/content/paintings';
import { buildWhatsAppUrl } from '@/lib/content-helpers';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/collection', label: 'Collection', hasPanel: true },
  { href: '/craft', label: 'The Craft' },
  { href: '/story', label: 'Our Story' },
  { href: '/journal', label: 'Journal' },
] as const;

interface SiteNavbarProps {
  ornamentStripUrl?: string | null;
  showDemoBadge?: boolean;
}

export default function SiteNavbar({
  ornamentStripUrl = null,
  showDemoBadge = false,
}: SiteNavbarProps) {
  const pathname = usePathname();
  const lenis = useLenis();
  const prefersReducedMotion = useReducedMotion();

  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [collectionOpenPath, setCollectionOpenPath] = useState<string | null>(
    null
  );
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [isCompact, setIsCompact] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  const collectionOpen = collectionOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;

  const setCollectionOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setCollectionOpenPath((prevPath) => {
        const current = prevPath === pathname;
        const resolved = typeof next === 'function' ? next(current) : next;
        return resolved ? pathname : null;
      });
    },
    [pathname]
  );

  const setMobileOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setMobileOpenPath((prevPath) => {
        const current = prevPath === pathname;
        const resolved = typeof next === 'function' ? next(current) : next;
        return resolved ? pathname : null;
      });
    },
    [pathname]
  );

  const lastScrollYRef = useRef(0);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navContainerRef = useRef<HTMLDivElement | null>(null);

  const isRouteActive = useCallback(
    (href: string) => {
      if (href === '/') return pathname === '/';
      return pathname === href || pathname.startsWith(`${href}/`);
    },
    [pathname]
  );

  const activeIndicatorHref =
    hoveredHref ??
    NAV_LINKS.find((item) => isRouteActive(item.href))?.href ??
    null;

  // Stop Lenis while mobile menu sheet is open
  useEffect(() => {
    if (!lenis) return;
    if (mobileOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
    return () => {
      lenis.start();
    };
  }, [mobileOpen, lenis]);

  // Compact after scroll; hide on scroll down past 400px, return on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsCompact(y > 48);

      if (collectionOpen || mobileOpen) {
        setIsHidden(false);
        lastScrollYRef.current = y;
        return;
      }

      const delta = y - lastScrollYRef.current;
      if (y > 400 && delta > 8) {
        setIsHidden(true);
      } else if (delta < -6 || y <= 400) {
        setIsHidden(false);
      }
      lastScrollYRef.current = y;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [collectionOpen, mobileOpen]);

  // Close Collection panel on Escape or outside click
  useEffect(() => {
    if (!collectionOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCollectionOpen(false);
      }
    };

    const onPointerDown = (e: MouseEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(e.target as Node)
      ) {
        setCollectionOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [collectionOpen, setCollectionOpen]);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openCollectionWithCancel = () => {
    clearCloseTimer();
    setCollectionOpen(true);
  };

  const scheduleCollectionClose = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setCollectionOpen(false);
    }, 180);
  };

  const sareePreviewImage = sarees[0]?.images[0] ?? {
    src: '/demo/hero-patachitra-saree.jpg',
    alt: 'Reference Patachitra saree',
    role: 'full' as const,
    aspectRatio: '4 / 3',
    isReferenceDemo: true,
  };

  const paintingPreviewImage = paintings[0]?.images[0] ?? {
    src: '/demo/look-closer-pata.jpg',
    alt: 'Reference Patachitra cloth painting',
    role: 'full' as const,
    aspectRatio: '4 / 3',
    isReferenceDemo: true,
  };

  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    `Hello ${siteConfig.brandName}, I would like to enquire about your Patachitra collection.`
  );

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 transition-transform duration-300 ease-out pt-safe"
      style={{
        transform: isHidden ? 'translateY(-135%)' : 'translateY(0)',
      }}
      onFocusCapture={() => setIsHidden(false)}
    >
      {/* Desktop floating bar (>= 1024px) with floral Patachitra band underneath */}
      <div
        ref={navContainerRef}
        className={`hidden lg:block px-4 xl:px-6 transition-[padding] duration-200 ${
          isCompact ? 'pt-2.5' : 'pt-4'
        }`}
      >
        <div className="mx-auto max-w-[1392px]">
          <div className="border border-kala/85 bg-sankha">
            <div
              className={`flex items-center justify-between gap-8 px-7 transition-[padding] duration-200 ${
                isCompact ? 'py-2' : 'py-3'
              }`}
            >
              {/* Zone 1: Brand left (+ subtle preview badge when demo content exists) */}
              <div className="flex items-center gap-3 shrink-0">
                <Link
                  href="/"
                  className="font-display text-lg font-medium tracking-tight text-kala whitespace-nowrap transition-colors hover:text-hingula"
                >
                  {siteConfig.brandName}
                </Link>
                {showDemoBadge && <DemoPreviewBadge />}
              </div>

              {/* Zone 2: Centered links with single Motion layoutId indicator */}
              <nav
                aria-label="Primary navigation"
                className="flex items-center gap-7"
                onMouseLeave={() => setHoveredHref(null)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setHoveredHref(null);
                  }
                }}
              >
                {NAV_LINKS.map((item) => {
                  const active = isRouteActive(item.href);
                  const showIndicator = activeIndicatorHref === item.href;

                  if ('hasPanel' in item && item.hasPanel) {
                    return (
                      <div
                        key={item.href}
                        className="relative"
                        onMouseEnter={() => {
                          setHoveredHref(item.href);
                          openCollectionWithCancel();
                        }}
                        onMouseLeave={scheduleCollectionClose}
                      >
                        <div className="flex items-center gap-0.5">
                          <Link
                            href={item.href}
                            aria-current={active ? 'page' : undefined}
                            onFocus={() => setHoveredHref(item.href)}
                            onKeyDown={(e) => {
                              if (e.key === 'ArrowDown') {
                                e.preventDefault();
                                setCollectionOpen(true);
                              }
                            }}
                            className={`relative py-2 text-[0.96875rem] font-medium whitespace-nowrap shrink-0 transition-colors ${
                              active
                                ? 'text-hingula'
                                : 'text-kala hover:text-hingula'
                            }`}
                          >
                            {item.label}
                            {showIndicator && (
                              <motion.span
                                layoutId="nav-active-indicator"
                                transition={
                                  prefersReducedMotion
                                    ? { duration: 0 }
                                    : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
                                }
                                className="absolute left-0 right-0 bottom-0 h-[2px] bg-haritala"
                              />
                            )}
                          </Link>
                          <button
                            type="button"
                            aria-label="Toggle Collection categories"
                            aria-expanded={collectionOpen}
                            aria-controls="desktop-collection-panel"
                            onFocus={() => setHoveredHref(item.href)}
                            onClick={() => setCollectionOpen((prev) => !prev)}
                            onKeyDown={(e) => {
                              if (e.key === 'ArrowDown') {
                                e.preventDefault();
                                setCollectionOpen(true);
                              }
                            }}
                            className="inline-flex h-7 w-7 items-center justify-center text-kala transition-colors hover:text-hingula"
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-200 ${
                                collectionOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      onMouseEnter={() => {
                        setHoveredHref(item.href);
                        setCollectionOpen(false);
                      }}
                      onFocus={() => setHoveredHref(item.href)}
                      className={`relative py-2 text-[0.96875rem] font-medium whitespace-nowrap shrink-0 transition-colors ${
                        active
                          ? 'text-hingula'
                          : 'text-kala hover:text-hingula'
                      }`}
                    >
                      {item.label}
                      {showIndicator && (
                        <motion.span
                          layoutId="nav-active-indicator"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
                          }
                          className="absolute left-0 right-0 bottom-0 h-[2px] bg-haritala"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* Zone 3: Visit us button right */}
              <div className="shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[40px] items-center justify-center bg-hingula px-5 py-2 text-[0.9375rem] font-medium text-sankha whitespace-nowrap transition-colors hover:bg-hingula-deep"
                >
                  Visit us
                </Link>
              </div>
            </div>

            {/* Floral Patachitra creeper band directly underneath the bar */}
            <PataBorderBand
              tone="light"
              density="compact"
              scannedStripUrl={ornamentStripUrl}
            />
          </div>

          {/* Wide Collection exhibition panel with large artwork plates */}
          <AnimatePresence>
            {collectionOpen && (
              <motion.div
                id="desktop-collection-panel"
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: -8 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -8 }
                }
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={openCollectionWithCancel}
                onMouseLeave={scheduleCollectionClose}
                className="mx-auto mt-2 max-w-[1040px] border border-kala/85 bg-sankha"
              >
                <div className="grid grid-cols-2 divide-x divide-kala/15">
                  <Link
                    href="/collection?tab=sarees"
                    onClick={() => setCollectionOpen(false)}
                    className="group block p-6 xl:p-7 focus-visible:outline-2"
                  >
                    <ArtworkFrame
                      image={sareePreviewImage}
                      aspectRatio="4 / 3"
                      sizes="480px"
                      imageClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="mt-4 flex items-baseline justify-between gap-3">
                      <span className="font-display text-2xl xl:text-3xl leading-tight text-kala transition-colors group-hover:text-hingula">
                        Sarees
                      </span>
                      <span className="text-sm text-kala-muted">
                        Primary collection
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-kala-muted leading-relaxed">
                      Hand-painted Patachitra drapes that open into motif-by-motif stories.
                    </p>
                  </Link>

                  <Link
                    href="/collection?tab=paintings"
                    onClick={() => setCollectionOpen(false)}
                    className="group block p-6 xl:p-7 focus-visible:outline-2"
                  >
                    <ArtworkFrame
                      image={paintingPreviewImage}
                      aspectRatio="4 / 3"
                      sizes="480px"
                      imageClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="mt-4 flex items-baseline justify-between gap-3">
                      <span className="font-display text-2xl xl:text-3xl leading-tight text-kala transition-colors group-hover:text-hingula">
                        Paintings
                      </span>
                      <span className="text-sm text-kala-muted">
                        Cloth patas & scrolls
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-kala-muted leading-relaxed">
                      Archival Patachitra compositions painted for walls and private collections.
                    </p>
                  </Link>
                </div>

                <PataBorderBand
                  tone="light"
                  density="compact"
                  flip
                  scannedStripUrl={ornamentStripUrl}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile & Tablet compact bar (< 1024px) with floral band underneath */}
      <div className="lg:hidden bg-sankha">
        <div className="flex min-h-[54px] items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href="/"
              aria-label={siteConfig.brandName}
              className="font-display text-xl font-medium text-kala whitespace-nowrap shrink-0"
            >
              <span className="sm:hidden">{siteConfig.shortMark}</span>
              <span className="hidden sm:inline">{siteConfig.brandName}</span>
            </Link>
            {showDemoBadge && <DemoPreviewBadge />}
          </div>

          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 px-3 text-base font-medium text-kala hover:text-hingula"
              >
                <span>Menu</span>
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Trigger>

            <AnimatePresence>
              {mobileOpen && (
                <Dialog.Portal forceMount>
                  <Dialog.Overlay asChild>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="fixed inset-0 z-50 bg-kala/60 lg:hidden"
                    />
                  </Dialog.Overlay>

                  <Dialog.Content asChild>
                    <motion.div
                      data-surface="dark"
                      initial={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { clipPath: 'inset(0% 0% 100% 0%)' }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { clipPath: 'inset(0% 0% 0% 0%)' }
                      }
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { clipPath: 'inset(0% 0% 100% 0%)' }
                      }
                      transition={{
                        duration: 0.38,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="surface-dark fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-hingula text-sankha pt-safe pb-safe lg:hidden"
                    >
                      <Dialog.Title className="sr-only">
                        Site navigation menu
                      </Dialog.Title>
                      <Dialog.Description className="sr-only">
                        Navigate between pages of {siteConfig.brandName} or
                        contact the Bhubaneswar studio.
                      </Dialog.Description>

                      <div>
                        {/* Sheet top bar */}
                        <div className="flex min-h-[56px] items-center justify-between px-4">
                          <span className="font-display text-lg text-sankha">
                            {siteConfig.shortMark}
                          </span>
                          <Dialog.Close asChild>
                            <button
                              type="button"
                              aria-label="Close menu"
                              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 px-3 text-base font-medium text-sankha"
                            >
                              <span>Close</span>
                              <X className="h-5 w-5" aria-hidden="true" />
                            </button>
                          </Dialog.Close>
                        </div>
                        <PataBorderBand
                          tone="hingula"
                          density="compact"
                          scannedStripUrl={ornamentStripUrl}
                        />
                      </div>

                      {/* Large links stagger once */}
                      <nav
                        aria-label="Mobile navigation"
                        className="flex flex-col px-6 py-8"
                      >
                        {[
                          ...NAV_LINKS,
                          { href: '/contact', label: 'Visit us' },
                        ].map((item, idx) => {
                          const active = isRouteActive(item.href);
                          return (
                            <motion.div
                              key={item.href}
                              initial={
                                prefersReducedMotion
                                  ? false
                                  : { opacity: 0, y: 12 }
                              }
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.28,
                                delay: prefersReducedMotion
                                  ? 0
                                  : 0.08 + idx * 0.045,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="border-b border-sankha/18"
                            >
                              <Link
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                aria-current={active ? 'page' : undefined}
                                className="flex min-h-[58px] items-center justify-between py-2 font-display text-3xl text-sankha"
                              >
                                <span>{item.label}</span>
                                {active && (
                                  <span
                                    aria-hidden="true"
                                    className="h-0.5 w-7 bg-haritala"
                                  />
                                )}
                              </Link>
                            </motion.div>
                          );
                        })}
                      </nav>

                      {/* WhatsApp and Call pinned at bottom */}
                      <div className="border-t border-sankha/20 px-6 pt-5 pb-4">
                        <p className="mb-3 text-sm text-sankha/85">
                          {siteConfig.brandName} · {siteConfig.city},{' '}
                          {siteConfig.state}
                        </p>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-sankha px-4 py-3 text-base font-medium text-kala"
                          >
                            <MessageCircle
                              className="h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>WhatsApp</span>
                          </a>

                          {siteConfig.contact.phoneHref ? (
                            <a
                              href={`tel:${siteConfig.contact.phoneHref}`}
                              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-sankha/65 px-4 py-3 text-base font-medium text-sankha"
                            >
                              <Phone
                                className="h-4 w-4 shrink-0"
                                aria-hidden="true"
                              />
                              <span>Call studio</span>
                            </a>
                          ) : (
                            <Link
                              href="/contact"
                              onClick={() => setMobileOpen(false)}
                              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-sankha/60 px-4 py-3 text-base font-medium text-sankha"
                            >
                              <Phone
                                className="h-4 w-4 shrink-0"
                                aria-hidden="true"
                              />
                              <span>Contact studio</span>
                            </Link>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </Dialog.Content>
                </Dialog.Portal>
              )}
            </AnimatePresence>
          </Dialog.Root>
        </div>

        {/* Continuous compact floral band under mobile header */}
        <PataBorderBand
          tone="light"
          density="compact"
          scannedStripUrl={ornamentStripUrl}
        />
      </div>
    </header>
  );
}
