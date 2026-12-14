import type { Painting } from './types';

/**
 * Patachitra paintings showcase data.
 * Preview records below use /public/demo reference photography and sample copy
 * flagged `demo: true`. Replace every record before production release.
 */
export const paintings: Painting[] = [
  {
    slug: 'painting-sample-01',
    name: 'Hingula Ground Sacred Study',
    demo: true,
    featured: true,
    motifImageIndex: 0,
    images: [
      {
        src: '/demo/look-closer-pata.jpg',
        alt: 'Reference archival image of a horizontal Odisha Patachitra cloth painting on deep hingula red ground with central stylized figure, floral creeper border, and flowering trees',
        role: 'full',
        aspectRatio: '16 / 10',
        isReferenceDemo: true,
      },
      {
        src: '/demo/painting-lotus-study.jpg',
        alt: 'Reference close detail of Patachitra brushwork',
        role: 'detail',
        aspectRatio: '1 / 1',
        isReferenceDemo: true,
      },
    ],
    theme: '',
    tale: 'Sample preview description: A horizontal cloth composition balancing a bold central visage with a flowering grove and spotted deer, enclosed within a three-band floral creeper and conch-white bead border.',
    motifs: [
      {
        x: 36,
        y: 49,
        title: 'The gaze and fine outline',
        meaning:
          'Sample preview note: Elongated lotus eyes and steady black ink contours anchor the entire composition.',
      },
      {
        x: 14,
        y: 16,
        title: 'Three-band pata border',
        meaning:
          'Sample preview note: Outer crimson selvage, floral rosette vine, and inner conch-white bead track.',
      },
      {
        x: 76,
        y: 54,
        title: 'Stippled foliage and deer',
        meaning:
          'Sample preview note: Delicate single-hair brushstrokes build leaves, blossoms, and meadow figures over flat red ground.',
      },
    ],
    surface: 'Prepared cotton cloth patta (sample preview entry)',
    dimensions: 'Sample preview format — confirm exact cm dimensions per piece',
    care: 'Sample preview care note: Frame behind UV-filtering glass with an archival spacer so the painted cloth never touches the glass.',
  },
  {
    slug: 'painting-sample-02',
    name: 'Kadamba Grove and Temple Spires',
    demo: true,
    featured: true,
    images: [
      {
        src: '/demo/painting-temple-grove.jpg',
        alt: 'Reference archival image of a vertical Patachitra scroll showing temple spires, peacocks in flowering trees, and a lotus pond',
        role: 'full',
        aspectRatio: '3 / 4',
        isReferenceDemo: true,
      },
      {
        src: '/demo/painting-lotus-study.jpg',
        alt: 'Reference detail of lotus blossoms and birds at the base of the painting',
        role: 'detail',
        aspectRatio: '1 / 1',
        isReferenceDemo: true,
      },
    ],
    theme: '',
    tale: 'Sample preview description: A vertical narrative scroll moving from curved Odishan temple shikharas in the upper canopy down through flowering kadamba branches to a rippling lotus pond.',
    surface: 'Prepared cotton cloth patta (sample preview entry)',
    dimensions: 'Sample preview format — confirm exact cm dimensions per piece',
    care: 'Sample preview care note: Hang away from humid walls and direct harsh sun.',
  },
  {
    slug: 'painting-sample-03',
    name: 'Lotus Pond Brushwork Detail',
    demo: true,
    featured: true,
    images: [
      {
        src: '/demo/painting-lotus-study.jpg',
        alt: 'Reference square detail study of painted lotus flowers, cranes, and water ripples',
        role: 'detail',
        aspectRatio: '1 / 1',
        isReferenceDemo: true,
      },
      {
        src: '/demo/painting-temple-grove.jpg',
        alt: 'Reference full vertical painting showing the lotus pond in context',
        role: 'full',
        aspectRatio: '3 / 4',
        isReferenceDemo: true,
      },
    ],
    theme: '',
    tale: 'Sample preview description: Close study of rhythmic wave lines, floating lotus leaves, and white-dotted plumage along the lower edge of a traditional scroll.',
    surface: 'Prepared cloth patta detail (sample preview entry)',
    dimensions: 'Sample preview format — confirm exact cm dimensions per piece',
  },
];
