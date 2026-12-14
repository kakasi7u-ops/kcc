export type ImageRole = 'full' | 'pallu' | 'border' | 'detail';

export interface PieceImage {
  /** Local /public/demo/... path during preview, or verified client photography path for release. */
  src: string;
  alt: string;
  role: ImageRole;
  /** CSS aspect ratio string, e.g. "3 / 4", "4 / 3", "16 / 10", "1 / 1" */
  aspectRatio?: string;
  /** True when the image is a preview reference asset from /public/demo (not KCC's own photography). */
  isReferenceDemo?: boolean;
  /** Optional focal point for CSS object-position, e.g. "50% 30%". */
  objectPosition?: string;
}

export interface DemoImageCredit {
  id: string;
  src: string;
  title: string;
  author: string;
  license: string;
  source: string;
  notice: 'Reference image, not KCC work';
  demo: true;
}

export interface MotifHotspot {
  /** Percentage from left edge (0-100), set manually by the client on the real photograph */
  x: number;
  /** Percentage from top edge (0-100), set manually by the client on the real photograph */
  y: number;
  title: string;
  meaning: string;
}

export interface PigmentInfo {
  name: string;
  source?: string;
  swatchHex?: string;
}

export interface ArtisanCredit {
  name: string;
  village?: string;
  /** Artisan name and village render ONLY when consent is explicitly true. */
  consent: boolean;
}

export interface Saree {
  slug: string;
  name: string;
  images: PieceImage[];
  theme?: string;
  tale?: string;
  motifs?: MotifHotspot[];
  /** Index of the image in `images` that the motif x/y coordinates map to (defaults to 0). */
  motifImageIndex?: number;
  fabric?: string;
  colours?: PigmentInfo[];
  artisan?: ArtisanCredit;
  daysToMake?: number;
  care?: string;
  featured?: boolean;
  /** Flagged true while sample preview copy or reference photography is in use. */
  demo?: boolean;
}

export interface Painting {
  slug: string;
  name: string;
  images: PieceImage[];
  theme?: string;
  tale?: string;
  motifs?: MotifHotspot[];
  motifImageIndex?: number;
  /** Surface such as cloth patta, tussar silk, or palm leaf (only when confirmed for this piece). */
  surface?: string;
  dimensions?: string;
  colours?: PigmentInfo[];
  artisan?: ArtisanCredit;
  daysToMake?: number;
  care?: string;
  featured?: boolean;
  /** Flagged true while sample preview copy or reference photography is in use. */
  demo?: boolean;
}

export type CollectionPiece =
  | (Saree & { kind: 'saree' })
  | (Painting & { kind: 'painting' });

export interface SocialLink {
  label: string;
  href: string;
}

export interface StudioCoordinates {
  lat: number;
  lng: number;
}

export interface SiteConfig {
  brandName: string;
  shortMark: string;
  city: string;
  state: string;
  heroHeadline: string;
  heroIntro: string;
  heroPieceSlug: string;
  featuredReadSareeSlug: string;
  studioNote: string;
  /** True while preview sample fields remain in SiteConfig. Must be false for production release. */
  demo?: boolean;
  contact: {
    /** Digits only with country code, e.g. "919876543210". Empty until confirmed. */
    whatsappNumber: string;
    /** Display phone number. Empty until confirmed. */
    phoneDisplay: string;
    /** Callable tel string, e.g. "+919876543210". Empty until confirmed. */
    phoneHref: string;
    email: string;
    address: string;
    hours: string;
    coordinates?: StudioCoordinates;
  };
  social: SocialLink[];
  footerCredit: string;
}

export interface CraftProcessStep {
  number: string;
  title: string;
  mediumNote: string;
  description: string;
  image: PieceImage;
  demo?: boolean;
}

export interface TraditionalPigment {
  name: string;
  odiaTerm: string;
  swatchHex: string;
  traditionalSource: string;
  onDarkText?: boolean;
}

export interface StorySection {
  id: string;
  heading: string;
  body: string;
  image?: PieceImage;
  demo?: boolean;
}

export interface JournalEntry {
  slug: string;
  title: string;
  publishedDate: string;
  summary: string;
  author?: string;
  coverImage?: PieceImage;
  paragraphs: string[];
  demo?: boolean;
}
