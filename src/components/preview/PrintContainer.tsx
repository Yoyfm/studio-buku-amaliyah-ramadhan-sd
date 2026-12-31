import React from 'react';
import { CompiledBookOutput } from '../../engine/pageBuilder';
import { BookConfig } from '../../types';
import { PageRenderer } from '../pages/PageRenderer';

interface PrintContainerProps {
  config: BookConfig;
  compiled: CompiledBookOutput;
}

export const PrintContainer: React.FC<PrintContainerProps> = ({ config, compiled }) => {
  const { format, colorMode, showFoldLine } = config.print;
  const isBw = colorMode === 'bw';

  const pageSizeCss =
    format === 'a5'
      ? '148mm 210mm'
      : format === 'a4'
      ? '210mm 297mm'
      : '297mm 210mm';

  return (
    <>
      {/* Dynamic @page physical size declaration */}
      <style>{`
        @media print {
          @page {
            size: ${pageSizeCss};
            margin: 0;
          }
        }
      `}</style>

      <div className={`print-only ${isBw ? 'print-bw' : ''}`}>
        {format === 'booklet' ? (
          compiled.printBookletSpreads.map((spread, idx) => (
            <section
              key={`print-spread-${idx}`}
              className="print-sheet relative flex bg-white overflow-hidden"
              style={{
                width: '296mm',
                height: '209.6mm',
                boxSizing: 'border-box',
              }}
            >
              <div className="w-[148mm] h-[209.6mm] overflow-hidden">
                <PageRenderer page={spread.leftPage} config={config} />
              </div>

              {showFoldLine && (
                <div
                  className="pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 border-l border-dashed border-slate-400/80 z-20"
                  aria-hidden="true"
                />
              )}

              <div className="w-[148mm] h-[209.6mm] overflow-hidden">
                <PageRenderer page={spread.rightPage} config={config} />
              </div>
            </section>
          ))
        ) : format === 'a4' ? (
          compiled.printSequentialPages.map((page) => (
            <section
              key={`print-a4-${page.key}`}
              className="print-sheet relative bg-white overflow-hidden"
              style={{
                width: '210mm',
                height: '296.6mm',
                boxSizing: 'border-box',
              }}
            >
              <div
                style={{
                  width: '148mm',
                  height: '210mm',
                  transform: 'scale(1.412)',
                  transformOrigin: 'top left',
                }}
              >
                <PageRenderer page={page} config={config} />
              </div>
            </section>
          ))
        ) : (
          compiled.printSequentialPages.map((page) => (
            <section
              key={`print-a5-${page.key}`}
              className="print-sheet relative bg-white overflow-hidden"
              style={{
                width: '148mm',
                height: '209.6mm',
                boxSizing: 'border-box',
              }}
            >
              <PageRenderer page={page} config={config} />
            </section>
          ))
        )}
      </div>
    </>
  );
};
