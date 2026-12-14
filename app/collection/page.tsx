import { Suspense } from 'react';
import type { Metadata } from 'next';
import CollectionExplorer from '@/components/CollectionExplorer';
import { sarees } from '@/content/sarees';
import { paintings } from '@/content/paintings';

export const metadata: Metadata = {
  title: 'Collection',
  description:
    'Hand-painted Patachitra sarees and paintings from KCC – Kalinga Craft and Cousin in Bhubaneswar, Odisha.',
};

export default function CollectionPage() {
  return (
    <div className="mx-auto max-w-[1392px] px-4 pt-8 pb-20 sm:px-6 sm:pt-12 lg:px-8 lg:pt-14 lg:pb-28">
      <header className="max-w-[66ch]">
        <h1 className="font-display text-[length:var(--text-h1-inner)] leading-tight text-kala">
          Collection
        </h1>
        <p className="mt-4 text-base sm:text-lg text-kala-muted leading-relaxed">
          Hand-painted Patachitra sarees and paintings. Open any work to inspect
          its motifs, cloth, and story, or enquire directly on WhatsApp.
        </p>
      </header>

      <div className="mt-10 sm:mt-12">
        <Suspense
          fallback={
            <div className="py-12 text-base text-kala-muted">
              Loading collection…
            </div>
          }
        >
          <CollectionExplorer sarees={sarees} paintings={paintings} />
        </Suspense>
      </div>
    </div>
  );
}
