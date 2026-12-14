import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildContactMessage,
  buildPieceEnquiryMessage,
  buildWhatsAppUrl,
  computeHotspotZoomTransform,
  filterConfirmedColours,
  filterConfirmedMotifs,
  getCollectionThemes,
  getNextHotspotIndex,
  getVisibleChapters,
  resolveConfirmedText,
  shouldShowArtisan,
  validateEnquiryForm,
} from './content-helpers';
import type { CollectionPiece } from '../content/types';
import {
  assertNoDemoContentForRelease,
  collectDemoItems,
  isProductionReleaseFlag,
} from './demo-guard';

test('resolveConfirmedText shows marker in dev and hides in production', () => {
  const devEmpty = resolveConfirmedText('', 'Studio hours', false);
  assert.deepEqual(devEmpty, {
    text: '[To be confirmed: Studio hours]',
    isPending: true,
  });

  const prodEmpty = resolveConfirmedText('', 'Studio hours', true);
  assert.equal(prodEmpty, null);

  const prodMarker = resolveConfirmedText('[To be confirmed: Hours]', 'Studio hours', true);
  assert.equal(prodMarker, null);

  const prodReal = resolveConfirmedText('Tue–Sun, 11am–7pm', 'Studio hours', true);
  assert.deepEqual(prodReal, {
    text: 'Tue–Sun, 11am–7pm',
    isPending: false,
  });
});

test('shouldShowArtisan enforces explicit consent === true', () => {
  assert.equal(shouldShowArtisan(undefined, false), false);
  assert.equal(
    shouldShowArtisan({ name: 'Artisan A', village: 'Raghurajpur', consent: false }, false),
    false
  );
  assert.equal(
    shouldShowArtisan({ name: 'Artisan A', village: 'Raghurajpur', consent: true }, true),
    true
  );
  assert.equal(
    shouldShowArtisan(
      { name: '[To be confirmed: Artisan name]', consent: true },
      true
    ),
    false
  );
});

test('getVisibleChapters omits chapters without confirmed data', () => {
  const minimalPiece: CollectionPiece = {
    kind: 'saree',
    slug: 'minimal',
    name: 'Test Saree',
    images: [{ src: '', alt: 'Test', role: 'full' }],
    tale: 'A verified story.',
    artisan: { name: 'Someone', consent: false },
  };

  assert.deepEqual(getVisibleChapters(minimalPiece, true), ['tale']);

  const consentedPiece: CollectionPiece = {
    ...minimalPiece,
    artisan: { name: 'Verified Artisan', consent: true },
    care: 'Dry clean only.',
  };
  assert.deepEqual(getVisibleChapters(consentedPiece, true), [
    'tale',
    'hands',
    'care',
  ]);
});

test('getCollectionThemes returns empty array when no real themes exist', () => {
  assert.deepEqual(getCollectionThemes([{ theme: '' }, { theme: undefined }], false), []);
  assert.deepEqual(
    getCollectionThemes(
      [{ theme: 'Dasavatara' }, { theme: 'Dasavatara' }, { theme: 'Tree of life' }],
      true
    ),
    ['Dasavatara', 'Tree of life']
  );
});

test('WhatsApp URL builder handles confirmed and unconfirmed numbers', () => {
  const msg = buildPieceEnquiryMessage(
    'Crimson Pallu Saree',
    'saree',
    'KCC – Kalinga Craft and Cousin'
  );
  assert.match(msg, /Crimson Pallu Saree/);
  assert.match(msg, /KCC – Kalinga Craft and Cousin/);

  const withNumber = buildWhatsAppUrl('+91 98765-43210', msg);
  assert.ok(withNumber.startsWith('https://wa.me/919876543210?text='));

  const withoutNumber = buildWhatsAppUrl('', msg);
  assert.ok(withoutNumber.startsWith('https://wa.me/?text='));

  const contactMsg = buildContactMessage(
    {
      name: 'Ananya',
      phone: '+91 9876543210',
      interest: 'Patachitra sarees',
      message: 'Looking to visit the Bhubaneswar studio.',
    },
    'KCC – Kalinga Craft and Cousin'
  );
  assert.match(contactMsg, /Name: Ananya/);
  assert.match(contactMsg, /Interest: Patachitra sarees/);
});

