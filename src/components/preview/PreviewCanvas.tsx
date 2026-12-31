import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Columns2, FileText, ZoomIn, ZoomOut } from 'lucide-react';
import { CompiledBookOutput } from '../../engine/pageBuilder';
import { BookConfig } from '../../types';
import { PageRenderer } from '../pages/PageRenderer';

interface PreviewCanvasProps {
  config: BookConfig;
  compiled: CompiledBookOutput;
}

const MM_TO_PX = 3.7795275591;

export const PreviewCanvas: React.FC<PreviewCanvasProps> = ({ config, compiled }) => {
  const [zoom, setZoom] = useState<number>(0.8);
  const [viewMode, setViewMode] = useState<'sequential' | 'booklet'>('sequential');
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  const isBookletMode = config.print.format === 'booklet';
  const showSpreads = isBookletMode && viewMode === 'booklet';
  const isBw = config.print.colorMode === 'bw';

  // Auto-switch to booklet spread preview when user picks booklet format, or back to sequential otherwise
  useEffect(() => {
    if (isBookletMode) {
      setViewMode('booklet');
    } else {
      setViewMode('sequential');
    }
    setSelectedIndex(0);
  }, [isBookletMode]);

  const previewPages = compiled.masterPages;
  const previewSpreads =
    compiled.students.length > 0 && config.identity.batchPrintMode === 'cover-biodata'
      ? compiled.printBookletSpreads
      : compiled.printBookletSpreads.slice(
          0,
          Math.ceil((compiled.masterPages.length + compiled.masterBookletPadding) / 2)
        );

  const jumpList = showSpreads
    ? previewSpreads.map((s, idx) => ({ idx, label: s.label }))
    : previewPages.map((p, idx) => ({ idx, label: `Hal. ${p.pageNumber} — ${p.title}` }));

  const scrollToItem = (idx: number) => {
    setSelectedIndex(idx);
    const el = itemRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const singleWidthPx = 148 * MM_TO_PX;
  const singleHeightPx = 210 * MM_TO_PX;
  const spreadWidthPx = 296 * MM_TO_PX;

  return (
    <main className="no-print flex-1 flex flex-col bg-slate-200/75 min-w-0 h-full overflow-hidden">
      {/* Preview Toolbar */}
      <div className="bg-white/90 backdrop-blur border-b border-slate-200 px-3 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0">
        {/* Page Jump */}
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs font-extrabold text-slate-700 shrink-0">Preview:</span>
          <select
            value={Math.min(selectedIndex, Math.max(0, jumpList.length - 1))}
            onChange={(e) => scrollToItem(Number(e.target.value))}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 max-w-[230px] sm:max-w-[300px] truncate"
          >
            {jumpList.map((item) => (
              <option key={item.idx} value={item.idx}>
                {item.label}
              </option>
            ))}
          </select>

          {compiled.students.length > 0 && (
            <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-900 border border-amber-300">
              Batch: {compiled.students.length} siswa
            </span>
          )}
        </div>

        {/* Booklet View Toggle + Zoom */}
        <div className="flex items-center gap-2">
          {isBookletMode && (
            <div className="inline-flex items-center rounded-lg bg-slate-100 p-0.5 border border-slate-200">
              <button
                type="button"
                onClick={() => setViewMode('sequential')}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold transition ${
                  viewMode === 'sequential'
                    ? 'bg-teal-700 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FileText className="w-3 h-3" />
                Berurutan
              </button>
              <button
                type="button"
                onClick={() => setViewMode('booklet')}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold transition ${
                  viewMode === 'booklet'
                    ? 'bg-teal-700 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Columns2 className="w-3 h-3" />
                Lembar Booklet
              </button>
            </div>
          )}

          {/* Zoom Controls (50% - 125%) */}
          <div className="inline-flex items-center gap-1 bg-slate-100 rounded-lg p-0.5 border border-slate-200">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.1).toFixed(2))))}
              className="p-1 rounded hover:bg-white text-slate-700"
              title="Perkecil"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-extrabold text-slate-800 w-10 text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.25, Number((z + 0.1).toFixed(2))))}
              className="p-1 rounded hover:bg-white text-slate-700"
              title="Perbesar"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable WYSIWYG Canvas */}
      <div
        className={`flex-1 overflow-auto p-6 sm:p-8 flex flex-col items-center gap-7 ${
          isBw ? 'print-bw' : ''
        }`}
      >
        {showSpreads ? (
          previewSpreads.map((spread, idx) => (
            <div
              key={`${spread.sheetIndex}-${spread.side}-${idx}`}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className="flex flex-col items-center"
            >
              <div className="mb-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-white text-[11px] font-bold shadow-xs">
                <BookOpen className="w-3.5 h-3.5 text-amber-300" />
                <span>{spread.label}</span>
              </div>

              <div
                style={{
                  width: `${spreadWidthPx * zoom}px`,
                  height: `${singleHeightPx * zoom}px`,
                }}
                className="relative"
              >
                <div
                  className="origin-top-left shadow-xl ring-1 ring-slate-300 bg-white flex relative"
                  style={{
                    width: '296mm',
                    height: '210mm',
                    transform: `scale(${zoom})`,
                  }}
                >
                  <div className="w-[148mm] h-[210mm] overflow-hidden">
                    <PageRenderer page={spread.leftPage} config={config} />
                  </div>

                  {config.print.showFoldLine && (
                    <div className="pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 border-l border-dashed border-slate-400 z-20" />
                  )}

                  <div className="w-[148mm] h-[210mm] overflow-hidden">
                    <PageRenderer page={spread.rightPage} config={config} />
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          previewPages.map((page, idx) => (
            <div
              key={page.key}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className="flex flex-col items-center"
            >
              <div className="mb-2 flex items-center gap-2 text-[11px] font-bold text-slate-600">
                <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-300 text-slate-800 shadow-2xs">
                  Halaman {page.pageNumber} / {previewPages.length}
                </span>
                <span>{page.title}</span>
              </div>

              <div
                style={{
                  width: `${singleWidthPx * zoom}px`,
                  height: `${singleHeightPx * zoom}px`,
                }}
                className="relative"
              >
                <div
                  className="origin-top-left shadow-xl ring-1 ring-slate-300 bg-white"
                  style={{
                    width: '148mm',
                    height: '210mm',
                    transform: `scale(${zoom})`,
                  }}
                >
                  <PageRenderer page={page} config={config} />
                </div>
              </div>
            </div>
          ))
        )}

        <div className="py-4 text-center text-xs text-slate-500">
          {config.print.format === 'a4'
            ? 'Saat dicetak (Format A4 Tunggal), setiap halaman A5 di atas akan diskalakan proporsional presisi ke 210 × 297 mm.'
            : isBookletMode
            ? 'Format Booklet A4 Landscape siap cetak bolak-balik (Flip on Short Edge) dan lipat tengah.'
            : 'Format A5 Tunggal (148 × 210 mm) siap cetak presisi 1 halaman per lembar.'}
        </div>
      </div>
    </main>
  );
};
