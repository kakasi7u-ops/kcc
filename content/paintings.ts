import type { Painting } from './types';

/**
 * Patachitra paintings showcase data.
 * Replace each record with real KCC paintings, photographs, and verified details.
 */
export const paintings: Painting[] = [
  {
    slug: 'painting-sample-01',
    name: '[To be confirmed: First Patachitra painting title]',
    featured: true,
    motifImageIndex: 0,
    images: [
      {
        src: '',
        alt: 'Full view of first Patachitra painting — photograph pending',
        role: 'full',
        aspectRatio: '4 / 3',
      },
      {
        src: '',
        alt: 'Border and brushwork detail of first Patachitra painting — photograph pending',
        role: 'detail',
        aspectRatio: '1 / 1',
      },
    ],
    theme: '',
    tale: '[To be confirmed: Verified subject and composition notes for this painting.]',
    motifs: [
      {
        x: 50,
        y: 44,
        title: '[To be confirmed: Central motif title]',
        meaning: '[To be confirmed: Verified meaning of the central painted scene.]',
      },
      {
        x: 20,
        y: 78,
        title: '[To be confirmed: Border motif title]',
        meaning: '[To be confirmed: Verified description of the painted pata border.]',
      },
    ],
    surface: '[To be confirmed: Surface, e.g. prepared cotton patta, tussar silk, or palm leaf]',
    dimensions: '[To be confirmed: Dimensions in cm or inches]',
    care: '[To be confirmed: Framing and storage guidance.]',
  },
  {
    slug: 'painting-sample-02',
    name: '[To be confirmed: Second Patachitra painting title]',
    featured: true,
    images: [
      {
        src: '',
        alt: 'Vertical view of second Patachitra painting — photograph pending',
        role: 'full',
        aspectRatio: '3 / 4',
      },
      {
        src: '',
        alt: 'Close linework study of second Patachitra painting — photograph pending',
        role: 'detail',
        aspectRatio: '4 / 3',
      },
    ],
    theme: '',
    tale: '[To be confirmed: Verified subject notes for this painting.]',
    surface: '[To be confirmed: Surface medium]',
    dimensions: '[To be confirmed: Dimensions]',
  },
  {
    slug: 'painting-sample-03',
    name: '[To be confirmed: Third Patachitra painting title]',
    featured: true,
    images: [
      {
        src: '',
        alt: 'Horizontal scroll view of third Patachitra painting — photograph pending',
        role: 'full',
        aspectRatio: '16 / 10',
      },
    ],
    theme: '',
    surface: '[To be confirmed: Surface medium]',
    dimensions: '[To be confirmed: Dimensions]',
  },
];
