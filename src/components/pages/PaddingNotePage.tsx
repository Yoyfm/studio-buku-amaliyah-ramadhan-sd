import React from 'react';
import { BookConfig } from '../../types';
import { PageFrame } from './PageFrame';
import { CrescentMoonSvg } from './SvgIllustrations';

interface PaddingNotePageProps {
  config: BookConfig;
  pageNumber: number;
  noteIndex: number;
}

export const PaddingNotePage: React.FC<PaddingNotePageProps> = ({
  config,
  pageNumber,
  noteIndex,
}) => {
  return (
    <PageFrame
      pageNumber={pageNumber}
      headerTitle={`Catatan Ramadhan & Area Gambar Bebas #${noteIndex}`}
      headerSubtitle="Halaman pelengkap otomatis (kelipatan 4 booklet) — isi dengan cerita atau gambarmu!"
      schoolName={config.identity.schoolName}
    >
      <div className="flex-1 min-h-0 flex flex-col gap-3">
        {/* Free Drawing Area */}
        <div className="flex-1 rounded-xl border-2 border-dashed border-teal-500 bw-border-black bg-teal-50/20 bw-bg-white p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[8.5px] font-extrabold text-teal-900 bw-text-black">
              Area Menggambar Bebas (Suasana Ramadhan / Idul Fitri)
            </span>
            <CrescentMoonSvg className="w-6 h-6" />
          </div>
          <div className="flex-1" />
        </div>

        {/* Free Writing Lines */}
        <div className="rounded-xl border border-slate-300 bw-border-black p-3 bg-white">
          <div className="text-[8.5px] font-extrabold text-teal-900 bw-text-black mb-2">
            Cerita Singkat atau Doa Harapanku:
          </div>
          <div className="space-y-4 pb-1">
            {Array.from({ length: 6 }, (_, idx) => (
              <div key={idx} className="border-b border-dashed border-slate-400" />
            ))}
          </div>
        </div>
      </div>
    </PageFrame>
  );
};
