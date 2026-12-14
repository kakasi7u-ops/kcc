'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import type { CollectionPiece } from '@/content/types';
import ArtworkFrame from './ArtworkFrame';
import { resolveConfirmedText } from '@/lib/content-helpers';

interface EditorialPieceCardProps {
  piece: CollectionPiece;
  aspectRatio?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Square-cornered editorial piece tile for Home and Collection.
 * - Desktop hover reveals the piece's second photograph (opacity crossfade only).
 * - Tap or click opens the Story View (/collection/[slug]).
 * - No prices, no cart buttons, no rounded corners, no card drop shadows.
 */
export default function EditorialPieceCard({
  piece,
  aspectRatio,
  sizes = '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 40vw',
  priority = false,
  className = '',
}: EditorialPieceCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const primaryImage = piece.images[0];
  const secondaryImage = piece.images[1];

  const materialValue =
    piece.kind === 'saree' ? piece.fabric : piece.surface;
  const materialResolved = resolveConfirmedText(
    materialValue,
    piece.kind === 'saree' ? 'Fabric' : 'Surface'
  );
  const themeResolved = piece.theme?.trim()
    ? resolveConfirmedText(piece.theme, 'Theme')
    : null;
  const nameResolved = resolveConfirmedText(piece.name, 'Piece title');

  const ratio = aspectRatio ?? primaryImage?.aspectRatio ?? '3 / 4';

  return (
    <article className={`group ${className}`}>
      <Link
        href={`/collection/${piece.slug}`}
        className="block focus-visible:outline-2"
      >
        <motion.div
          layoutId={
            prefersReducedMotion ? undefined : `piece-artwork-${piece.slug}`
          }
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full overflow-hidden"
          style={{ aspectRatio: ratio }}
        >
          {primaryImage && (
            <ArtworkFrame
              image={primaryImage}
              aspectRatio={ratio}
              sizes={sizes}
              priority={priority}
              className="h-full w-full"
            />
          )}

          {/* Desktop hover secondary image swap */}
          {secondaryImage && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-out lg:group-hover:opacity-100"
            >
              <ArtworkFrame
                image={secondaryImage}
                aspectRatio={ratio}
                sizes={sizes}
                className="h-full w-full"
              />
            </div>
          )}
        </motion.div>

        <div className="mt-4 flex flex-col gap-1.5">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-xl sm:text-2xl leading-snug text-kala group-hover:text-hingula transition-colors">
              {nameResolved?.text ?? piece.name}
            </h3>
            {themeResolved && !themeResolved.isPending && (
              <span className="shrink-0 bg-patra px-2 py-0.5 text-xs font-medium text-sankha">
                {themeResolved.text}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-kala-muted">
            {materialResolved && (
              <span className={materialResolved.isPending ? 'italic' : ''}>
                {materialResolved.text}
              </span>
            )}
            {piece.motifs && piece.motifs.length > 0 && (
              <>
                {materialResolved && <span aria-hidden="true">·</span>}
                <span>
                  {piece.motifs.length}{' '}
                  {piece.motifs.length === 1 ? 'motif note' : 'motif notes'}
                </span>
              </>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
