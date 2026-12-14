import type {
  ArtisanCredit,
  CollectionPiece,
  MotifHotspot,
  Painting,
  PigmentInfo,
  Saree,
} from '../content/types';
import { sarees } from '../content/sarees';
import { paintings } from '../content/paintings';

export interface EnquiryFormValues {
  name: string;
  phone: string;
  interest: string;
  message: string;
}

export interface EnquiryFormErrors {
  name?: string;
  phone?: string;
  interest?: string;
  message?: string;
}

export interface ZoomTransform {
  scale: number;
  translateXPercent: number;
  translateYPercent: number;
}

export type StoryChapterId =
  | 'tale'
  | 'motifs'
  | 'coloursAndCloth'
  | 'hands'
  | 'care';

const UNCONFIRMED_PREFIX = '[To be confirmed:';

export function isUnconfirmedMarker(value?: string | null): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  if (trimmed.length === 0) return true;
  return trimmed.startsWith(UNCONFIRMED_PREFIX);
}

/**
 * Determines whether a field value should be rendered in the current environment.
 * - Real verified strings always render.
 * - Empty or "[To be confirmed: ...]" strings render as a dev marker outside production,
 *   and return null in production so the block hides cleanly.
 */
export function resolveConfirmedText(
  value: string | undefined | null,
  fallbackLabel: string,
  isProd: boolean = process.env.NODE_ENV === 'production'
): { text: string; isPending: boolean } | null {
  const trimmed = value?.trim() ?? '';
  const pending = isUnconfirmedMarker(trimmed);

  if (!pending) {
    return { text: trimmed, isPending: false };
  }

  if (isProd) {
    return null;
  }

  return {
    text: trimmed.startsWith(UNCONFIRMED_PREFIX)
      ? trimmed
      : `[To be confirmed: ${fallbackLabel}]`,
    isPending: true,
  };
}

export function filterConfirmedMotifs(
  motifs: ReadonlyArray<MotifHotspot> | undefined,
  isProd: boolean = process.env.NODE_ENV === 'production'
): MotifHotspot[] {
  if (!motifs || motifs.length === 0) return [];
  if (!isProd) return [...motifs];
  return motifs.filter(
    (m) => !isUnconfirmedMarker(m.title) && !isUnconfirmedMarker(m.meaning)
  );
}

export function filterConfirmedColours(
  colours: ReadonlyArray<PigmentInfo> | undefined,
  isProd: boolean = process.env.NODE_ENV === 'production'
): PigmentInfo[] {
  if (!colours || colours.length === 0) return [];
  if (!isProd) return [...colours];
  return colours
    .filter((c) => !isUnconfirmedMarker(c.name))
    .map((c) => ({
      ...c,
      source: c.source && !isUnconfirmedMarker(c.source) ? c.source : undefined,
    }));
}

export function getNextHotspotIndex(
  currentIndex: number | null,
  total: number,
  direction: 'next' | 'prev' | 'first' | 'last'
): number {
  if (total <= 0) return 0;
  if (direction === 'first') return 0;
  if (direction === 'last') return total - 1;
  if (currentIndex === null) {
    return direction === 'next' ? 0 : total - 1;
  }
  return direction === 'next'
    ? (currentIndex + 1) % total
    : (currentIndex - 1 + total) % total;
}

/**
 * Artisan credit is shown ONLY when consent is explicitly true and a name exists
 * (and in production, when the name is not an unconfirmed placeholder).
 */
export function shouldShowArtisan(
  artisan?: ArtisanCredit,
  isProd: boolean = process.env.NODE_ENV === 'production'
): boolean {
  if (!artisan || artisan.consent !== true) return false;
  const name = artisan.name?.trim() ?? '';
  if (!name) return false;
  if (isProd && isUnconfirmedMarker(name)) return false;
  return true;
}

export function getVisibleChapters(
  piece: CollectionPiece,
  isProd: boolean = process.env.NODE_ENV === 'production'
): StoryChapterId[] {
  const chapters: StoryChapterId[] = [];

  const hasText = (val?: string) => {
    if (!val?.trim()) return false;
    return isProd ? !isUnconfirmedMarker(val) : true;
  };

  if (hasText(piece.tale)) {
    chapters.push('tale');
  }

  if (filterConfirmedMotifs(piece.motifs, isProd).length > 0) {
    chapters.push('motifs');
  }

  const hasMaterial =
    piece.kind === 'saree'
      ? hasText(piece.fabric)
      : hasText(piece.surface) || hasText(piece.dimensions);
  const hasColours = filterConfirmedColours(piece.colours, isProd).length > 0;
  if (hasMaterial || hasColours) {
    chapters.push('coloursAndCloth');
  }

  if (
    shouldShowArtisan(piece.artisan, isProd) ||
    typeof piece.daysToMake === 'number'
  ) {
    chapters.push('hands');
  }

  if (hasText(piece.care)) {
    chapters.push('care');
  }

  return chapters;
}

