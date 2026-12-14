import type { Saree } from './types';

/**
 * Sarees showcase data.
 * Replace each record with real KCC sarees, photographs, and verified details.
 * Anti-hallucination note:
 * - Never state a piece uses natural colours unless confirmed for that piece.
 * - Artisan credit renders ONLY when `artisan.consent === true`.
 * - Hotspot x and y are percentages (0–100) positioned on the real image.
 */
export const sarees: Saree[] = [
  {
    slug: 'saree-sample-01',
    name: '[To be confirmed: Lead Patachitra saree title]',
    featured: true,
    motifImageIndex: 1,
    images: [
      {
        src: '',
        alt: 'Full drape view of lead hand-painted Patachitra saree — photograph pending',
        role: 'full',
        aspectRatio: '3 / 4',
      },
      {
        src: '',
        alt: 'Pallu study of lead Patachitra saree showing central painted motifs — photograph pending',
        role: 'pallu',
        aspectRatio: '4 / 3',
      },
      {
        src: '',
        alt: 'Painted border detail along the length of the saree — photograph pending',
        role: 'border',
        aspectRatio: '4 / 3',
      },
      {
        src: '',
        alt: 'Close brush linework detail of the painted saree — photograph pending',
        role: 'detail',
        aspectRatio: '1 / 1',
      },
    ],
    theme: '',
    tale: '[To be confirmed: The narrative painted across this saree and why it was chosen.]',
    motifs: [
      {
        x: 30,
        y: 34,
        title: '[To be confirmed: Motif 1 title]',
        meaning: '[To be confirmed: Verified meaning of this motif on the pallu.]',
      },
      {
        x: 64,
        y: 48,
        title: '[To be confirmed: Motif 2 title]',
        meaning: '[To be confirmed: Verified meaning of the central painted figure or panel.]',
      },
      {
        x: 45,
        y: 74,
        title: '[To be confirmed: Motif 3 title]',
        meaning: '[To be confirmed: Verified meaning of the border motif along the lower edge.]',
      },
    ],
    fabric: '[To be confirmed: Confirmed fabric, e.g. tussar silk or cotton]',
    colours: [
      {
        name: '[To be confirmed: Primary colour name]',
        source: '[To be confirmed: Pigment or paint type — confirm before publishing]',
        swatchHex: '#8E1F1B',
      },
      {
        name: '[To be confirmed: Ground colour name]',
        source: '[To be confirmed: Pigment or paint type — confirm before publishing]',
        swatchHex: '#EFEDE6',
      },
      {
        name: '[To be confirmed: Linework colour name]',
        source: '[To be confirmed: Pigment or paint type — confirm before publishing]',
        swatchHex: '#17120F',
      },
    ],
    artisan: {
      name: '[To be confirmed: Artisan name]',
      village: '[To be confirmed: Village]',
      consent: false,
    },
    daysToMake: undefined,
    care: '[To be confirmed: Verified storage and cleaning instructions for this saree.]',
  },
  {
    slug: 'saree-sample-02',
    name: '[To be confirmed: Second Patachitra saree title]',
    featured: true,
    motifImageIndex: 0,
    images: [
      {
        src: '',
        alt: 'Pallu composition of second Patachitra saree — photograph pending',
        role: 'pallu',
        aspectRatio: '4 / 3',
      },
      {
        src: '',
        alt: 'Full drape of second Patachitra saree — photograph pending',
        role: 'full',
        aspectRatio: '3 / 4',
      },
      {
        src: '',
        alt: 'Border motif study of second Patachitra saree — photograph pending',
        role: 'border',
        aspectRatio: '4 / 3',
      },
    ],
    theme: '',
    tale: '[To be confirmed: Story behind the second saree.]',
    motifs: [
      {
        x: 42,
        y: 38,
        title: '[To be confirmed: Motif 1 title]',
        meaning: '[To be confirmed: Verified meaning of this motif.]',
      },
      {
        x: 68,
        y: 62,
        title: '[To be confirmed: Motif 2 title]',
        meaning: '[To be confirmed: Verified meaning of this border detail.]',
      },
    ],
    fabric: '[To be confirmed: Confirmed fabric]',
    colours: [
      {
        name: '[To be confirmed: Colour 1]',
        source: '[To be confirmed: Confirmed colour medium]',
        swatchHex: '#1F2F5C',
      },
      {
        name: '[To be confirmed: Colour 2]',
        source: '[To be confirmed: Confirmed colour medium]',
        swatchHex: '#D9A21B',
      },
    ],
    artisan: {
      name: '[To be confirmed: Artisan name — shown only when consent is true]',
      village: '[To be confirmed: Village]',
      consent: true,
    },
    care: '[To be confirmed: Care instructions for this cloth.]',
  },
  {
    slug: 'saree-sample-03',
    name: '[To be confirmed: Third Patachitra saree title]',
    featured: true,
    images: [
      {
        src: '',
        alt: 'Full drape of third Patachitra saree — photograph pending',
        role: 'full',
        aspectRatio: '3 / 4',
      },
      {
        src: '',
        alt: 'Detail of hand-painted border on third Patachitra saree — photograph pending',
        role: 'detail',
        aspectRatio: '4 / 3',
      },
    ],
    theme: '',
    tale: '[To be confirmed: Story behind the third saree.]',
    fabric: '[To be confirmed: Confirmed fabric]',
  },
  {
    slug: 'saree-sample-04',
    name: '[To be confirmed: Fourth Patachitra saree title]',
    featured: true,
    images: [
      {
        src: '',
        alt: 'Wide pallu view of fourth Patachitra saree — photograph pending',
        role: 'pallu',
        aspectRatio: '16 / 10',
      },
      {
        src: '',
        alt: 'Full drape of fourth Patachitra saree — photograph pending',
        role: 'full',
        aspectRatio: '3 / 4',
      },
    ],
    theme: '',
    tale: '[To be confirmed: Story behind the fourth saree.]',
    fabric: '[To be confirmed: Confirmed fabric]',
    care: '[To be confirmed: Care instructions.]',
  },
];
