import { AiSettings, BookConfig, GradePreset, PageModuleConfig } from '../types';
import { DEFAULT_MISSIONS_HIGH, DEFAULT_MISSIONS_LOW } from './missions';
import { DEFAULT_PRAYERS } from './prayers';
import { WORD_SEARCH_HIGH, WORD_SEARCH_LOW } from './wordLists';

export const DEFAULT_MODULES: PageModuleConfig[] = [
  {
    id: 'front-cover',
    label: 'Sampul Depan',
    description: 'Logo, judul buku, ilustrasi Ramadhan, dan kotak nama siswa',
    enabled: true,
    lockedPosition: 'first',
  },
  {
    id: 'biodata',
    label: 'Biodata & Target Ramadhan',
    description: 'Data diri siswa, bingkai foto/gambar, dan 3 target hebat',
    enabled: true,
  },
  {
    id: 'prayers',
    label: 'Panduan Niat & Doa Harian',
    description: 'Auto-paginasi 2–3 doa per halaman dengan teks Arab Amiri RTL',
    enabled: true,
  },
  {
    id: 'daily-journal',
    label: 'Jurnal Ibadah & Misi 30 Hari',
    description: 'Ceklis bintang shalat, puasa, misi kebaikan, mood & paraf ortu',
    enabled: true,
  },
  {
    id: 'sermon-notes',
    label: 'Catatan Ceramah Tarawih (30 Malam)',
    description: 'Pengisian ceramah tiap malam Tarawih (Malam ke-1 s.d. 30) + paraf penceramah',
    enabled: true,
  },
  {
    id: 'tadarus',
    label: 'Jurnal Tadarus & Hafalan',
    description: 'Tabel mengaji & ceklis hafalan surat pendek / Juz 30',
    enabled: true,
  },
  {
    id: 'word-search',
    label: 'Ngabuburit: Cari Kata',
    description: 'Teka-teki cari kata prosedural Islami (8×8 / 10×10)',
    enabled: true,
  },
  {
    id: 'maze',
    label: 'Ngabuburit: Labirin Masjid',
    description: 'Labirin SVG prosedural menuju masjid',
    enabled: true,
  },
  {
    id: 'comic',
    label: 'Ngabuburit: Komik 4 Panel',
    description: '4 panel komik kosong dengan prompt cerita Ramadhan',
    enabled: true,
  },
  {
    id: 'coloring',
    label: 'Ngabuburit: Halaman Mewarnai',
    description: 'Ilustrasi line-art Masjid & Lentera siap diwarnai',
    enabled: true,
  },
  {
    id: 'assessment',
    label: 'Rubrik Penilaian & Tanda Tangan',
    description: 'Rekap nilai guru, pesan orang tua, & tanda tangan Kepsek/Wali Kelas',
    enabled: true,
  },
  {
    id: 'back-cover',
    label: 'Sampul Belakang',
    description: 'Desain serasi sampul depan, kutipan penyemangat & info sekolah',
    enabled: true,
    lockedPosition: 'last',
  },
];

export const DEFAULT_AI_SETTINGS: AiSettings = {
  provider: 'gemini',
  apiKey: '',
  model: 'gemini-2.5-flash',
  baseUrl: 'https://api.openai.com/v1',
};

export function createDefaultBookConfig(preset: GradePreset = 'low'): BookConfig {
  const isLow = preset === 'low';
  return {
    gradePreset: preset,
    identity: {
      schoolName: 'SD NEGERI 172/III PESISIR BUKIT',
      schoolAddress: 'Jl. Pendidikan No. 12, Kec. Pesisir Bukit, Kota Sungai Penuh',
      bookTitle: 'BUKU AMALIYAH RAMADHAN',
      bookSubtitle: isLow
        ? 'Panduan Ibadah & Misi Kebaikan Anak Hebat (Kelas 1–3)'
        : 'Jurnal Ibadah, Tadarus & Karakter Mulia (Kelas 4–6)',
      hijriYear: '1448 H',
      masehiYear: '2027 M',
      principalName: 'Kepala Sekolah, S.Pd., M.Pd.',
      principalNip: '19750101 200003 1 001',
      teacherName: 'Wali Kelas, S.Pd.',
      teacherNip: '19880512 201504 2 002',
      className: isLow ? 'Kelas II (Dua)' : 'Kelas V (Lima)',
      logoBase64: '',
      showCreatorCreditOnBackCover: true,
      studentBatchText: '',
      batchPrintMode: 'cover-biodata',
    },
    modules: DEFAULT_MODULES.map((m) => ({
      ...m,
      enabled: m.id === 'sermon-notes' ? !isLow : m.enabled,
    })),
    content: {
      missions: isLow ? [...DEFAULT_MISSIONS_LOW] : [...DEFAULT_MISSIONS_HIGH],
      prayers: DEFAULT_PRAYERS.map((p) => ({ ...p })),
      journalDensity: 2,
      sermonNightCount: 30,
      sermonDensity: 3,
      tadarusPageCount: isLow ? 1 : 2,
      wordSearchWords: isLow ? [...WORD_SEARCH_LOW] : [...WORD_SEARCH_HIGH],
      wordSearchSeed: 1448,
      mazeDifficulty: isLow ? 'easy' : 'medium',
      mazeSeed: 2027,
      comicPrompt: isLow
        ? 'Serunya Sahur Pertamaku Bersama Keluarga'
        : 'Kisah Berbagi Kebaikan di Bulan Ramadhan',
      backCoverQuote:
        '“Barangsiapa berpuasa Ramadhan dengan iman dan mengharap pahala, niscaya diampuni dosa-dosanya yang telah lalu.” (HR. Bukhari & Muslim)',
    },
    print: {
      format: 'a5',
      coverTheme: 'masjid-ceria',
      coverIllustration: 'masjid-ceria',
      customCoverImageBase64: '',
      showFoldLine: true,
      colorMode: 'color',
    },
  };
}
