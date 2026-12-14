import type { SiteConfig } from './types';

/**
 * Single authoritative brand constant.
 */
export const BRAND_NAME = 'KCC – Kalinga Craft and Cousin' as const;

/**
 * Client facts for KCC.
 * Preview fields below use restrained sample copy flagged `demo: true`.
 * Production release builds (`KCC_PRODUCTION_RELEASE=true`) fail while `demo: true` remains.
 * Never invent phone numbers, street numbers, prices, awards, testimonials, or artisan names.
 */
export const siteConfig: SiteConfig = {
  brandName: BRAND_NAME,
  shortMark: 'KCC',
  city: 'Bhubaneswar',
  state: 'Odisha',
  heroHeadline: 'Patachitra, painted to wear and keep',
  heroIntro:
    'Hand-painted sarees and cloth paintings from Bhubaneswar, Odisha — shown in full detail so you can read every border and motif before visiting in person.',
  heroPieceSlug: 'saree-sample-01',
  featuredReadSareeSlug: 'saree-sample-01',
  studioNote:
    'Each saree and painting is viewed in natural daylight in Bhubaneswar or discussed directly over WhatsApp. No online cart or fixed catalogue checkout.',
  demo: true,
  contact: {
    whatsappNumber: '',
    phoneDisplay: '',
    phoneHref: '',
    email: '',
    address:
      'Bhubaneswar, Odisha — viewing room street address shared upon enquiry (sample preview text)',
    hours:
      'Tuesday to Sunday, 11:00 am – 7:00 pm · Private viewings by message (sample preview hours)',
    coordinates: undefined,
  },
  social: [],
  footerCredit: 'Made by - Cynerza Systems Private Limited',
};
