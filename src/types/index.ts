export type GradePreset = 'low' | 'high';
export type ColorMode = 'color' | 'bw';
export type PrintFormat = 'a5' | 'a4' | 'booklet';
export type CoverTheme = 'masjid-ceria' | 'lentera-malam' | 'minimalis-modern';
export type CoverIllustrationId =
  | 'masjid-ceria'
  | 'anak-ngaji'
  | 'lentera-bulan'
  | 'bedug-ramadhan'
  | 'sajian-berbuka'
  | 'kaligrafi-ramadhan'
  | 'custom';
export type JournalDensity = 2 | 3;
export type SermonDensity = 2 | 3;
export type MazeDifficulty = 'easy' | 'medium' | 'hard';
export type BatchPrintMode = 'cover-biodata' | 'full-book';
export type AiProvider = 'gemini' | 'openai-compatible';

export type ModuleId =
  | 'front-cover'
  | 'biodata'
  | 'prayers'
  | 'daily-journal'
  | 'sermon-notes'
  | 'tadarus'
  | 'word-search'
  | 'maze'
  | 'comic'
  | 'coloring'
  | 'assessment'
  | 'back-cover';

export interface PageModuleConfig {
  id: ModuleId;
  label: string;
  description: string;
  enabled: boolean;
  lockedPosition?: 'first' | 'last';
}

export interface PrayerItem {
  id: string;
  title: string;
  arabic: string;
  transliteration: string;
  translation: string;
}

export interface SchoolIdentity {
  schoolName: string;
  schoolAddress: string;
  bookTitle: string;
  bookSubtitle: string;
  hijriYear: string;
  masehiYear: string;
  principalName: string;
  principalNip: string;
  teacherName: string;
  teacherNip: string;
  className: string;
  logoBase64: string;
  showCreatorCreditOnBackCover: boolean;
  studentBatchText: string;
  batchPrintMode: BatchPrintMode;
}

export interface ContentConfig {
  missions: string[];
  prayers: PrayerItem[];
  journalDensity: JournalDensity;
  sermonNightCount: number;
  sermonDensity: SermonDensity;
  tadarusPageCount: number;
  wordSearchWords: string[];
  wordSearchSeed: number;
  mazeDifficulty: MazeDifficulty;
  mazeSeed: number;
  comicPrompt: string;
  backCoverQuote: string;
}

export interface PrintConfig {
  format: PrintFormat;
  coverTheme: CoverTheme;
  coverIllustration: CoverIllustrationId;
  customCoverImageBase64: string;
  showFoldLine: boolean;
  colorMode: ColorMode;
}

export interface BookConfig {
  gradePreset: GradePreset;
  identity: SchoolIdentity;
  modules: PageModuleConfig[];
  content: ContentConfig;
  print: PrintConfig;
}

export interface AiSettings {
  provider: AiProvider;
  apiKey: string;
  model: string;
  baseUrl: string;
}

export interface DailyJournalEntryData {
  dayNumber: number;
  mission: string;
}

export type BookPageDescriptor =
  | {
      key: string;
      type: 'front-cover';
      title: string;
      pageNumber: number;
      studentName?: string;
    }
  | {
      key: string;
      type: 'biodata';
      title: string;
      pageNumber: number;
      studentName?: string;
    }
  | {
      key: string;
      type: 'prayers';
      title: string;
      pageNumber: number;
      items: PrayerItem[];
      partIndex: number;
      totalParts: number;
    }
  | {
      key: string;
      type: 'daily-journal';
      title: string;
      pageNumber: number;
      days: DailyJournalEntryData[];
      density: JournalDensity;
      gradePreset: GradePreset;
    }
  | {
      key: string;
      type: 'sermon-notes';
      title: string;
      pageNumber: number;
      pageIndex: number;
      nights: number[];
      density: SermonDensity;
      totalNights: number;
    }
  | {
      key: string;
      type: 'tadarus';
      title: string;
      pageNumber: number;
      pageIndex: number;
      gradePreset: GradePreset;
      showSurahChecklist: boolean;
    }
  | {
      key: string;
      type: 'word-search';
      title: string;
      pageNumber: number;
      gradePreset: GradePreset;
      words: string[];
      seed: number;
    }
  | {
      key: string;
      type: 'maze';
      title: string;
      pageNumber: number;
      difficulty: MazeDifficulty;
      seed: number;
    }
  | {
      key: string;
      type: 'comic';
      title: string;
      pageNumber: number;
      prompt: string;
    }
  | {
      key: string;
      type: 'coloring';
      title: string;
      pageNumber: number;
    }
  | {
      key: string;
      type: 'assessment';
      title: string;
      pageNumber: number;
    }
  | {
      key: string;
      type: 'padding-note';
      title: string;
      pageNumber: number;
      noteIndex: number;
    }
  | {
      key: string;
      type: 'back-cover';
      title: string;
      pageNumber: number;
    };

export interface BookletSpread {
  sheetIndex: number;
  side: 'front' | 'back';
  leftPage: BookPageDescriptor;
  rightPage: BookPageDescriptor;
  label: string;
}
