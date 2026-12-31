import React from 'react';
import { BookConfig, DailyJournalEntryData, GradePreset, JournalDensity } from '../../types';
import { PageFrame } from './PageFrame';
import { MoodFaceIcon, StarOutlineIcon } from './SvgIllustrations';

interface DailyJournalPageProps {
  config: BookConfig;
  pageNumber: number;
  days: DailyJournalEntryData[];
  density: JournalDensity;
  gradePreset: GradePreset;
}

const WORSHIP_ITEMS = [
  'Subuh',
  'Dzuhur',
  'Ashar',
  'Maghrib',
  'Isya',
  'Tarawih',
  'Witir',
  'Dhuha',
];

export const DailyJournalPage: React.FC<DailyJournalPageProps> = ({
  config,
  pageNumber,
  days,
  density,
  gradePreset,
}) => {
  const isCompact = density === 3;
  const firstDay = days[0]?.dayNumber ?? 1;
  const lastDay = days[days.length - 1]?.dayNumber ?? firstDay;

  return (
    <PageFrame
      pageNumber={pageNumber}
      headerTitle={`Jurnal Ibadah Hari ke-${firstDay}${lastDay > firstDay ? ` – ${lastDay}` : ''}`}
      headerSubtitle="Warnai bintang ibadahmu, kerjakan misi kebaikan, & lingkari perasaanmu!"
      schoolName={config.identity.schoolName}
    >
      <div className={`flex-1 min-h-0 flex flex-col ${isCompact ? 'gap-1.5' : 'gap-2.5'}`}>
        {days.map((entry) =>
          isCompact ? (
            /* MODE RINGKAS (3 Hari / Halaman A5) */
            <div
              key={entry.dayNumber}
              className="flex-1 min-h-0 rounded-lg border border-slate-400 bw-border-black p-2 flex flex-col justify-between bg-white"
            >
              {/* Row 1: Day badge + Date + Fasting status */}
              <div className="flex items-center justify-between gap-1.5 border-b border-slate-200 pb-1">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="px-1.5 py-0.5 rounded bg-teal-700 text-white bw-badge text-[8.5px] font-black">
                    Hari {entry.dayNumber}
                  </span>
                  <span className="text-[7.5px] text-slate-600">Tgl: ..../....</span>
                </div>
                <div className="flex items-center gap-1.5 text-[7.2px] font-semibold text-slate-800">
                  {gradePreset === 'low' ? (
                    <>
                      <span>[ ] Penuh</span>
                      <span>[ ] ½ Hari</span>
                      <span>[ ] Belajar</span>
                    </>
                  ) : (
                    <>
                      <span>[ ] Puasa Penuh</span>
                      <span>[ ] Tidak (Alasan: ..........)</span>
                    </>
                  )}
                </div>
              </div>

              {/* Row 2: 8 Worship Stars in 1 neat row */}
              <div className="grid grid-cols-8 gap-0.5 my-0.5">
                {WORSHIP_ITEMS.map((label) => (
                  <div
                    key={label}
                    className="flex flex-col items-center justify-center rounded border border-slate-200 py-0.5"
                  >
                    <StarOutlineIcon className="w-3.5 h-3.5 text-amber-500" />
                    <span className="text-[6.2px] font-bold text-slate-700 leading-none mt-0.5">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Row 3: Mission + Mood + Paraf */}
              <div className="flex items-center justify-between gap-2 text-[7.2px]">
                <div className="flex-1 min-w-0 flex items-start gap-1 bg-amber-50/70 bw-bg-white border border-amber-200 bw-border-black rounded px-1.5 py-0.5">
                  <span className="font-black shrink-0">[ ]</span>
                  <span className="leading-tight line-clamp-2">
                    <strong className="text-teal-900 bw-text-black">Misi:</strong> {entry.mission}
                  </span>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <MoodFaceIcon mood="semangat" className="w-4 h-4 text-emerald-600" />
                  <MoodFaceIcon mood="biasa" className="w-4 h-4 text-amber-600" />
                  <MoodFaceIcon mood="lemas" className="w-4 h-4 text-rose-500" />
                </div>

                <div className="w-[15mm] text-center border-l border-slate-300 pl-1 shrink-0">
                  <div className="text-[6px] text-slate-500 leading-none">Paraf Ortu</div>
                  <div className="h-4 border-b border-dotted border-slate-400" />
                </div>
              </div>

              {/* Row 4: Menu Buka */}
              <div className="text-[7px] text-slate-600 flex items-center gap-1 pt-0.5">
                <span className="shrink-0 font-semibold">Menu buka favorit:</span>
                <span className="flex-1 border-b border-dotted border-slate-400 h-2.5" />
              </div>
            </div>
          ) : (
            /* MODE LEGA (2 Hari / Halaman A5 - Default) */
            <div
              key={entry.dayNumber}
              className="flex-1 min-h-0 rounded-xl border-2 border-teal-600/40 bw-border-black p-2.5 flex flex-col justify-between bg-white"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-700 text-white bw-badge text-[9.5px] font-black">
                    Ramadhan Hari ke-{entry.dayNumber}
                  </span>
                </div>
                <div className="text-[8.2px] font-semibold text-slate-600">
                  Tanggal: ......... / ......... / {config.identity.masehiYear.replace(/\D/g, '') || '2027'}
                </div>
              </div>

              {/* Fasting Status */}
              <div className="flex items-center flex-wrap gap-x-3 gap-y-0.5 text-[8.2px] py-1">
                <span className="font-extrabold text-teal-900 bw-text-black">Puasa Hari Ini:</span>
                {gradePreset === 'low' ? (
                  <>
                    <span className="font-semibold">[ ] Penuh</span>
                    <span className="font-semibold">[ ] Setengah Hari</span>
                    <span className="font-semibold">[ ] Belajar Puasa</span>
                  </>
                ) : (
                  <>
                    <span className="font-semibold">[ ] Puasa Penuh</span>
                    <span className="font-semibold">
                      [ ] Tidak Puasa (Alasan: ............................)
                    </span>
                  </>
                )}
              </div>

              {/* 8 Worship Stars Grid */}
              <div className="grid grid-cols-8 gap-1">
                {WORSHIP_ITEMS.map((label) => (
                  <div
                    key={label}
                    className="rounded-lg border border-teal-200 bg-teal-50/30 bw-bg-white bw-border-black py-1 flex flex-col items-center justify-center"
                  >
                    <StarOutlineIcon className="w-4 h-4 text-amber-500" />
                    <span className="text-[6.8px] font-bold text-slate-800 mt-0.5 leading-none">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Daily Goodness Mission Box */}
              <div className="rounded-lg border border-amber-300 bg-amber-50/60 bw-bg-white bw-border-black px-2.5 py-1.5 flex items-start gap-2 my-1">
                <div className="w-4 h-4 rounded border-2 border-teal-700 bw-border-black bg-white shrink-0 mt-0.5" />
                <div className="text-[8.2px] leading-snug">
                  <span className="font-extrabold text-teal-900 bw-text-black">
                    Misi Kebaikan Hari Ini:{' '}
                  </span>
                  <span className="text-slate-800">{entry.mission}</span>
                </div>
              </div>

              {/* Bottom Row: Mood Tracker + Menu Buka + Paraf Ortu */}
              <div className="flex items-end justify-between gap-2 pt-0.5">
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center gap-2 text-[7.8px]">
                    <span className="font-extrabold text-slate-700">Perasaanku:</span>
                    <span className="inline-flex items-center gap-1">
                      <MoodFaceIcon mood="semangat" className="w-4 h-4 text-emerald-600" />
                      <span>Semangat</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MoodFaceIcon mood="biasa" className="w-4 h-4 text-amber-600" />
                      <span>Biasa</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MoodFaceIcon mood="lemas" className="w-4 h-4 text-rose-500" />
                      <span>Lemas</span>
                    </span>
                  </div>

                  <div className="flex items-end gap-1.5 text-[8px]">
                    <span className="font-bold text-slate-700 shrink-0">
                      Menu buka favorit hari ini:
                    </span>
                    <span className="flex-1 border-b border-dotted border-slate-400 h-3" />
                  </div>
                </div>

                <div className="w-[22mm] rounded-lg border border-slate-300 bw-border-black p-1 text-center shrink-0">
                  <div className="text-[6.8px] font-bold text-slate-600 leading-none">
                    Paraf Orang Tua
                  </div>
                  <div className="h-7" />
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </PageFrame>
  );
};
