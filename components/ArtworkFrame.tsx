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
  /** 'light' sits on sankha ground; 'dark' sits on hingula/kala/neela grounds */
  surface?: 'light' | 'dark';
  compact?: boolean;
  /** Show quiet "Reference image, not KCC work" caption when image.isReferenceDemo is true */
  showReferenceNotice?: boolean;
  imageClassName?: string;
  className?: string;
}

/**
 * Displays photography via next/image with crisp square museum corners,
 * optional focal object-position, and explicit "Reference image, not KCC work"
 * captioning for preview reference assets in /public/demo.
 */
export default function ArtworkFrame({
  image,
  aspectRatio,
  sizes = '(max-width: 1024px) 100vw, 50vw',
  priority = false,
  surface = 'light',
  compact = false,
  showReferenceNotice = true,
  imageClassName = '',
  className = '',
}: ArtworkFrameProps) {
  const ratio = aspectRatio ?? image.aspectRatio ?? '3 / 4';
  const hasRealImage = Boolean(image.src && image.src.trim().length > 0);
  const roleLabel = formatRoleLabel(image.role);

  const bgClass =
    surface === 'dark'
      ? 'bg-kala-soft text-sankha border-sankha/20'
      : 'bg-sankha-deep text-kala border-kala/15';

  const mutedClass =
    surface === 'dark' ? 'text-sankha/80' : 'text-kala-muted';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-none border ${bgClass} ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {hasRealImage ? (
        <>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority={priority}
            sizes={sizes}
            referrerPolicy="no-referrer"
            style={
              image.objectPosition
                ? { objectPosition: image.objectPosition }
                : undefined
            }
            className={`object-cover ${imageClassName}`}
          />
          {image.isReferenceDemo && showReferenceNotice && (
            <span
              className="pointer-events-none absolute right-2.5 bottom-2.5 bg-kala/78 px-2 py-0.5 text-[11px] leading-tight text-sankha/95"
            >
              Reference image, not KCC work
            </span>
          )}
        </>
      ) : (
        <div
          role="img"
          aria-label={image.alt}
          className={`flex h-full w-full flex-col justify-between ${
            compact ? 'p-3' : 'p-5 sm:p-6'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <span className={`text-sm font-medium ${mutedClass}`}>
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
                compact
                  ? 'text-xs leading-snug line-clamp-2'
                  : 'text-sm sm:text-base leading-relaxed max-w-[34ch]'
              } ${mutedClass}`}
            >
              {image.alt}
            </p>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className={`text-xs ${mutedClass}`}>Photograph frame</span>
          </div>
        </div>
      )}
    </div>
  );
}
