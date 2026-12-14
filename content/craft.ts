import type { CraftProcessStep, TraditionalPigment } from './types';

/**
 * Editable Craft page & Home "The hands" content.
 * General facts below describe the Odisha Patachitra tradition and are NOT claims
 * about any individual KCC piece unless that piece's own data specifies it.
 * Steps marked `demo: true` contain sample studio copy pending KCC confirmation.
 */
export const craftIntro = {
  odiaAccent: 'ପଟ୍ଟଚିତ୍ର',
  headline: 'Patta means cloth, chitra means picture',
  lead: 'Patachitra is a painting tradition of Odisha closely linked to the Jagannath culture of Puri and the craft village of Raghurajpur. Alongside prepared cotton cloth, painters also work on tussar silk and palm leaf.',
  silkDistinctionNote:
    'A cotton cloth patta and a painted tussar silk saree do not share the same ground preparation. Each step below can be edited in /content/craft.ts to match KCC’s confirmed studio process.',
};

export const handsShowcasePhoto = {
  src: '/demo/hands-brushwork.jpg',
  alt: 'Reference study of hands holding a slender bamboo brush while outlining floral lotus scrollwork on raw tussar silk beside small pigment bowls',
  role: 'detail' as const,
  aspectRatio: '3 / 4',
  isReferenceDemo: true,
  caption: 'Studio brushwork study — Reference image, not KCC work',
  demo: true as const,
};

export const craftProcessSteps: CraftProcessStep[] = [
  {
    number: '01',
    title: 'Preparing the ground',
    mediumNote: 'Cotton patta vs. tussar silk',
    description:
      'For a traditional cloth patta, layers of cotton cloth are coated with a paste of white stone powder and tamarind-seed gum, dried, and burnished smooth. Tussar silk sarees are kept unstarched so the cloth retains its natural drape.',
    image: {
      src: '/demo/hands-brushwork.jpg',
      alt: 'Reference study of cloth laid flat on a studio table before painting',
      role: 'detail',
      aspectRatio: '4 / 3',
      isReferenceDemo: true,
    },
    demo: true,
  },
  {
    number: '02',
    title: 'Ruling the border and layout',
    mediumNote: 'Framing the field first',
    description:
      'Every composition begins from its outer margin inward. Parallel tracks divide the border bands and anchor where the pallu, panels, and central figures will sit.',
    image: {
      src: '/demo/look-closer-pata.jpg',
      alt: 'Reference study of ruled multi-band borders framing a Patachitra cloth painting',
      role: 'border',
      aspectRatio: '4 / 3',
      isReferenceDemo: true,
    },
    demo: true,
  },
  {
    number: '03',
    title: 'Drawing the figures and motifs',
    mediumNote: 'Freehand brush outline',
    description:
      'Lotus vines, temple arches, birds, and narrative figures are drawn directly by hand with a fine brush — establishing proportion and rhythm before flat colour enters the cloth.',
    image: {
      src: '/demo/hands-brushwork.jpg',
      alt: 'Reference study of freehand lotus linework drawn on tussar silk',
      role: 'detail',
      aspectRatio: '4 / 3',
      isReferenceDemo: true,
    },
    demo: true,
  },
  {
    number: '04',
    title: 'Laying the flat colour fields',
    mediumNote: 'Broad pigment grounds',
    description:
      'Rich, unmodulated grounds — crimson red, deep indigo, ochre, or leaf green — are filled steadily around the contours so each motif stands cleanly against its field.',
    image: {
      src: '/demo/saree-neela-tussar.jpg',
      alt: 'Reference study of flat indigo and tussar fields painted on silk',
      role: 'detail',
      aspectRatio: '4 / 3',
      isReferenceDemo: true,
    },
    demo: true,
  },
  {
    number: '05',
    title: 'Fine linework and finishing',
    mediumNote: 'Final black contours & white stippling',
    description:
      'The closing pass brings crisp lamp-black outlines, tiny conch-white ornamental dots along garlands and borders, and final inspection before the cloth is rested.',
    image: {
      src: '/demo/painting-lotus-study.jpg',
      alt: 'Reference detail of delicate finishing linework and stippled motifs',
      role: 'detail',
      aspectRatio: '4 / 3',
      isReferenceDemo: true,
    },
    demo: true,
  },
];

/**
 * General traditional Odisha Patachitra pigments (tradition context only,
 * not a blanket claim about the paint used on any specific KCC saree or painting).
 */
export const traditionalPigments: TraditionalPigment[] = [
  {
    name: 'Sankha',
    odiaTerm: 'Conch-shell white',
    swatchHex: '#EFEDE6',
    traditionalSource: 'Traditionally prepared from powdered conch shell.',
    onDarkText: false,
  },
  {
    name: 'Kala',
    odiaTerm: 'Lamp-soot black',
    swatchHex: '#17120F',
    traditionalSource: 'Traditionally gathered from oil-lamp soot.',
    onDarkText: true,
  },
  {
    name: 'Hingula',
    odiaTerm: 'Hingula red',
    swatchHex: '#8E1F1B',
    traditionalSource: 'Traditional red mineral ground pigment of a pata.',
    onDarkText: true,
  },
  {
    name: 'Haritala',
    odiaTerm: 'Haritala yellow',
    swatchHex: '#D9A21B',
    traditionalSource: 'Traditional yellow stone pigment used in Patachitra.',
    onDarkText: false,
  },
];

export const raghurajpurContext = {
  heading: 'Puri, Raghurajpur, and the living tradition',
  paragraphs: [
    'In Odisha, Patachitra grew in close relationship with the Jagannath culture of Puri. The craft village of Raghurajpur is widely known as a centre of this painting lineage.',
    'While the classic form is painted on cotton cloth prepared with white stone powder and tamarind-seed gum, painters in Odisha also work on tussar silk and etched palm leaf.',
  ],
  kccRelationSlot: '',
};
