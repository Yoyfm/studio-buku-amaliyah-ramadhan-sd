import React from 'react';
import { BookConfig } from '../../types';
import { PageFrame } from './PageFrame';
import { ColoringSceneSvg } from './SvgIllustrations';

interface ColoringPageProps {
  config: BookConfig;
  pageNumber: number;
}

export const ColoringPage: React.FC<ColoringPageProps> = ({ config, pageNumber }) => {
  return (
    <PageFrame
      pageNumber={pageNumber}
      headerTitle="Zona Ngabuburit: Ayo Mewarnai!"
      headerSubtitle="Warnai gambar Masjid & Lentera Ramadhan ini dengan pensil warna atau krayon favoritmu!"
      schoolName={config.identity.schoolName}
    >
      <div className="flex-1 min-h-0 flex flex-col items-center justify-center">
        <ColoringSceneSvg className="w-full h-full max-h-[162mm]" />
      </div>
    </PageFrame>
  );
};
