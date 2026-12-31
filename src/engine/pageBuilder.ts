import { BookConfig, BookPageDescriptor, BookletSpread, PrayerItem } from '../types';
import { imposeBookletSpreads } from './bookletImposition';

export function parseBatchStudents(rawText: string): string[] {
  return rawText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

/**
 * Auto-paginates prayers to max 2-3 prayers per A5 page so Arabic Amiri (line-height: 2.2)
 * + transliteration + Indonesian translation never overflow or clip.
 */
function paginatePrayers(prayers: PrayerItem[]): PrayerItem[][] {
  if (prayers.length === 0) return [];
  const pages: PrayerItem[][] = [];
  let current: PrayerItem[] = [];
  let currentScore = 0;

  for (const prayer of prayers) {
    const textWeight =
      prayer.arabic.length * 1.1 + prayer.transliteration.length * 0.6 + prayer.translation.length * 0.5;
    const itemCost = textWeight > 280 ? 2 : 1;

    if (current.length > 0 && (current.length >= 3 || currentScore + itemCost > 3)) {
      pages.push(current);
      current = [];
      currentScore = 0;
    }

    current.push(prayer);
    currentScore += itemCost;
  }

  if (current.length > 0) {
    pages.push(current);
  }

  return pages;
}

export function buildSingleBookPages(
  config: BookConfig,
  studentName?: string,
  keyPrefix = 'master'
): BookPageDescriptor[] {
  const pages: BookPageDescriptor[] = [];

  for (const mod of config.modules) {
    if (!mod.enabled) continue;

    switch (mod.id) {
      case 'front-cover':
        pages.push({
          key: `${keyPrefix}-front-cover`,
          type: 'front-cover',
          title: studentName ? `Sampul — ${studentName}` : 'Sampul Depan',
          pageNumber: 0,
          studentName,
        });
        break;

      case 'biodata':
        pages.push({
          key: `${keyPrefix}-biodata`,
          type: 'biodata',
          title: studentName ? `Biodata — ${studentName}` : 'Biodata & Target',
          pageNumber: 0,
          studentName,
        });
        break;

      case 'prayers': {
        const chunks = paginatePrayers(config.content.prayers);
        chunks.forEach((items, idx) => {
          pages.push({
            key: `${keyPrefix}-prayers-${idx + 1}`,
            type: 'prayers',
            title:
              chunks.length > 1
                ? `Niat & Doa (${idx + 1}/${chunks.length})`
                : 'Panduan Niat & Doa',
            pageNumber: 0,
            items,
            partIndex: idx + 1,
            totalParts: chunks.length,
          });
        });
        break;
      }

      case 'daily-journal': {
        const density = config.content.journalDensity;
        const totalDays = 30;
        for (let start = 1; start <= totalDays; start += density) {
          const end = Math.min(totalDays, start + density - 1);
          const days = [];
          for (let d = start; d <= end; d++) {
            days.push({
              dayNumber: d,
              mission: config.content.missions[d - 1] || 'Berbuat baik dan membantu orang tua hari ini.',
            });
          }
          pages.push({
            key: `${keyPrefix}-journal-${start}-${end}`,
            type: 'daily-journal',
            title: `Jurnal Hari ${start}–${end}`,
            pageNumber: 0,
            days,
            density,
            gradePreset: config.gradePreset,
          });
        }
        break;
      }

      case 'sermon-notes': {
        const totalNights = Math.max(2, Math.min(30, config.content.sermonNightCount || 30));
        const density = config.content.sermonDensity === 2 ? 2 : 3;
        let pageIdx = 1;
        for (let start = 1; start <= totalNights; start += density) {
          const end = Math.min(totalNights, start + density - 1);
          const nights: number[] = [];
          for (let n = start; n <= end; n++) {
            nights.push(n);
          }
          pages.push({
            key: `${keyPrefix}-sermon-${start}-${end}`,
            type: 'sermon-notes',
            title: `Ceramah Tarawih Malam ${start}–${end}`,
            pageNumber: 0,
            pageIndex: pageIdx++,
            nights,
            density,
            totalNights,
          });
        }
        break;
      }

      case 'tadarus': {
        const count = Math.max(1, Math.min(6, config.content.tadarusPageCount));
        for (let i = 0; i < count; i++) {
          pages.push({
            key: `${keyPrefix}-tadarus-${i + 1}`,
            type: 'tadarus',
            title: `Jurnal Tadarus (${i + 1})`,
            pageNumber: 0,
            pageIndex: i + 1,
            gradePreset: config.gradePreset,
            showSurahChecklist: i === 0,
          });
        }
        break;
      }

      case 'word-search':
        pages.push({
          key: `${keyPrefix}-word-search`,
          type: 'word-search',
          title: 'Ngabuburit: Cari Kata',
          pageNumber: 0,
          gradePreset: config.gradePreset,
          words: config.content.wordSearchWords,
          seed: config.content.wordSearchSeed,
        });
        break;

      case 'maze':
        pages.push({
          key: `${keyPrefix}-maze`,
          type: 'maze',
          title: 'Ngabuburit: Labirin Masjid',
          pageNumber: 0,
          difficulty: config.content.mazeDifficulty,
          seed: config.content.mazeSeed,
        });
        break;

      case 'comic':
        pages.push({
          key: `${keyPrefix}-comic`,
          type: 'comic',
          title: 'Ngabuburit: Komik 4 Panel',
          pageNumber: 0,
          prompt: config.content.comicPrompt,
        });
        break;

      case 'coloring':
        pages.push({
          key: `${keyPrefix}-coloring`,
          type: 'coloring',
          title: 'Ngabuburit: Mewarnai',
          pageNumber: 0,
        });
        break;

      case 'assessment':
        pages.push({
          key: `${keyPrefix}-assessment`,
          type: 'assessment',
          title: 'Rubrik Penilaian & TTD',
          pageNumber: 0,
        });
        break;

      case 'back-cover':
        pages.push({
          key: `${keyPrefix}-back-cover`,
          type: 'back-cover',
          title: 'Sampul Belakang',
          pageNumber: 0,
        });
        break;
    }
  }

  return pages.map((page, index) => ({
    ...page,
    pageNumber: index + 1,
  }));
}

export interface CompiledBookOutput {
  /** Single master book pages (for preview & stats) */
  masterPages: BookPageDescriptor[];
  /** Booklet padding count needed for 1 master book */
  masterBookletPadding: number;
  /** Final pages to render in sequential print (A5 / A4) */
  printSequentialPages: BookPageDescriptor[];
  /** Final spreads to render in Booklet A4 Landscape mode */
  printBookletSpreads: BookletSpread[];
  /** Active batch students list */
  students: string[];
  /** Total physical sheets required to print */
  totalPhysicalSheets: number;
}

export function compileBookOutput(config: BookConfig): CompiledBookOutput {
  const students = parseBatchStudents(config.identity.studentBatchText);
  const firstStudent = students.length > 0 ? students[0] : undefined;
  const masterPages = buildSingleBookPages(config, firstStudent, 'master');
  const masterBooklet = imposeBookletSpreads(masterPages, 'master');

  if (students.length === 0) {
    const isBooklet = config.print.format === 'booklet';
    return {
      masterPages,
      masterBookletPadding: masterBooklet.paddingCount,
      printSequentialPages: masterPages,
      printBookletSpreads: masterBooklet.spreads,
      students,
      totalPhysicalSheets: isBooklet ? masterBooklet.sheetCount : masterPages.length,
    };
  }

  if (config.identity.batchPrintMode === 'cover-biodata') {
    // Generate Cover (+ Biodata if enabled) per student
    const includeBiodata = config.modules.some((m) => m.id === 'biodata' && m.enabled);
    const batchPages: BookPageDescriptor[] = [];

    students.forEach((studentName, idx) => {
      batchPages.push({
        key: `batch-s${idx + 1}-front-cover`,
        type: 'front-cover',
        title: `Sampul — ${studentName}`,
        pageNumber: batchPages.length + 1,
        studentName,
      });
      if (includeBiodata) {
        batchPages.push({
          key: `batch-s${idx + 1}-biodata`,
          type: 'biodata',
          title: `Biodata — ${studentName}`,
          pageNumber: batchPages.length + 1,
          studentName,
        });
      }
    });

    // If booklet is selected with cover-biodata batch, print master booklet spreads OR pair batch covers cleanly
    const batchBooklet = imposeBookletSpreads(batchPages, 'batch-cover');
    const isBooklet = config.print.format === 'booklet';

    return {
      masterPages,
      masterBookletPadding: masterBooklet.paddingCount,
      printSequentialPages: batchPages,
      printBookletSpreads: batchBooklet.spreads,
      students,
      totalPhysicalSheets: isBooklet ? batchBooklet.sheetCount : batchPages.length,
    };
  }

  // Full book per student
  const allSequential: BookPageDescriptor[] = [];
  const allSpreads: BookletSpread[] = [];
  let sheetCounter = 0;

  students.forEach((studentName, idx) => {
    const keyPrefix = `student-${idx + 1}`;
    const studentPages = buildSingleBookPages(config, studentName, keyPrefix);
    allSequential.push(...studentPages);

    const imposed = imposeBookletSpreads(studentPages, keyPrefix);
    imposed.spreads.forEach((spread) => {
      if (spread.side === 'front') sheetCounter++;
      allSpreads.push({
        ...spread,
        sheetIndex: sheetCounter,
        label: `[${studentName}] ${spread.label}`,
      });
    });
  });

  const isBooklet = config.print.format === 'booklet';
  return {
    masterPages,
    masterBookletPadding: masterBooklet.paddingCount,
    printSequentialPages: allSequential,
    printBookletSpreads: allSpreads,
    students,
    totalPhysicalSheets: isBooklet ? allSpreads.length / 2 : allSequential.length,
  };
}
