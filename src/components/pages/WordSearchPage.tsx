import React, { useMemo } from 'react';
import { generateWordSearch } from '../../engine/wordSearchGenerator';
import { BookConfig, GradePreset } from '../../types';
import { PageFrame } from './PageFrame';
import { CrescentMoonSvg } from './SvgIllustrations';

interface WordSearchPageProps {
  config: BookConfig;
  pageNumber: number;
  gradePreset: GradePreset;
  words: string[];
  seed: number;
}

export const WordSearchPage: React.FC<WordSearchPageProps> = ({
  config,
  pageNumber,
  gradePreset,
  words,
  seed,
}) => {
  const puzzle = useMemo(
    () => generateWordSearch(words, gradePreset, seed),
    [words, gradePreset, seed]
  );

  const isLow = gradePreset === 'low';

  return (
    <PageFrame
      pageNumber={pageNumber}
      headerTitle="Zona Ngabuburit: Cari Kata Ramadhan"
      headerSubtitle={
        isLow
          ? 'Temukan kata tersembunyi secara Mendatar (→) atau Menurun (↓) lalu lingkari!'
          : 'Temukan kata Islami secara Mendatar (→), Menurun (↓), atau Diagonal (↘↗)!'
      }
      schoolName={config.identity.schoolName}
    >
      <div className="flex-1 min-h-0 flex flex-col items-center justify-between gap-2.5">
        {/* Intro Strip */}
        <div className="w-full rounded-lg bg-teal-50/70 bw-bg-white border border-teal-200 bw-border-black px-3 py-1.5 flex items-center gap-2">
          <CrescentMoonSvg className="w-7 h-7 shrink-0" />
          <p className="text-[8.2px] text-slate-700 leading-snug">
            Ayo asah ketelitianmu sambil menunggu waktu berbuka! Lingkari setiap kata yang berhasil
            kamu temukan di kotak huruf, lalu beri tanda centang di daftar kata bawah.
          </p>
        </div>

        {/* Procedural Letter Grid */}
        <div className="w-full flex items-center justify-center flex-1 min-h-0">
          <div
            className="grid border-2 border-teal-800 bw-border-black rounded-lg overflow-hidden bg-white"
            style={{
              gridTemplateColumns: `repeat(${puzzle.size}, minmax(0, 1fr))`,
              width: isLow ? '98mm' : '106mm',
              height: isLow ? '98mm' : '106mm',
            }}
          >
            {puzzle.grid.map((row, rIdx) =>
              row.map((letter, cIdx) => (
                <div
                  key={`${rIdx}-${cIdx}`}
                  className={`flex items-center justify-center border border-slate-300 bw-border-black font-black text-slate-900 ${
                    isLow ? 'text-[14px]' : 'text-[11.5px]'
                  }`}
                >
                  {letter}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Word Bank */}
        <div className="w-full rounded-xl border-2 border-amber-400/70 bg-amber-50/40 bw-bg-white bw-border-black p-2.5">
          <div className="text-[9px] font-extrabold text-teal-900 bw-text-black uppercase tracking-wide mb-1.5">
            Daftar Kata yang Dicari ({puzzle.placedWords.length} Kata):
          </div>
          <div className="grid grid-cols-3 gap-x-3 gap-y-1.5">
            {puzzle.placedWords.map((word) => (
              <div key={word} className="flex items-center gap-1.5 text-[8.8px] font-bold">
                <span className="w-3.5 h-3.5 rounded border border-slate-600 inline-block shrink-0 bg-white" />
                <span className="tracking-wider text-slate-900">{word}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageFrame>
  );
};
