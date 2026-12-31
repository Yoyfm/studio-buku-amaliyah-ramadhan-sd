import React from 'react';
import { BookConfig } from '../../types';
import { PageFrame } from './PageFrame';

interface ComicPageProps {
  config: BookConfig;
  pageNumber: number;
  prompt: string;
}

const PANEL_HINTS = [
  '1. Awal Cerita',
  '2. Kejadian Seru',
  '3. Hal Baik yang Dilakukan',
  '4. Akhir yang Bahagia',
];

export const ComicPage: React.FC<ComicPageProps> = ({ config, pageNumber, prompt }) => {
  return (
    <PageFrame
      pageNumber={pageNumber}
      headerTitle="Zona Ngabuburit: Komik 4 Panelku"
      headerSubtitle="Gambar & tulis balon percakapan ceritamu sendiri!"
      schoolName={config.identity.schoolName}
    >
      <div className="flex-1 min-h-0 flex flex-col gap-2.5">
        {/* Story Prompt Banner */}
        <div className="rounded-xl border-2 border-amber-400 bg-amber-50/70 bw-bg-white bw-border-black px-3 py-2 text-center">
          <div className="text-[7.5px] font-bold uppercase tracking-wider text-teal-800 bw-text-black">
            Judul Cerita Komik:
          </div>
          <div className="text-[11px] font-black text-slate-900 mt-0.5">
            “{prompt || 'Serunya Sahur Pertamaku'}”
          </div>
        </div>

        {/* 2x2 Comic Panels */}
        <div className="flex-1 min-h-0 grid grid-cols-2 grid-rows-2 gap-2.5">
          {PANEL_HINTS.map((hint, idx) => (
            <div
              key={hint}
              className="rounded-xl border-2 border-slate-800 bw-border-black bg-white flex flex-col justify-between overflow-hidden"
            >
              <div className="bg-teal-50 bw-bg-white border-b border-slate-400 px-2 py-1 flex items-center justify-between">
                <span className="text-[8px] font-extrabold text-teal-900 bw-text-black">
                  {hint}
                </span>
                <span className="text-[7.5px] font-black text-slate-500">#{idx + 1}</span>
              </div>

              <div className="flex-1" />

              <div className="border-t border-dashed border-slate-300 px-2 py-1.5 space-y-2.5 bg-slate-50/40 bw-bg-white">
                <div className="border-b border-dotted border-slate-400 h-2" />
                <div className="border-b border-dotted border-slate-400 h-2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageFrame>
  );
};
