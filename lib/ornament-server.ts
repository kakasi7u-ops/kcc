import fs from 'node:fs';
import path from 'node:path';

export interface ScannedOrnamentAssets {
  horizontalStripUrl: string | null;
  verticalStripUrl: string | null;
}

const CANDIDATE_EXTS = ['svg', 'webp', 'png', 'jpg', 'jpeg'] as const;

function findFirstAsset(dir: string, baseNames: string[]): string | null {
  if (!fs.existsSync(dir)) return null;
  for (const base of baseNames) {
    for (const ext of CANDIDATE_EXTS) {
      const candidate = path.join(dir, `${base}.${ext}`);
      if (fs.existsSync(candidate)) {
        return `/ornament/${base}.${ext}`;
      }
    }
  }
  return null;
}

/**
 * Checks /public/ornament on the server for scanned Patachitra border strips.
 * Returns null paths when /public/ornament is absent so components render clean
 * repeatable SVG three-band tiles instead.
 */
export function getScannedOrnamentAssets(): ScannedOrnamentAssets {
  const ornamentDir = path.join(process.cwd(), 'public', 'ornament');
  return {
    horizontalStripUrl: findFirstAsset(ornamentDir, [
      'border-horizontal',
      'floral-strip',
      'border-strip',
    ]),
    verticalStripUrl: findFirstAsset(ornamentDir, [
      'border-vertical',
      'floral-strip-vertical',
    ]),
  };
}
