import React from 'react';
import { BookConfig, PrayerItem } from '../../types';
import { PageFrame } from './PageFrame';
import { CrescentMoonSvg } from './SvgIllustrations';

interface PrayersPageProps {
  config: BookConfig;
  pageNumber: number;
  items: PrayerItem[];
  partIndex: number;
  totalParts: number;
}

export const PrayersPage: React.FC<PrayersPageProps> = ({
  config,
  pageNumber,
  items,
  partIndex,
  totalParts,
}) => {
  const subtitle =
    totalParts > 1
      ? `Hafalkan & bacalah dengan khusyuk (Bagian ${partIndex} dari ${totalParts})`
      : 'Hafalkan & bacalah dengan khusyuk setiap hari';

  return (
    <PageFrame
      pageNumber={pageNumber}
      headerTitle="Panduan Niat & Doa Harian"
      headerSubtitle={subtitle}
      schoolName={config.identity.schoolName}
    >
      <div className="flex flex-col gap-2.5 flex-1 min-h-0">
        {items.map((prayer, index) => (
          <div
            key={prayer.id || `${partIndex}-${index}`}
            className="rounded-xl border border-teal-200 bg-teal-50/30 bw-bg-white bw-border-black px-3 py-2 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[9.5px] font-extrabold text-teal-900 bw-text-black uppercase tracking-wide">
                {prayer.title}
              </span>
              <span className="text-[7.5px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 bw-badge">
                Ceklis Hafal [ ]
              </span>
            </div>

            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-[14.5px] text-right text-slate-900 my-0.5"
              style={{ lineHeight: 2.2 }}
            >
              {prayer.arabic}
            </p>

            <p className="text-[8.2px] italic font-semibold text-teal-800 bw-text-black leading-snug">
              {prayer.transliteration}
            </p>
            <p className="text-[8px] text-slate-700 leading-snug mt-0.5">
              <span className="font-bold">Artinya:</span> “{prayer.translation}”
            </p>
          </div>
        ))}

        {items.length <= 2 && (
          <div className="mt-auto rounded-xl border border-dashed border-amber-400 bg-amber-50/50 bw-bg-white bw-border-black p-2.5 flex items-center gap-2.5">
            <CrescentMoonSvg className="w-8 h-8 shrink-0" />
            <div className="text-[8.2px] text-slate-700 leading-snug">
              <div className="font-extrabold text-teal-900 bw-text-black mb-0.5">
                Adab Berdoa Anak Shalih:
              </div>
              Menghadap kiblat, mengangkat kedua tangan, mengawali dengan memuji Allah dan
              bershalawat kepada Nabi Muhammad SAW, serta yakin doa akan dikabulkan Allah.
            </div>
          </div>
        )}
      </div>
    </PageFrame>
  );
};
