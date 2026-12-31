import { PrayerItem } from '../types';

export const DEFAULT_PRAYERS: PrayerItem[] = [
  {
    id: 'niat-puasa',
    title: 'Niat Puasa Ramadhan',
    arabic: 'نَوَيْتُ صَوْمَ غَدٍ عَنْ أَدَاءِ فَرْضِ شَهْرِ رَمَضَانَ هٰذِهِ السَّنَةِ لِلّٰهِ تَعَالَى',
    transliteration: 'Nawaitu shauma ghadin ‘an adā’i fardhi syahri Ramadhāna hādzihis sanati lillāhi ta‘ālā.',
    translation: 'Aku berniat puasa esok hari untuk menunaikan kewajiban bulan Ramadhan tahun ini karena Allah Ta‘ala.',
  },
  {
    id: 'doa-berbuka',
    title: 'Doa Berbuka Puasa',
    arabic: 'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللّٰهُ',
    transliteration: 'Dzahabazh zhama’u wabtallatil ‘urūqu wa tsabatal ajru insyā Allāh.',
    translation: 'Telah hilang rasa haus, telah basah urat-urat, dan telah tetap pahala, insya Allah.',
  },
  {
    id: 'doa-lailatul-qadar',
    title: 'Doa Malam Lailatul Qadar',
    arabic: 'اللّٰهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    transliteration: 'Allāhumma innaka ‘afuwwun tuhibbul ‘afwa fa‘fu ‘annī.',
    translation: 'Ya Allah, sesungguhnya Engkau Maha Pemaaf dan menyukai pemaafan, maka maafkanlah aku.',
  },
  {
    id: 'niat-tarawih',
    title: 'Niat Shalat Tarawih (Makmum)',
    arabic: 'أُصَلِّي سُنَّةَ التَّرَاوِيحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ مَأْمُومًا لِلّٰهِ تَعَالَى',
    transliteration: 'Ushallī sunnatat tarāwīhi rak‘ataini mustaqbilal qiblati ma’mūman lillāhi ta‘ālā.',
    translation: 'Aku berniat shalat sunnah Tarawih dua rakaat menghadap kiblat sebagai makmum karena Allah Ta‘ala.',
  },
  {
    id: 'niat-zakat-fitrah',
    title: 'Niat Zakat Fitrah (Untuk Diri Sendiri)',
    arabic: 'نَوَيْتُ أَنْ أُخْرِجَ زَكَاةَ الْفِطْرِ عَنْ نَفْسِي فَرْضًا لِلّٰهِ تَعَالَى',
    transliteration: 'Nawaitu an ukhrija zakātal fithri ‘an nafsī fardhan lillāhi ta‘ālā.',
    translation: 'Aku berniat mengeluarkan zakat fitrah untuk diriku sendiri, fardhu karena Allah Ta‘ala.',
  },
];
