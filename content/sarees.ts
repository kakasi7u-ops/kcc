import type { Saree } from './types';

/**
 * Sarees showcase data.
 * Preview records below use reference photography in /public/demo and sample copy
 * flagged `demo: true`. Production release builds fail until every `demo: true` item
 * is replaced with verified KCC photography and confirmed details.
 *
 * Strict rules:
 * - Never state a piece uses natural colours unless confirmed for that piece.
 * - Never invent prices, awards, certifications, testimonials, or artisan names.
 * - Artisan credit renders ONLY when `artisan.consent === true`.
 */
export const sarees: Saree[] = [
  {
    slug: 'saree-sample-01',
    name: 'Hingula Temple Pallu Saree',
    demo: true,
    featured: true,
    motifImageIndex: 0,
    images: [
      {
        src: '/demo/hero-patachitra-saree.jpg',
        alt: 'Reference image of a draped Patachitra tussar silk saree with crimson narrative pallu and lotus-bud temple border',
        role: 'full',
        aspectRatio: '3 / 4',
        isReferenceDemo: true,
      },
      {
        src: '/demo/saree-pallu-study.jpg',
        alt: 'Reference detail study showing painted border bands and narrative panels on silk',
        role: 'pallu',
        aspectRatio: '3 / 4',
        isReferenceDemo: true,
      },
    ],
    theme: '',
    tale: 'Sample preview description: A full-length saree composition built around a deep hingula-red pallu divided into classical niches, framed by rows of opening lotus buds and fine lamp-black outlines.',
    motifs: [
      {
        x: 56,
        y: 54,
        title: 'Central narrative niche',
        meaning:
          'Sample preview note: Classical figures framed beneath arched temple foliage on a solid crimson ground.',
      },
      {
        x: 54,
        y: 74,
        title: 'Lotus blossom frieze',
        meaning:
          'Sample preview note: Repeating open lotuses anchored between parallel hairline rules across the lower pallu.',
      },
      {
        x: 45,
        y: 28,
        title: 'Floral border runner',
        meaning:
          'Sample preview note: A continuous creeping vine carrying small rosettes along the drape edge.',
      },
    ],
    fabric: 'Tussar silk (sample preview entry — confirm cloth for each KCC piece)',
    colours: [
      {
        name: 'Hingula red',
        source: 'Sample colour reference — confirm paint medium before release',
        swatchHex: '#8E1F1B',
      },
      {
        name: 'Sankha white',
        source: 'Sample colour reference — confirm paint medium before release',
        swatchHex: '#EFEDE6',
      },
      {
        name: 'Kala black',
        source: 'Sample colour reference — confirm paint medium before release',
        swatchHex: '#17120F',
      },
    ],
    artisan: undefined,
    daysToMake: undefined,
    care: 'Sample preview care note: Air after wearing, fold with unbleached muslin along painted areas, and consult the studio before dry cleaning.',
  },
  {
    slug: 'saree-sample-02',
    name: 'Neela Peacock Medallion Saree',
    demo: true,
    featured: true,
    motifImageIndex: 0,
    images: [
      {
        src: '/demo/saree-neela-tussar.jpg',
        alt: 'Reference image of an indigo and unbleached tussar silk saree painted with a peacock and circular lotus medallions',
        role: 'full',
        aspectRatio: '3 / 4',
        isReferenceDemo: true,
      },
      {
        src: '/demo/hero-patachitra-saree.jpg',
        alt: 'Reference drape detail on handwoven silk',
        role: 'border',
        aspectRatio: '3 / 4',
        isReferenceDemo: true,
      },
    ],
    theme: '',
    tale: 'Sample preview description: Unbleached raw tussar silk contrasted with deep indigo shoulders, opening onto a broad pallu centered on a single stylized peacock nested in curling vine medallions.',
    motifs: [
      {
        x: 56,
        y: 57,
        title: 'Peacock in foliage',
        meaning:
          'Sample preview note: Layered tail plumes outlined in fine black brushwork across the unbleached pallu field.',
      },
      {
        x: 54,
        y: 41,
        title: 'Indigo lotus roundels',
        meaning:
          'Sample preview note: Three circular lotus medallions set against deep neela blue above the central bird.',
      },
    ],
    fabric: 'Unbleached tussar silk (sample preview entry)',
    colours: [
      {
        name: 'Neela indigo',
        source: 'Sample colour reference — confirm paint medium before release',
        swatchHex: '#1F2F5C',
      },
      {
        name: 'Haritala ochre',
        source: 'Sample colour reference — confirm paint medium before release',
        swatchHex: '#D9A21B',
      },
    ],
    artisan: undefined,
    care: 'Sample preview care note: Store flat or rolled in cotton cloth away from direct afternoon sunlight.',
  },
  {
    slug: 'saree-sample-03',
    name: 'Haritala Procession Border Saree',
    demo: true,
    featured: true,
    motifImageIndex: 0,
    images: [
      {
        src: '/demo/saree-ochre-panel.jpg',
        alt: 'Reference image of a conch-white and ochre Patachitra silk saree with vertical procession border panels',
        role: 'full',
        aspectRatio: '3 / 4',
        isReferenceDemo: true,
      },
      {
        src: '/demo/saree-pallu-study.jpg',
        alt: 'Reference close view of painted procession niches at the lower edge',
        role: 'pallu',
        aspectRatio: '3 / 4',
        isReferenceDemo: true,
      },
    ],
    theme: '',
    tale: 'Sample preview description: Twin vertical story bands run the full height of the drape, meeting two tiered registers of arched pavilions and royal elephants along the hem.',
    fabric: 'Tussar silk (sample preview entry)',
    care: 'Sample preview care note: Refold periodically so painted panels never rest permanently on sharp creases.',
  },
  {
    slug: 'saree-sample-04',
    name: 'Pavilion Register Pallu Study',
    demo: true,
    featured: true,
    motifImageIndex: 0,
    images: [
      {
        src: '/demo/saree-pallu-study.jpg',
        alt: 'Reference macro study of tiered arched pavilions and procession figures painted across a silk pallu',
        role: 'pallu',
        aspectRatio: '3 / 4',
        isReferenceDemo: true,
      },
      {
        src: '/demo/saree-ochre-panel.jpg',
        alt: 'Reference full-length drape of the ochre narrative saree',
        role: 'full',
        aspectRatio: '3 / 4',
        isReferenceDemo: true,
      },
    ],
    theme: '',
    tale: 'Sample preview description: A study of fine miniature registers painted in crisp black linework over warm ochre and cream grounds, demonstrating how narrative bands anchor the lower fall of a saree.',
    fabric: 'Tussar silk (sample preview entry)',
    care: 'Sample preview care note: Keep dry and store wrapped in breathable cotton.',
  },
];
