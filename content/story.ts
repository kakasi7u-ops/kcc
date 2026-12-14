import type { PieceImage, StorySection } from './types';

/**
 * Our Story content for KCC – Kalinga Craft and Cousin.
 * Leave values empty until verified facts from KCC are provided.
 * Empty sections show "[To be confirmed: ...]" in development and hide in production.
 */
export const storyIntro: {
  headline: string;
  standfirst: string;
  studioPlate: PieceImage;
} = {
  headline: 'Our story',
  standfirst: '',
  studioPlate: {
    src: '',
    alt: 'Wide architectural view of KCC studio in Bhubaneswar — photograph pending',
    role: 'full',
    aspectRatio: '16 / 9',
  },
};

export const storySections: StorySection[] = [
  {
    id: 'origin',
    heading: 'How KCC began',
    body: '',
    image: {
      src: '',
      alt: 'KCC studio and archive in Bhubaneswar — photograph pending',
      role: 'full',
      aspectRatio: '4 / 3',
    },
  },
  {
    id: 'people',
    heading: 'The people behind the work',
    body: '',
    image: {
      src: '',
      alt: 'People at KCC (only published with consent) — photograph pending',
      role: 'detail',
      aspectRatio: '3 / 4',
    },
  },
  {
    id: 'workshop',
    heading: 'In Bhubaneswar',
    body: '',
    image: {
      src: '',
      alt: 'KCC Bhubaneswar viewing space — photograph pending',
      role: 'full',
      aspectRatio: '16 / 10',
    },
  },
];
