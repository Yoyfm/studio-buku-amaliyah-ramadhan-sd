import { BookPageDescriptor, BookletSpread } from '../types';

export interface BookletBuildResult {
  paddedPages: BookPageDescriptor[];
  paddingCount: number;
  spreads: BookletSpread[];
  sheetCount: number;
}

/**
 * Pads pages to a multiple of 4 by inserting "Catatan Ramadhan / Area Menggambar Bebas"
 * pages immediately BEFORE the Back Cover (or at the end if Back Cover is disabled).
 */
export function padPagesForBooklet(
  pages: BookPageDescriptor[],
  keyPrefix = 'master'
): { paddedPages: BookPageDescriptor[]; paddingCount: number } {
  const remainder = pages.length % 4;
  if (remainder === 0) {
    return {
      paddedPages: pages.map((p, idx) => ({ ...p, pageNumber: idx + 1 })),
      paddingCount: 0,
    };
  }

  const paddingCount = 4 - remainder;
  const backCoverIndex = pages.findIndex((p) => p.type === 'back-cover');
  const insertAt = backCoverIndex >= 0 ? backCoverIndex : pages.length;

  const paddingPages: BookPageDescriptor[] = Array.from({ length: paddingCount }, (_, idx) => ({
    key: `${keyPrefix}-padding-note-${idx + 1}`,
    type: 'padding-note',
    title: `Catatan & Gambar Bebas ${idx + 1}`,
    pageNumber: 0,
    noteIndex: idx + 1,
  }));

  const combined = [
    ...pages.slice(0, insertAt),
    ...paddingPages,
    ...pages.slice(insertAt),
  ].map((p, idx) => ({ ...p, pageNumber: idx + 1 }));

  return { paddedPages: combined, paddingCount };
}

/**
 * Saddle-stitch booklet imposition for A5 pages on A4 Landscape double-sided sheets.
 * Formula for N pages (N % 4 === 0), sheets = N / 4:
 * For i in 0..sheets-1:
 *   Front of sheet i: Left = page (N - 2*i), Right = page (2*i + 1)
 *   Back  of sheet i: Left = page (2*i + 2), Right = page (N - 2*i - 1)
 */
export function imposeBookletSpreads(
  pages: BookPageDescriptor[],
  keyPrefix = 'master'
): BookletBuildResult {
  const { paddedPages, paddingCount } = padPagesForBooklet(pages, keyPrefix);
  const N = paddedPages.length;
  const sheets = N / 4;
  const spreads: BookletSpread[] = [];

  for (let i = 0; i < sheets; i++) {
    const frontLeftIdx = N - 2 * i - 1;
    const frontRightIdx = 2 * i;
    const backLeftIdx = 2 * i + 1;
    const backRightIdx = N - 2 * i - 2;

    spreads.push({
      sheetIndex: i + 1,
      side: 'front',
      leftPage: paddedPages[frontLeftIdx],
      rightPage: paddedPages[frontRightIdx],
      label: `Lembar ${i + 1} — Sisi Depan (Hal. ${frontLeftIdx + 1} | Hal. ${frontRightIdx + 1})`,
    });

    spreads.push({
      sheetIndex: i + 1,
      side: 'back',
      leftPage: paddedPages[backLeftIdx],
      rightPage: paddedPages[backRightIdx],
      label: `Lembar ${i + 1} — Sisi Belakang (Hal. ${backLeftIdx + 1} | Hal. ${backRightIdx + 1})`,
    });
  }

  return {
    paddedPages,
    paddingCount,
    spreads,
    sheetCount: sheets,
  };
}
