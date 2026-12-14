import type { DemoImageCredit } from './types';

/**
 * Reference image credits for Phase 6A art-direction preview assets in /public/demo.
 * Every item here is flagged `demo: true` and marked "Reference image, not KCC work".
 * Remove all entries and replace with KCC's real photographs before production release.
 */
export const demoImageCredits: DemoImageCredit[] = [
  {
    id: 'demo-hero-saree',
    src: '/demo/hero-patachitra-saree.jpg',
    title: 'Draped tussar silk saree study (Hero & Collection preview)',
    author: 'AI Studio preview reference generator (Gemini image synthesis)',
    license: 'Preview placeholder only — replace prior to production release',
    source: '/public/demo/hero-patachitra-saree.jpg',
    notice: 'Reference image, not KCC work',
    demo: true,
  },
  {
    id: 'demo-look-closer-pata',
    src: '/demo/look-closer-pata.jpg',
    title: 'Archival cloth patta painting study (Look Closer & Gallery wall)',
    author: 'AI Studio preview reference generator (Gemini image synthesis)',
    license: 'Preview placeholder only — replace prior to production release',
    source: '/public/demo/look-closer-pata.jpg',
    notice: 'Reference image, not KCC work',
    demo: true,
  },
  {
    id: 'demo-saree-neela',
    src: '/demo/saree-neela-tussar.jpg',
    title: 'Indigo and natural tussar peacock pallu study',
    author: 'AI Studio preview reference generator (Gemini image synthesis)',
    license: 'Preview placeholder only — replace prior to production release',
    source: '/public/demo/saree-neela-tussar.jpg',
    notice: 'Reference image, not KCC work',
    demo: true,
  },
  {
    id: 'demo-saree-ochre',
    src: '/demo/saree-ochre-panel.jpg',
    title: 'Ochre and conch-white narrative panel saree study',
    author: 'AI Studio preview reference generator (Gemini image synthesis)',
    license: 'Preview placeholder only — replace prior to production release',
    source: '/public/demo/saree-ochre-panel.jpg',
    notice: 'Reference image, not KCC work',
    demo: true,
  },
  {
    id: 'demo-saree-pallu-study',
    src: '/demo/saree-pallu-study.jpg',
    title: 'Lower narrative border macro crop (derived from saree-ochre-panel.jpg)',
    author: 'AI Studio preview reference generator (cropped locally via sharp)',
    license: 'Preview placeholder only — replace prior to production release',
    source: '/public/demo/saree-pallu-study.jpg',
    notice: 'Reference image, not KCC work',
    demo: true,
  },
  {
    id: 'demo-hands-brushwork',
    src: '/demo/hands-brushwork.jpg',
    title: 'Studio brushwork hands study (anonymous reference, not KCC artisan)',
    author: 'AI Studio preview reference generator (Gemini image synthesis)',
    license: 'Preview placeholder only — replace prior to production release',
    source: '/public/demo/hands-brushwork.jpg',
    notice: 'Reference image, not KCC work',
    demo: true,
  },
  {
    id: 'demo-painting-temple-grove',
    src: '/demo/painting-temple-grove.jpg',
    title: 'Vertical sacred grove and temple spires scroll study',
    author: 'AI Studio preview reference generator (Gemini image synthesis)',
    license: 'Preview placeholder only — replace prior to production release',
    source: '/public/demo/painting-temple-grove.jpg',
    notice: 'Reference image, not KCC work',
    demo: true,
  },
  {
    id: 'demo-painting-lotus-study',
    src: '/demo/painting-lotus-study.jpg',
    title: 'Lotus pond brushwork detail crop (derived from painting-temple-grove.jpg)',
    author: 'AI Studio preview reference generator (cropped locally via sharp)',
    license: 'Preview placeholder only — replace prior to production release',
    source: '/public/demo/painting-lotus-study.jpg',
    notice: 'Reference image, not KCC work',
    demo: true,
  },
];
