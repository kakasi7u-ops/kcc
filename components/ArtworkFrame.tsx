import Image from 'next/image';
import type { PieceImage } from '@/content/types';
import { formatRoleLabel } from '@/lib/content-helpers';

interface ArtworkFrameProps {
  image: PieceImage;
  /** Override the default aspect ratio from the image record */
  aspectRatio?: string;
  /** Required sizes attribute for next/image optimization */
  sizes?: string;
  priority?: boolean;
  /** 'light' sits on sankha ground; 'dark' sits on hingula/neela grounds */
  surface?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Displays a real photograph via next/image when `image.src` is provided,
 * or a plain, labelled, square-cornered placeholder frame with exact aspect ratio
 * and alt description (zero fabricated or stock imagery).
 */
export default function ArtworkFrame({
  image,
  aspectRatio,
  sizes = '(max-width: 1024px) 100vw, 50vw',
  priority = false,
  surface = 'light',
  compact = false,
  className = '',
}: ArtworkFrameProps) {
  const ratio = aspectRatio ?? image.aspectRatio ?? '3 / 4';
  const hasRealImage = Boolean(image.src && image.src.trim().length > 0);
  const roleLabel = formatRoleLabel(image.role);

  const bgClass =
    surface === 'dark'
      ? 'bg-hingula-deep text-sankha border-sankha/30'
      : 'bg-sankha-deep text-kala border-kala/20';

  const mutedClass =
    surface === 'dark' ? 'text-sankha/80' : 'text-kala-muted';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-none border ${bgClass} ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {hasRealImage ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes={sizes}
          referrerPolicy="no-referrer"
          className="object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={image.alt}
          className={`flex h-full w-full flex-col justify-between ${
            compact ? 'p-3' : 'p-5 sm:p-6'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <span
              className={`text-sm font-medium ${mutedClass}`}
            >
              {roleLabel}
            </span>
            <span
              className={`text-xs tabular-nums ${mutedClass}`}
              aria-hidden="true"
            >
              {ratio.replace(/\s*\/\s*/, ' : ')}
            </span>
          </div>

          <div
            className={`my-auto flex flex-col items-start gap-1.5 ${
              compact ? 'py-1' : 'py-4'
            }`}
          >
            <div
              aria-hidden="true"
              className={`h-px w-10 ${
                surface === 'dark' ? 'bg-sankha/35' : 'bg-kala/25'
              }`}
            />
            <p
              className={`${
                compact ? 'text-xs leading-snug line-clamp-2' : 'text-sm sm:text-base leading-relaxed max-w-[34ch]'
              } ${mutedClass}`}
            >
              {image.alt}
            </p>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className={`text-xs ${mutedClass}`}>
              Photograph frame
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
