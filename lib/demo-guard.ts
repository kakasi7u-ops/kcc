import { siteConfig } from '../content/site';
import { sarees } from '../content/sarees';
import { paintings } from '../content/paintings';
import { craftProcessSteps, handsShowcasePhoto } from '../content/craft';
import { storySections } from '../content/story';
import { demoImageCredits } from '../content/credits';
import { journalEntries } from '../content/journal';

export interface DemoAuditItem {
  source: string;
  id: string;
  reason: string;
}

/**
 * Checks whether the strict production release flag is active.
 * Standard preview `next build` passes; setting `KCC_PRODUCTION_RELEASE=true`
 * (or `PRODUCTION_RELEASE=true`) enforces zero demo content before launch.
 */
export function isProductionReleaseFlag(
  env: Record<string, string | undefined> = process.env
): boolean {
  return (
    env.KCC_PRODUCTION_RELEASE === 'true' ||
    env.PRODUCTION_RELEASE === 'true'
  );
}

/**
 * Audits all /content modules and returns every remaining item flagged `demo: true`
 * or referencing `/public/demo/` placeholder imagery.
 */
export function collectDemoItems(): DemoAuditItem[] {
  const items: DemoAuditItem[] = [];

  if (siteConfig.demo) {
    items.push({
      source: 'content/site.ts',
      id: 'siteConfig',
      reason: 'siteConfig.demo is true (contains sample preview copy)',
    });
  }

  for (const saree of sarees) {
    if (saree.demo) {
      items.push({
        source: 'content/sarees.ts',
        id: saree.slug,
        reason: `Saree "${saree.name}" is flagged demo: true`,
      });
    }
    if (saree.images.some((img) => img.isReferenceDemo || img.src.startsWith('/demo/'))) {
      items.push({
        source: 'content/sarees.ts',
        id: `${saree.slug}:images`,
        reason: `Saree "${saree.slug}" uses reference /public/demo imagery`,
      });
    }
  }

  for (const painting of paintings) {
    if (painting.demo) {
      items.push({
        source: 'content/paintings.ts',
        id: painting.slug,
        reason: `Painting "${painting.name}" is flagged demo: true`,
      });
    }
    if (painting.images.some((img) => img.isReferenceDemo || img.src.startsWith('/demo/'))) {
      items.push({
        source: 'content/paintings.ts',
        id: `${painting.slug}:images`,
        reason: `Painting "${painting.slug}" uses reference /public/demo imagery`,
      });
    }
  }

  if (handsShowcasePhoto.demo || handsShowcasePhoto.isReferenceDemo) {
    items.push({
      source: 'content/craft.ts',
      id: 'handsShowcasePhoto',
      reason: 'handsShowcasePhoto uses a reference /public/demo photograph',
    });
  }

  for (const step of craftProcessSteps) {
    if (step.demo) {
      items.push({
        source: 'content/craft.ts',
        id: `step-${step.number}`,
        reason: `Craft step ${step.number} ("${step.title}") is flagged demo: true`,
      });
    }
  }

  for (const section of storySections) {
    if (section.demo) {
      items.push({
        source: 'content/story.ts',
        id: section.id,
        reason: `Story section "${section.id}" is flagged demo: true`,
      });
    }
  }

  for (const entry of journalEntries) {
    if (entry.demo) {
      items.push({
        source: 'content/journal/index.ts',
        id: entry.slug,
        reason: `Journal entry "${entry.slug}" is flagged demo: true`,
      });
    }
  }

  for (const credit of demoImageCredits) {
    if (credit.demo) {
      items.push({
        source: 'content/credits.ts',
        id: credit.id,
        reason: `Demo image credit "${credit.src}" still active`,
      });
    }
  }

  return items;
}

export function hasDemoContent(): boolean {
  return collectDemoItems().length > 0;
}

/**
 * Throws a build-halting error when the production release flag is enabled and
 * any `demo: true` item remains in /content.
 */
export function assertNoDemoContentForRelease(
  env: Record<string, string | undefined> = process.env,
  items: DemoAuditItem[] = collectDemoItems()
): void {
  if (!isProductionReleaseFlag(env)) return;
  if (items.length === 0) return;

  const summary = items
    .map((item) => `  - [${item.source}] ${item.id}: ${item.reason}`)
    .join('\n');

  throw new Error(
    `[KCC Production Release Guard] Build aborted: ${items.length} demo item(s) remain in /content.\n` +
      `Replace all sample copy and /public/demo reference images with verified KCC data before setting KCC_PRODUCTION_RELEASE=true:\n` +
      summary
  );
}
