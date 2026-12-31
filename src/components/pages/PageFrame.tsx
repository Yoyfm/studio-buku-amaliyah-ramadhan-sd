import React from 'react';

interface PageFrameProps {
  children: React.ReactNode;
  pageNumber?: number;
  headerTitle?: string;
  headerSubtitle?: string;
  schoolName?: string;
  noPadding?: boolean;
  hideFooter?: boolean;
  accentClass?: string;
}

/**
 * Strict physical A5 page container (148mm × 210mm, box-sizing: border-box, overflow: hidden).
 * All inner content lives inside a 10mm safe print margin.
 */
export const PageFrame: React.FC<PageFrameProps> = ({
  children,
  pageNumber,
  headerTitle,
  headerSubtitle,
  schoolName,
  noPadding = false,
  hideFooter = false,
  accentClass = 'bg-teal-700 text-white',
}) => {
  return (
    <div
      className="book-page-a5 relative bg-white text-slate-900 select-none overflow-hidden flex flex-col"
      style={{
        width: '148mm',
        height: '210mm',
        boxSizing: 'border-box',
        padding: noPadding ? 0 : '10mm',
      }}
    >
      {headerTitle && (
        <div
          className={`bw-header rounded-lg px-3 py-1.5 mb-2.5 flex items-center justify-between border border-teal-800/20 shrink-0 ${accentClass}`}
        >
          <div className="min-w-0">
            <h2 className="text-[11.5px] font-extrabold tracking-wide uppercase leading-tight truncate">
              {headerTitle}
            </h2>
            {headerSubtitle && (
              <p className="text-[8.5px] opacity-90 leading-tight truncate">{headerSubtitle}</p>
            )}
          </div>
          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-white/20 bw-badge shrink-0 ml-2">
            Ramadhan
          </span>
        </div>
      )}

      <div className="flex-1 min-h-0 flex flex-col overflow-hidden">{children}</div>

      {!hideFooter && (
        <div className="mt-2 pt-1.5 border-t border-slate-200 bw-border-black flex items-center justify-between text-[8px] text-slate-500 shrink-0">
          <span className="truncate max-w-[95mm] font-semibold">
            {schoolName || 'Buku Amaliyah Ramadhan SD'}
          </span>
          {pageNumber !== undefined && (
            <span className="font-bold text-slate-700">Halaman {pageNumber}</span>
          )}
        </div>
      )}
    </div>
  );
};
