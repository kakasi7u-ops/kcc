import type { SiteConfig } from './types';

/**
 * Single authoritative brand constant.
 */
export const BRAND_NAME = 'KCC – Kalinga Craft and Cousin' as const;

/**
 * Client facts for KCC.
 * Leave unknown values as empty strings ('') or undefined.
 * In development, missing fields display "[To be confirmed: ...]".
 * In production, blocks with missing fields are hidden automatically.
 */
export const siteConfig: SiteConfig = {
  brandName: BRAND_NAME,
  shortMark: 'KCC',
  city: 'Bhubaneswar',
  state: 'Odisha',
  heroHeadline: 'Hand-painted Patachitra sarees and paintings',
  heroIntro: '',
  heroPieceSlug: 'saree-sample-01',
  featuredReadSareeSlug: 'saree-sample-01',
  studioNote: '',
  contact: {
    whatsappNumber: '',
    phoneDisplay: '',
    phoneHref: '',
    email: '',
    address: '',
    hours: '',
    coordinates: undefined,
  },
  social: [],
  footerCredit: 'Made by - Cynerza Systems Private Limited',
};
