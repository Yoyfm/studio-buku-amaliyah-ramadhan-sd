import React from 'react';
import { BookConfig } from '../../types';
import { PageFrame } from './PageFrame';
import { CoverIllustrationRenderer, CrescentMoonSvg, LanternSvg } from './SvgIllustrations';

interface BackCoverPageProps {
  config: BookConfig;
}

export const BackCoverPage: React.FC<BackCoverPageProps> = ({ config }) => {
  const { identity, content, print } = config;
  const theme = print.coverTheme;

  const isLentera = theme === 'lentera-malam';
  const isMinimalis = theme === 'minimalis-modern';

  const outerBg = isLentera
    ? 'bg-gradient-to-b from-teal-950 via-slate-900 to-indigo-950 text-white'
    : isMinimalis
    ? 'bg-white text-slate-900'
    : 'bg-gradient-to-b from-emerald-50 via-amber-50/50 to-teal-50 text-slate-900';

  const borderFrame = isLentera
    ? 'border-amber-300/60'
    : isMinimalis
    ? 'border-slate-800'
    : 'border-teal-600/50';

  return (
    <PageFrame noPadding hideFooter>
      <div
        className={`bw-bg-white bw-text-black relative w-full h-full flex flex-col justify-between items-center text-center p-[12mm] overflow-hidden ${outerBg}`}
      >
        {/* Ornamental Frame */}
        <div
          className={`pointer-events-none absolute inset-[6mm] rounded-2xl border-2 bw-border-black ${borderFrame}`}
        />

        {!isMinimalis && (
          <div className="pointer-events-none absolute top-[6mm] right-[12mm] text-amber-500">
            <LanternSvg className="w-7 h-12" />
          </div>
        )}

        {/* Top Emblem */}
        <div className="relative z-10 flex flex-col items-center pt-4">
          <CrescentMoonSvg className="w-12 h-12 mb-2" />
          <div
            className={`text-[13px] font-black uppercase tracking-wider ${
              isLentera ? 'text-amber-300' : 'text-teal-900'
            }`}
          >
            Selamat Menunaikan Ibadah Puasa
          </div>
          <div
            className={`text-[9.5px] font-bold mt-0.5 ${
              isLentera ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            Ramadhan {identity.hijriYear} / {identity.masehiYear}
          </div>
        </div>

        {/* Inspirational Quote Box */}
        <div
          className={`relative z-10 w-full max-w-[106mm] rounded-2xl p-4 border-2 bw-bg-white bw-border-black bw-text-black ${
            isLentera
              ? 'bg-white/95 text-slate-900 border-amber-300'
              : isMinimalis
              ? 'bg-slate-50 text-slate-900 border-slate-800'
              : 'bg-white/95 text-slate-900 border-teal-500'
          }`}
        >
          <p className="text-[9.8px] font-bold italic leading-relaxed text-slate-800">
            {content.backCoverQuote}
          </p>
          <div className="mt-2.5 pt-2 border-t border-slate-200 text-[8.5px] font-extrabold text-teal-800 bw-text-black">
            Teruslah menjadi anak yang rajin shalat, jujur, penyayang, dan berbakti kepada orang tua!
          </div>
        </div>

        {/* Bottom Silhouette & School Info */}
        <div className="relative z-10 w-full flex flex-col items-center gap-2 pb-1">
          <div className="w-[74mm] max-h-[36mm] opacity-90 flex items-center justify-center overflow-hidden">
            <CoverIllustrationRenderer
              illustrationId={print.coverIllustration || 'masjid-ceria'}
              customImageBase64={print.customCoverImageBase64}
              className="w-full max-h-[34mm]"
            />
          </div>

          <div className="space-y-0.5">
            <div
              className={`text-[10.5px] font-black uppercase tracking-wide ${
                isLentera ? 'text-white' : 'text-teal-900'
              }`}
            >
              {identity.schoolName}
            </div>
            {identity.schoolAddress && (
              <div
                className={`text-[8px] ${isLentera ? 'text-slate-300' : 'text-slate-600'}`}
              >
                {identity.schoolAddress}
              </div>
            )}
          </div>

          {identity.showCreatorCreditOnBackCover && (
            <div
              className={`text-[7.2px] font-semibold pt-1 opacity-75 ${
                isLentera ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              Studio Buku Amaliyah Ramadhan SD • Create by : Yoyisme
            </div>
          )}
        </div>
      </div>
    </PageFrame>
  );
};
