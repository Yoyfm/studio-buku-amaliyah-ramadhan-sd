import React from 'react';
import { JUZ_30_HIGH, SHORT_SURAH_LOW } from '../../data/wordLists';
import { BookConfig, GradePreset } from '../../types';
import { PageFrame } from './PageFrame';
import { StarOutlineIcon } from './SvgIllustrations';

interface TadarusPageProps {
  config: BookConfig;
  pageNumber: number;
  pageIndex: number;
  gradePreset: GradePreset;
  showSurahChecklist: boolean;
}

export const TadarusPage: React.FC<TadarusPageProps> = ({
  config,
  pageNumber,
  pageIndex,
  gradePreset,
  showSurahChecklist,
}) => {
  const isLow = gradePreset === 'low';
  const tableRows = showSurahChecklist ? (isLow ? 8 : 9) : 16;

  return (
    <PageFrame
      pageNumber={pageNumber}
      headerTitle={
        isLow
          ? `Jurnal Mengaji & Hafalan (${pageIndex})`
          : `Jurnal Tadarus Al-Qur’an (${pageIndex})`
      }
      headerSubtitle={
        isLow
          ? 'Catat bacaan Iqro’ / Juz Amma & warnai bintang hafalan surat pendek!'
          : 'Catat tadarus Al-Qur’an harian & pantau target hafalan Juz 30!'
      }
      schoolName={config.identity.schoolName}
    >
      <div className="flex-1 min-h-0 flex flex-col gap-2.5">
        {/* Main Reading Log Table */}
        <div className="rounded-xl border border-slate-400 bw-border-black overflow-hidden">
          <table className="w-full border-collapse text-[8px]">
            <thead>
              <tr className="bg-teal-100/80 bw-bg-white text-teal-950 bw-text-black font-extrabold">
                <th className="border-b border-r border-slate-400 py-1.5 px-1 w-[8mm] text-center">
                  No
                </th>
                <th className="border-b border-r border-slate-400 py-1.5 px-1.5 w-[18mm] text-left">
                  Tanggal
                </th>
                <th className="border-b border-r border-slate-400 py-1.5 px-1.5 text-left">
                  {isLow ? 'Iqro’ Jilid / Surat' : 'Nama Surat / Juz'}
                </th>
                <th className="border-b border-r border-slate-400 py-1.5 px-1.5 w-[22mm] text-left">
                  {isLow ? 'Halaman' : 'Ayat'}
                </th>
                <th className="border-b border-slate-400 py-1.5 px-1 w-[16mm] text-center">
                  Paraf
                </th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: tableRows }, (_, idx) => (
                <tr key={idx} className="even:bg-slate-50/60 bw-bg-white">
                  <td className="border-b border-r border-slate-300 py-1.5 px-1 text-center font-bold text-slate-600">
                    {(pageIndex - 1) * 10 + idx + 1}
                  </td>
                  <td className="border-b border-r border-slate-300 py-1.5 px-1.5" />
                  <td className="border-b border-r border-slate-300 py-1.5 px-1.5" />
                  <td className="border-b border-r border-slate-300 py-1.5 px-1.5" />
                  <td className="border-b border-slate-300 py-1.5 px-1" />
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Memorization Checklist on First Tadarus Page */}
        {showSurahChecklist && (
          <div className="flex-1 min-h-0 rounded-xl border-2 border-amber-400/70 bg-amber-50/40 bw-bg-white bw-border-black p-2.5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="text-[9.5px] font-extrabold text-teal-900 bw-text-black">
                {isLow
                  ? 'Ceklis Hafalan Surat Pendek Pilihan'
                  : 'Target Hafalan & Muraja’ah Juz 30'}
              </h3>
              <span className="text-[7.2px] font-bold text-slate-600">
                Warnai bintang jika sudah hafal!
              </span>
            </div>

            {isLow ? (
              <div className="grid grid-cols-2 gap-x-3 gap-y-1 flex-1 content-around">
                {SHORT_SURAH_LOW.map((surah) => (
                  <div
                    key={surah}
                    className="flex items-center justify-between border-b border-dotted border-slate-300 pb-0.5 text-[8.2px]"
                  >
                    <span className="font-bold text-slate-800">{surah}</span>
                    <StarOutlineIcon className="w-4 h-4 text-amber-500 shrink-0" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-x-2.5 gap-y-1 flex-1 content-around">
                {JUZ_30_HIGH.map((surah) => (
                  <div
                    key={surah}
                    className="flex items-center justify-between border-b border-dotted border-slate-300 pb-0.5 text-[7.6px]"
                  >
                    <span className="font-bold text-slate-800 truncate">{surah}</span>
                    <StarOutlineIcon className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </PageFrame>
  );
};
