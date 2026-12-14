'use client';

import { useSyncExternalStore } from 'react';
import { ReactLenis } from 'lenis/react';
import { LayoutGroup } from 'motion/react';

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return () => {};
  }
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

/**
 * Wheel-only Lenis smooth scroll + Motion LayoutGroup for shared transitions.
 * - Native touch scrolling preserved on phones (`syncTouch: false`).
 * - Disabled completely when `prefers-reduced-motion: reduce` is active.
 */
export default function SmoothScrollProvider({
  children,
}: SmoothScrollProviderProps) {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  if (reducedMotion) {
    return <LayoutGroup>{children}</LayoutGroup>;
  }

  return (
    <LayoutGroup>
      <ReactLenis
        root
        options={{
          autoRaf: true,
          smoothWheel: true,
          syncTouch: false,
          lerp: 0.12,
          wheelMultiplier: 0.95,
        }}
      >
        {children}
      </ReactLenis>
    </LayoutGroup>
  );
}