export function getCollectionThemes(
  items: ReadonlyArray<Pick<Saree | Painting, 'theme'>>,
  isProd: boolean = process.env.NODE_ENV === 'production'
): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of items) {
    const t = item.theme?.trim();
    if (!t) continue;
    if (isProd && isUnconfirmedMarker(t)) continue;
    if (!seen.has(t)) {
      seen.add(t);
      result.push(t);
    }
  }
  return result;
}

export function getAllPieces(): CollectionPiece[] {
  return [
    ...sarees.map((s): CollectionPiece => ({ ...s, kind: 'saree' })),
    ...paintings.map((p): CollectionPiece => ({ ...p, kind: 'painting' })),
  ];
}

export function getPieceBySlug(slug: string): CollectionPiece | undefined {
  const saree = sarees.find((s) => s.slug === slug);
  if (saree) return { ...saree, kind: 'saree' };
  const painting = paintings.find((p) => p.slug === slug);
  if (painting) return { ...painting, kind: 'painting' };
  return undefined;
}

export function getNextPieceInCollection(
  current: CollectionPiece
): CollectionPiece | null {
  const list: CollectionPiece[] =
    current.kind === 'saree'
      ? sarees.map((s) => ({ ...s, kind: 'saree' }))
      : paintings.map((p) => ({ ...p, kind: 'painting' }));
  if (list.length <= 1) return null;
  const idx = list.findIndex((item) => item.slug === current.slug);
  if (idx === -1) return list[0];
  return list[(idx + 1) % list.length];
}

export function sanitizePhoneDigits(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string {
  const digits = sanitizePhoneDigits(whatsappNumber);
  const encoded = encodeURIComponent(message.trim());
  if (digits.length > 0) {
    return `https://wa.me/${digits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export function buildPieceEnquiryMessage(
  pieceName: string,
  kind: 'saree' | 'painting',
  brandName: string
): string {
  const label = kind === 'saree' ? 'Patachitra saree' : 'Patachitra painting';
  return `Hello ${brandName}, I would like to enquire about the ${label}: "${pieceName}".`;
}

export function buildContactMessage(
  values: EnquiryFormValues,
  brandName: string
): string {
  const lines = [
    `Hello ${brandName},`,
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Interest: ${values.interest.trim()}`,
    `Message: ${values.message.trim()}`,
  ];
  return lines.join('\n');
}

export function validateEnquiryForm(values: EnquiryFormValues): {
  valid: boolean;
  errors: EnquiryFormErrors;
} {
  const errors: EnquiryFormErrors = {};
  const name = values.name.trim();
  const phone = values.phone.trim();
  const phoneDigits = sanitizePhoneDigits(phone);
  const interest = values.interest.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }

  if (!interest) {
    errors.interest = 'Please choose what you are enquiring about.';
  }

  if (message.length < 6) {
    errors.message = 'Please add a brief note about what you would like to see or ask.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Computes a GPU-composited transform (scale + clamped translate%) to focus on
 * hotspot coordinates (xPercent, yPercent) without exposing empty space past
 * the frame borders.
 */
export function computeHotspotZoomTransform(
  xPercent: number,
  yPercent: number,
  scale: number = 2.15
): ZoomTransform {
  const clampedScale = Math.max(1, Math.min(3.5, scale));
  if (clampedScale <= 1) {
    return { scale: 1, translateXPercent: 0, translateYPercent: 0 };
  }

  const clampedX = Math.max(0, Math.min(100, xPercent));
  const clampedY = Math.max(0, Math.min(100, yPercent));

  // When using transform: scale(s) translate(tx%, ty%) around transform-origin 50% 50%,
  // shifting the point (x, y) to centre (50, 50) requires translate = (50 - x)%.
  // Maximum pan before revealing frame edges is ((s - 1) / (2 * s)) * 100 in post-scale space,
  // which equals ((s - 1) / (2 * s)) * 100 * s = ((s - 1) / 2) * 100? Wait:
  // In CSS transform: scale(s) translate(tx%, ty%), translate happens in scaled coordinates:
  // Point p moves to: 50 + s * ((p - 50) + tx).
  // Left edge (p = 0) moves to: 50 + s * (-50 + tx) <= 0  =>  tx <= 50 * (s - 1) / s.
  // Right edge (p = 100) moves to: 50 + s * (50 + tx) >= 100  =>  tx >= -50 * (s - 1) / s.
  const maxTranslate = (50 * (clampedScale - 1)) / clampedScale;
  const rawTx = 50 - clampedX;
  const rawTy = 50 - clampedY;

  const translateXPercent = Math.max(-maxTranslate, Math.min(maxTranslate, rawTx));
  const translateYPercent = Math.max(-maxTranslate, Math.min(maxTranslate, rawTy));

  return {
    scale: clampedScale,
    translateXPercent: Number(translateXPercent.toFixed(2)),
    translateYPercent: Number(translateYPercent.toFixed(2)),
  };
}

export function formatRoleLabel(role: 'full' | 'pallu' | 'border' | 'detail'): string {
  switch (role) {
    case 'full':
      return 'Full view';
    case 'pallu':
      return 'Pallu';
    case 'border':
      return 'Border';
    case 'detail':
      return 'Detail';
  }
}
