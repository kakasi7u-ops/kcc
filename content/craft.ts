import type { CraftProcessStep, TraditionalPigment } from './types';

/**
 * Editable Craft page content.
 * General facts below describe the Odisha Patachitra tradition and are NOT claims
 * about any individual KCC piece unless that piece's own data specifies it.
 * Note: Steps distinguish cloth patta preparation from tussar silk saree work.
 */
export const craftIntro = {
  odiaAccent: 'ପଟ୍ଟଚିତ୍ର',
  headline: 'Patta means cloth, chitra means picture',
  lead: 'Patachitra is a painting tradition of Odisha closely linked to the Jagannath culture of Puri and the craft village of Raghurajpur. Alongside prepared cotton cloth, painters also work on tussar silk and palm leaf.',
  silkDistinctionNote:
    'A cotton cloth patta and a painted tussar silk saree do not share the same ground preparation. Each step below can be edited in /content/craft.ts to match KCC’s confirmed studio process.',
};

export const craftProcessSteps: CraftProcessStep[] = [
  {
    number: '01',
    title: 'Preparing the ground',
    mediumNote: 'Traditional cloth patta (cotton)',
    description:
      'For a traditional cloth patta, layers of cotton cloth are coated with a paste of white stone powder and tamarind-seed gum, dried, and burnished to a firm painting surface. Tussar silk sarees are not coated in this stiff patta paste so the cloth keeps its drape.',
    image: {
      src: '',
      alt: 'Preparation of the painting ground — photograph pending',
      role: 'detail',
      aspectRatio: '4 / 3',
    },
  },
  {
    number: '02',
    title: 'Ruling the border and layout',
    mediumNote: 'Cloth patta & silk saree — [To be confirmed: KCC workflow details]',
    description:
      '[To be confirmed: How KCC artisans lay out the border rules, pallu panels, and proportions before painting begins.]',
    image: {
      src: '',
      alt: 'Initial border ruling and layout on cloth — photograph pending',
      role: 'border',
      aspectRatio: '4 / 3',
    },
  },
  {
    number: '03',
    title: 'Sketching the figures and motifs',
    mediumNote: 'Editable studio step',
    description:
      '[To be confirmed: How figures, floral borders, and narrative scenes are drawn prior to filling colour.]',
    image: {
      src: '',
      alt: 'Hand-drawn outline work before colour filling — photograph pending',
      role: 'detail',
      aspectRatio: '4 / 3',
    },
  },
  {
    number: '04',
    title: 'Filling the flat colour fields',
    mediumNote: 'Editable studio step',
    description:
      '[To be confirmed: Layering the broad colour grounds and figure colours. Confirm whether specific KCC works use mineral, natural, or fabric pigments before stating here.]',
    image: {
      src: '',
      alt: 'Applying flat pigment grounds — photograph pending',
      role: 'detail',
      aspectRatio: '4 / 3',
    },
  },
  {
    number: '05',
    title: 'Fine linework and finishing',
    mediumNote: 'Editable studio step',
    description:
      '[To be confirmed: Final fine outlines, decorative border dots, and finishing steps for sarees versus framed patas.]',
    image: {
      src: '',
      alt: 'Fine black linework and finishing — photograph pending',
      role: 'detail',
      aspectRatio: '4 / 3',
    },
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
