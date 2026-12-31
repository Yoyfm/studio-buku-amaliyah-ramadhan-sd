import React from 'react';
import { BookConfig } from '../../types';
import { PageFrame } from './PageFrame';
import { CoverIllustrationRenderer, CrescentMoonSvg, LanternSvg } from './SvgIllustrations';

interface FrontCoverPageProps {
  config: BookConfig;
  studentName?: string;
}

export const FrontCoverPage: React.FC<FrontCoverPageProps> = ({ config, studentName }) => {
  const { identity, print } = config;
  const theme = print.coverTheme;

  const isLentera = theme === 'lentera-malam';
  const isMinimalis = theme === 'minimalis-modern';

  const outerBg = isLentera
    ? 'bg-gradient-to-b from-indigo-950 via-slate-900 to-teal-950 text-white'
    : isMinimalis
    ? 'bg-white text-slate-900'
    : 'bg-gradient-to-b from-teal-50 via-amber-50/60 to-emerald-50 text-slate-900';

  const borderFrame = isLentera
    ? 'border-amber-300/60'
    : isMinimalis
    ? 'border-slate-800'
    : 'border-teal-600/50';

  return (
    <PageFrame noPadding hideFooter>
      <div
        className={`bw-bg-white bw-text-black relative w-full h-full flex flex-col justify-between p-[10mm] overflow-hidden ${outerBg}`}
      >
        {/* Decorative Ornamental Frame */}
        <div
          className={`pointer-events-none absolute inset-[6mm] rounded-2xl border-2 bw-border-black ${borderFrame}`}
        />
        <div
          className={`pointer-events-none absolute inset-[8mm] rounded-xl border border-dashed bw-border-black opacity-60 ${borderFrame}`}
        />

        {/* Top Lanterns / Theme Accents */}
        {!isMinimalis && (
          <>
            <div className="pointer-events-none absolute top-[6mm] left-[11mm] text-amber-500">
              <LanternSvg className="w-8 h-14" />
            </div>
            <div className="pointer-events-none absolute top-[6mm] right-[11mm] text-amber-500">
              <LanternSvg className="w-8 h-14" />
            </div>
          </>
        )}

        {/* Top Header: School Logo + Year Pill */}
        <div className="relative z-10 flex flex-col items-center text-center pt-3">
          {identity.logoBase64 ? (
            <div className="w-16 h-16 rounded-full bg-white p-1.5 shadow-sm border border-slate-200 bw-border-black flex items-center justify-center mb-2">
              <img
                src={identity.logoBase64}
                alt="Logo Sekolah"
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ) : (
            <div className="mb-1.5">
              <CrescentMoonSvg className="w-12 h-12" />
            </div>
          )}

          <div
            className={`bw-badge inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[9.5px] font-extrabold tracking-wider uppercase border ${
              isLentera
                ? 'bg-amber-400/20 text-amber-200 border-amber-300/60'
                : isMinimalis
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-teal-700 text-white border-teal-800'
            }`}
          >
            <span>Ramadhan {identity.hijriYear}</span>
            <span>•</span>
            <span>{identity.masehiYear}</span>
          </div>

          <h1
            className={`mt-2.5 text-[21px] font-black leading-[1.15] tracking-tight max-w-[112mm] uppercase ${
              isLentera ? 'text-amber-300' : isMinimalis ? 'text-slate-900' : 'text-teal-900'
            }`}
          >
            {identity.bookTitle || 'BUKU AMALIYAH RAMADHAN'}
          </h1>
          <p
            className={`mt-1 text-[10px] font-semibold max-w-[106mm] leading-snug ${
              isLentera ? 'text-slate-200' : 'text-slate-600'
            }`}
          >
            {identity.bookSubtitle}
          </p>
        </div>

        {/* Center Illustration */}
        <div className="relative z-10 flex items-center justify-center my-1 px-2 max-h-[62mm] overflow-hidden">
          {isMinimalis ? (
            <div className="w-full max-w-[105mm] rounded-2xl border-2 border-slate-800 p-2.5 bg-slate-50/70 bw-bg-white flex flex-col items-center">
              <CoverIllustrationRenderer
                illustrationId={print.coverIllustration || 'masjid-ceria'}
                customImageBase64={print.customCoverImageBase64}
                className="w-full max-w-[92mm] max-h-[52mm]"
              />
            </div>
          ) : (
            <div className="w-full max-w-[112mm] flex items-center justify-center">
              <CoverIllustrationRenderer
                illustrationId={print.coverIllustration || 'masjid-ceria'}
                customImageBase64={print.customCoverImageBase64}
                className="w-full max-h-[58mm]"
              />
            </div>
          )}
        </div>

        {/* Student Name & Class Card */}
        <div className="relative z-10 flex flex-col items-center gap-2.5 pb-1">
          <div
            className={`w-full max-w-[112mm] rounded-xl p-3 border-2 bw-bg-white bw-border-black bw-text-black ${
              isLentera
                ? 'bg-white/95 text-slate-900 border-amber-300'
                : isMinimalis
                ? 'bg-white text-slate-900 border-slate-800'
                : 'bg-white/95 text-slate-900 border-teal-600'
            }`}
          >
            <div className="text-[8.5px] font-extrabold uppercase tracking-wider text-teal-700 bw-text-black mb-1.5 text-center">
              Milik Siswa Hebat
            </div>
            <div className="space-y-2 text-[10px]">
              <div className="flex items-end gap-2">
                <span className="font-bold w-14 shrink-0">Nama</span>
                <span className="font-bold">:</span>
                <div className="flex-1 border-b border-dotted border-slate-500 pb-0.5 font-extrabold text-[11px] min-h-[16px]">
                  {studentName || ''}
                </div>
              </div>
              <div className="flex items-end gap-2">
                <span className="font-bold w-14 shrink-0">Kelas</span>
                <span className="font-bold">:</span>
                <div className="flex-1 border-b border-dotted border-slate-500 pb-0.5 font-bold text-[10.5px] min-h-[16px]">
                  {studentName ? identity.className : ''}
                </div>
              </div>
            </div>
          </div>

          {/* School Name Footer */}
          <div className="text-center px-3">
            <div
              className={`text-[11px] font-black uppercase tracking-wide leading-tight ${
                isLentera ? 'text-white' : 'text-teal-900'
              }`}
            >
              {identity.schoolName}
            </div>
            {identity.schoolAddress && (
              <div
                className={`text-[8px] mt-0.5 leading-tight ${
                  isLentera ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {identity.schoolAddress}
              </div>
            )}
          </div>
        </div>
      </div>
    </PageFrame>
  );
};
