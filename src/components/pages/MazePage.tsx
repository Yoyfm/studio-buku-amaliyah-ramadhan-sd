import React, { useMemo } from 'react';
import { generateMaze } from '../../engine/mazeGenerator';
import { BookConfig, MazeDifficulty } from '../../types';
import { PageFrame } from './PageFrame';
import { ChildWalkerSvg, GoalMosqueMiniSvg } from './SvgIllustrations';

interface MazePageProps {
  config: BookConfig;
  pageNumber: number;
  difficulty: MazeDifficulty;
  seed: number;
}

const DIFFICULTY_LABEL: Record<MazeDifficulty, string> = {
  easy: 'Level Mudah',
  medium: 'Level Sedang',
  hard: 'Level Sulit',
};

export const MazePage: React.FC<MazePageProps> = ({ config, pageNumber, difficulty, seed }) => {
  const maze = useMemo(() => generateMaze(difficulty, seed), [difficulty, seed]);
  const cellUnit = 20;
  const viewWidth = maze.cols * cellUnit;
  const viewHeight = maze.rows * cellUnit;

  return (
    <PageFrame
      pageNumber={pageNumber}
      headerTitle="Zona Ngabuburit: Labirin Menuju Masjid"
      headerSubtitle={`Bantu teman kita menemukan jalan terbaik menuju masjid! (${DIFFICULTY_LABEL[difficulty]})`}
      schoolName={config.identity.schoolName}
    >
      <div className="flex-1 min-h-0 flex flex-col justify-between gap-2">
        {/* Start Indicator */}
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-1.5 rounded-full bg-teal-50 bw-bg-white border border-teal-400 bw-border-black px-2.5 py-1">
            <ChildWalkerSvg className="w-6 h-6 shrink-0" />
            <div className="text-[8.2px] leading-tight">
              <div className="font-black text-teal-900 bw-text-black">MULAI DI SINI</div>
              <div className="text-[7px] text-slate-600">Ikuti panah masuk →</div>
            </div>
          </div>
          <div className="text-[8px] font-bold text-slate-600 text-right">
            Gunakan pensil dulu ya!
          </div>
        </div>

        {/* SVG Maze Container */}
        <div className="flex-1 min-h-0 flex items-center justify-center px-2 py-1">
          <svg
            viewBox={`-16 -6 ${viewWidth + 32} ${viewHeight + 12}`}
            className="w-full h-full max-h-[126mm]"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Labirin Menuju Masjid"
          >
            {/* Entrance arrow */}
            <path
              d="M-13 10 H-3 M-6 6 L-2 10 L-6 14"
              stroke="#0F766E"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              className="bw-stroke-black"
            />

            {/* Crisp DFS Maze Walls */}
            <path
              d={maze.svgWallPath}
              stroke="#0F172A"
              strokeWidth={difficulty === 'hard' ? '2.2' : '2.8'}
              strokeLinecap="square"
              fill="none"
            />

            {/* Exit arrow */}
            <path
              d={`M${viewWidth + 2} ${viewHeight - 10} H${viewWidth + 12} M${viewWidth + 9} ${
                viewHeight - 14
              } L${viewWidth + 13} ${viewHeight - 10} L${viewWidth + 9} ${viewHeight - 6}`}
              stroke="#D97706"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              className="bw-stroke-black"
            />
          </svg>
        </div>

        {/* Goal Indicator */}
        <div className="flex items-center justify-between px-1">
          <div className="text-[8px] text-slate-600 italic">
            “Berjalan kaki menuju masjid setiap langkahnya bernilai pahala!”
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-amber-50 bw-bg-white border border-amber-400 bw-border-black px-2.5 py-1 shrink-0">
            <div className="text-[8.2px] leading-tight text-right">
              <div className="font-black text-amber-900 bw-text-black">TUJUAN: MASJID</div>
              <div className="text-[7px] text-slate-600">Alhamdulillah sampai!</div>
            </div>
            <GoalMosqueMiniSvg className="w-7 h-7 shrink-0" />
          </div>
        </div>
      </div>
    </PageFrame>
  );
};