test('validateEnquiryForm catches missing or invalid fields and accepts valid input', () => {
  const bad = validateEnquiryForm({
    name: 'A',
    phone: '123',
    interest: '',
    message: 'Hi',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.interest);
  assert.ok(bad.errors.message);

  const good = validateEnquiryForm({
    name: 'Priya Mohanty',
    phone: '+91 98765 43210',
    interest: 'Patachitra sarees',
    message: 'Would like to view sarees in person next week.',
  });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
});

test('computeHotspotZoomTransform centres middle hotspots and clamps corner hotspots', () => {
  const center = computeHotspotZoomTransform(50, 50, 2);
  assert.deepEqual(center, {
    scale: 2,
    translateXPercent: 0,
    translateYPercent: 0,
  });

  // At scale 2, maxTranslate = 50 * (2 - 1) / 2 = 25%
  const topLeft = computeHotspotZoomTransform(5, 5, 2);
  assert.equal(topLeft.scale, 2);
  assert.equal(topLeft.translateXPercent, 25);
  assert.equal(topLeft.translateYPercent, 25);

  const bottomRight = computeHotspotZoomTransform(95, 95, 2);
  assert.equal(bottomRight.translateXPercent, -25);
  assert.equal(bottomRight.translateYPercent, -25);
});

test('filterConfirmedMotifs and filterConfirmedColours strip unconfirmed items in production', () => {
  const motifs = [
    { x: 20, y: 30, title: '[To be confirmed: M1]', meaning: '[To be confirmed: Desc]' },
    { x: 50, y: 50, title: 'Lotus border', meaning: 'Confirmed motif note.' },
  ];
  assert.equal(filterConfirmedMotifs(motifs, false).length, 2);
  assert.equal(filterConfirmedMotifs(motifs, true).length, 1);
  assert.equal(filterConfirmedMotifs(motifs, true)[0]?.title, 'Lotus border');

  const colours = [
    { name: 'Crimson', source: '[To be confirmed: Paint type]', swatchHex: '#8E1F1B' },
    { name: '[To be confirmed: Ground]', source: 'Unknown', swatchHex: '#EFEDE6' },
  ];
  const prodColours = filterConfirmedColours(colours, true);
  assert.equal(prodColours.length, 1);
  assert.equal(prodColours[0]?.name, 'Crimson');
  assert.equal(prodColours[0]?.source, undefined);
});

test('getNextHotspotIndex cycles cleanly for keyboard navigation', () => {
  assert.equal(getNextHotspotIndex(null, 3, 'next'), 0);
  assert.equal(getNextHotspotIndex(null, 3, 'prev'), 2);
  assert.equal(getNextHotspotIndex(2, 3, 'next'), 0);
  assert.equal(getNextHotspotIndex(0, 3, 'prev'), 2);
  assert.equal(getNextHotspotIndex(1, 3, 'first'), 0);
  assert.equal(getNextHotspotIndex(0, 3, 'last'), 2);
});

test('demo guard allows preview builds and fails when production release flag is active with demo items', () => {
  const demoItems = collectDemoItems();
  assert.ok(demoItems.length > 0, 'Expected preview demo items to be detected');

  assert.equal(isProductionReleaseFlag({}), false);
  assert.equal(isProductionReleaseFlag({ KCC_PRODUCTION_RELEASE: 'true' }), true);
  assert.equal(isProductionReleaseFlag({ PRODUCTION_RELEASE: 'true' }), true);

  // Preview build (no release flag) must NOT throw
  assert.doesNotThrow(() => assertNoDemoContentForRelease({}, demoItems));

  // Production release build WITH remaining demo items MUST throw
  assert.throws(
    () =>
      assertNoDemoContentForRelease(
        { KCC_PRODUCTION_RELEASE: 'true' },
        demoItems
      ),
    /Production Release Guard/
  );

  // Production release build with ZERO remaining demo items must pass
  assert.doesNotThrow(() =>
    assertNoDemoContentForRelease({ KCC_PRODUCTION_RELEASE: 'true' }, [])
  );
});
