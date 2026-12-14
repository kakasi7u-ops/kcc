'use client';

import { useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import type { CollectionPiece, Painting, Saree } from '@/content/types';
import EditorialPieceCard from './EditorialPieceCard';
import { getCollectionThemes } from '@/lib/content-helpers';

interface CollectionExplorerProps {
  sarees: Saree[];
  paintings: Painting[];
}

type CollectionTab = 'sarees' | 'paintings';

/**
 * Editorial showcase grid for /collection.
 * - Tabs: Sarees (default) and Paintings with full WAI-ARIA keyboard support.
 * - Theme filters render ONLY when the active dataset actually defines themes.
 * - No prices, no cart, asymmetric editorial grid rhythm.
 */
export default function CollectionExplorer({
  sarees,
  paintings,
}: CollectionExplorerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sareesTabRef = useRef<HTMLButtonElement | null>(null);
  const paintingsTabRef = useRef<HTMLButtonElement | null>(null);

  const activeTab: CollectionTab =
    searchParams.get('tab') === 'paintings' ? 'paintings' : 'sarees';
  const [themeSelection, setThemeSelection] = useState<{
    tab: CollectionTab;
    theme: string | null;
  }>({ tab: activeTab, theme: null });

  const selectedTheme =
    themeSelection.tab === activeTab ? themeSelection.theme : null;

  const setSelectedTheme = (theme: string | null) => {
    setThemeSelection({ tab: activeTab, theme });
  };

  const handleTabChange = (tab: CollectionTab) => {
    setThemeSelection({ tab, theme: null });
    const params = new URLSearchParams(searchParams.toString());
    if (tab === 'sarees') {
      params.delete('tab');
    } else {
      params.set('tab', 'paintings');
    }
    const qs = params.toString();
    router.replace(qs ? `/collection?${qs}` : '/collection', { scroll: false });
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (
      e.key === 'ArrowRight' ||
      e.key === 'ArrowLeft' ||
      e.key === 'Home' ||
      e.key === 'End'
    ) {
      e.preventDefault();
      let nextTab: CollectionTab;
      if (e.key === 'Home') {
        nextTab = 'sarees';
      } else if (e.key === 'End') {
        nextTab = 'paintings';
      } else {
        nextTab = activeTab === 'sarees' ? 'paintings' : 'sarees';
      }
      handleTabChange(nextTab);
      if (nextTab === 'sarees') {
        sareesTabRef.current?.focus();
      } else {
        paintingsTabRef.current?.focus();
      }
    }
  };

  const activeItems: CollectionPiece[] =
    activeTab === 'sarees'
      ? sarees.map((s) => ({ ...s, kind: 'saree' }))
      : paintings.map((p) => ({ ...p, kind: 'painting' }));

  const themes = getCollectionThemes(activeItems);

  const visibleItems = selectedTheme
    ? activeItems.filter((item) => item.theme?.trim() === selectedTheme)
    : activeItems;

  return (
    <div>
      {/* Accessible tab bar */}
      <div className="flex flex-wrap items-center justify-between gap-6 border-b border-kala/20 pb-4">
        <div
          role="tablist"
          aria-label="Collection categories"
          className="flex items-center gap-8"
        >
          <button
            ref={sareesTabRef}
            type="button"
            role="tab"
            id="tab-sarees"
            tabIndex={activeTab === 'sarees' ? 0 : -1}
            aria-selected={activeTab === 'sarees'}
            aria-controls="panel-collection-grid"
            onClick={() => handleTabChange('sarees')}
            onKeyDown={handleTabKeyDown}
            className={`relative min-h-[44px] pb-2 font-display text-2xl sm:text-3xl transition-colors ${
              activeTab === 'sarees'
                ? 'text-hingula'
                : 'text-kala-muted hover:text-kala'
            }`}
          >
            Sarees
            {activeTab === 'sarees' && (
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 -bottom-[17px] h-[2px] bg-hingula"
              />
            )}
          </button>

          <button
            ref={paintingsTabRef}
            type="button"
            role="tab"
            id="tab-paintings"
            tabIndex={activeTab === 'paintings' ? 0 : -1}
            aria-selected={activeTab === 'paintings'}
            aria-controls="panel-collection-grid"
            onClick={() => handleTabChange('paintings')}
            onKeyDown={handleTabKeyDown}
            className={`relative min-h-[44px] pb-2 font-display text-2xl sm:text-3xl transition-colors ${
              activeTab === 'paintings'
                ? 'text-hingula'
                : 'text-kala-muted hover:text-kala'
            }`}
          >
            Paintings
            {activeTab === 'paintings' && (
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 -bottom-[17px] h-[2px] bg-hingula"
              />
            )}
          </button>
        </div>

        <p className="text-sm text-kala-muted">
          {visibleItems.length}{' '}
          {visibleItems.length === 1 ? 'work shown' : 'works shown'} · Select
          any piece to read its story
        </p>
      </div>

      {/* Theme filters render ONLY when content records specify themes */}
      {themes.length > 0 && (
        <div
          aria-label="Filter by theme"
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedTheme(null)}
            aria-pressed={selectedTheme === null}
            className={`min-h-[40px] border px-4 py-1.5 text-sm font-medium transition-colors ${
              selectedTheme === null
                ? 'border-kala bg-kala text-sankha'
                : 'border-kala/25 text-kala hover:border-kala'
            }`}
          >
            All themes
          </button>
          {themes.map((theme) => {
            const active = selectedTheme === theme;
            return (
              <button
                key={theme}
                type="button"
                onClick={() => setSelectedTheme(active ? null : theme)}
                aria-pressed={active}
                className={`min-h-[40px] border px-4 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'border-kala bg-kala text-sankha'
                    : 'border-kala/25 text-kala hover:border-kala'
                }`}
              >
                {theme}
              </button>
            );
          })}
        </div>
      )}

      {/* Asymmetric editorial grid */}
      <div
        id="panel-collection-grid"
        role="tabpanel"
        aria-labelledby={activeTab === 'sarees' ? 'tab-sarees' : 'tab-paintings'}
        className="mt-10 sm:mt-12"
      >
        {visibleItems.length === 0 ? (
          <div className="border border-kala/20 bg-sankha-deep px-6 py-12 text-center">
            <p className="font-display text-2xl text-kala">
              No pieces listed in this view yet
            </p>
            <p className="mt-2 text-base text-kala-muted">
              Pieces added to{' '}
              {activeTab === 'sarees'
                ? '/content/sarees.ts'
                : '/content/paintings.ts'}{' '}
              will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-8 lg:grid-cols-12">
            {visibleItems.map((piece, idx) => {
              // Varied asymmetric editorial spans across 12 columns so no two rows look cloned
              const layoutPatterns = [
                {
                  span: 'md:col-span-8 lg:col-span-7',
                  ratio: piece.images[0]?.aspectRatio ?? '3 / 4',
                  sizes: '(max-width: 1024px) 100vw, 56vw',
                },
                {
                  span: 'md:col-span-4 lg:col-span-5 lg:pt-16',
                  ratio: piece.images[0]?.aspectRatio ?? '4 / 3',
                  sizes: '(max-width: 1024px) 100vw, 40vw',
                },
                {
                  span: 'md:col-span-4 lg:col-span-5',
                  ratio: piece.images[0]?.aspectRatio ?? '3 / 4',
                  sizes: '(max-width: 1024px) 100vw, 40vw',
                },
                {
                  span: 'md:col-span-8 lg:col-span-7 lg:pt-10',
                  ratio: piece.images[0]?.aspectRatio ?? '16 / 10',
                  sizes: '(max-width: 1024px) 100vw, 56vw',
                },
              ];
              const slot = layoutPatterns[idx % layoutPatterns.length];

              return (
                <EditorialPieceCard
                  key={piece.slug}
                  piece={piece}
                  aspectRatio={slot.ratio}
                  sizes={slot.sizes}
                  priority={idx === 0}
                  className={slot.span}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
