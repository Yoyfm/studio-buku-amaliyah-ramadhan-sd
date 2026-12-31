import React from 'react';
import { BookConfig, SermonDensity } from '../../types';
import { PageFrame } from './PageFrame';

interface SermonNotesPageProps {
  config: BookConfig;
  pageNumber: number;
  nights: number[];
  density: SermonDensity;
  totalNights: number;
}

export const SermonNotesPage: React.FC<SermonNotesPageProps> = ({
  config,
  pageNumber,
  nights,
  density,
  totalNights,
}) => {
  const isCompact = density === 3;
  const isLowGrade = config.gradePreset === 'low';
  const firstNight = nights[0] ?? 1;
  const lastNight = nights[nights.length - 1] ?? firstNight;
  const yearNum = config.identity.masehiYear.replace(/\D/g, '') || '2027';

  return (
    <PageFrame
      pageNumber={pageNumber}
      headerTitle={`Ceramah Tarawih Malam ke-${firstNight}${
        lastNight > firstNight ? ` – ${lastNight}` : ''
      }`}
      headerSubtitle={`Pengisian ceramah/kultum setiap malam Ramadhan (Total ${totalNights} Malam)`}
      schoolName={config.identity.schoolName}
    >
      <div className={`flex-1 min-h-0 flex flex-col ${isCompact ? 'gap-2' : 'gap-3'}`}>
        {nights.map((nightNum) =>
          isCompact ? (
            /* MODE 3 MALAM / HALAMAN A5 (30 Malam = 10 Halaman) */
            <div
              key={nightNum}
              className="flex-1 min-h-0 rounded-xl border border-teal-600/50 bw-border-black p-2 flex flex-col justify-between bg-white"
            >
              {/* Header Strip */}
              <div className="flex items-center justify-between border-b border-slate-200 pb-1">
                <span className="px-2 py-0.5 rounded-full bg-teal-700 text-white bw-badge text-[8.2px] font-black">
                  Malam Tarawih ke-{nightNum}
                </span>
                <span className="text-[7.5px] text-slate-600 font-semibold">
                  Tgl: ....... / ....... / {yearNum}
                </span>
              </div>

              {/* Meta Fields (60:40 ratio for wider Ustadz/ah name + Theme) */}
              <div className="space-y-1 text-[7.8px] my-1">
                <div className="grid grid-cols-12 gap-2">
                  <div className="col-span-7 flex items-end gap-1 min-w-0">
                    <span className="font-bold text-slate-700 shrink-0">Ustadz/ah:</span>
                    <span className="flex-1 border-b border-dotted border-slate-400 h-2.5" />
                  </div>
                  <div className="col-span-5 flex items-end gap-1 min-w-0">
                    <span className="font-bold text-slate-700 shrink-0">Masjid:</span>
                    <span className="flex-1 border-b border-dotted border-slate-400 h-2.5" />
                  </div>
                </div>
                <div className="flex items-end gap-1">
                  <span className="font-bold text-slate-700 shrink-0">Judul / Tema Ceramah:</span>
                  <span className="flex-1 border-b border-dotted border-slate-400 h-2.5" />
                </div>
              </div>

              {/* Summary Lines (evenly spaced for child handwriting) + Signature Side-by-Side */}
              <div className="flex-1 min-h-0 flex items-stretch gap-2">
                <div className="flex-1 rounded-lg bg-amber-50/50 bw-bg-white border border-amber-300 bw-border-black px-2 py-1 flex flex-col">
                  <div className="text-[7.5px] font-extrabold text-teal-900 bw-text-black leading-tight shrink-0">
                    Inti Ceramah / Hal Baik yang Aku Tiru:
                  </div>
                  <div className="flex-1 flex flex-col justify-evenly pt-1">
                    {Array.from({ length: isLowGrade ? 2 : 3 }, (_, lineIdx) => (
                      <div key={lineIdx} className="border-b border-dashed border-slate-400" />
                    ))}
                  </div>
                </div>

                <div className="w-[22mm] rounded-lg border border-slate-300 bw-border-black p-1 flex flex-col justify-between text-center shrink-0">
                  <div className="text-[6.5px] font-bold text-slate-600 leading-tight">
                    Paraf Penceramah / Ortu
                  </div>
                  <div className="border-b border-dotted border-slate-300 mb-0.5" />
                </div>
              </div>
            </div>
          ) : (
            /* MODE 2 MALAM / HALAMAN A5 (Lega) */
            <div
              key={nightNum}
              className="flex-1 min-h-0 rounded-xl border-2 border-teal-600/40 bw-border-black p-3 flex flex-col justify-between bg-white"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
                <span className="px-2.5 py-0.5 rounded-full bg-teal-700 text-white bw-badge text-[9px] font-black">
                  Malam Tarawih ke-{nightNum}
                </span>
                <span className="text-[8.2px] text-slate-600 font-semibold">
                  Tanggal: ........ / ........ / {yearNum}
                </span>
              </div>

              <div className="space-y-2 text-[8.8px] my-1.5">
                <div className="flex items-end gap-1.5">
                  <span className="font-bold text-slate-700 w-[29mm] shrink-0">
                    Nama Penceramah
                  </span>
                  <span>:</span>
                  <span className="flex-1 border-b border-dotted border-slate-400 h-3.5" />
                </div>
                <div className="flex items-end gap-1.5">
                  <span className="font-bold text-slate-700 w-[29mm] shrink-0">
                    Tempat / Masjid
                  </span>
                  <span>:</span>
                  <span className="flex-1 border-b border-dotted border-slate-400 h-3.5" />
                </div>
                <div className="flex items-end gap-1.5">
                  <span className="font-bold text-slate-700 w-[29mm] shrink-0">Tema Ceramah</span>
                  <span>:</span>
                  <span className="flex-1 border-b border-dotted border-slate-400 h-3.5" />
                </div>
              </div>

              <div className="rounded-lg bg-amber-50/50 bw-bg-white border border-amber-300 bw-border-black p-2 flex-1 flex flex-col">
                <div className="text-[8.5px] font-extrabold text-teal-900 bw-text-black shrink-0">
                  Inti Ceramah / 1 Hal Baik yang Mau Aku Tiru:
                </div>
                <div className="flex-1 flex flex-col justify-evenly pt-1">
                  <div className="border-b border-dashed border-slate-400" />
                  <div className="border-b border-dashed border-slate-400" />
                  <div className="border-b border-dashed border-slate-400" />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-1.5 text-[7.8px] text-slate-600">
                <span>Paraf Penceramah / Orang Tua:</span>
                <div className="w-[26mm] h-7 rounded border border-slate-300 bw-border-black" />
              </div>
            </div>
          )
        )}
      </div>
    </PageFrame>
  );
};
