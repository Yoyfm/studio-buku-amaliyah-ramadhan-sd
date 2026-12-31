import React, { useState } from 'react';
import { BookOpen, CheckSquare, Loader2, Printer, X } from 'lucide-react';
import { BookConfig } from '../../types';
import { CompiledBookOutput } from '../../engine/pageBuilder';

interface PrintGuideModalProps {
  isOpen: boolean;
  config: BookConfig;
  compiled: CompiledBookOutput;
  onClose: () => void;
  onConfirmPrint: () => Promise<void>;
}

const FORMAT_LABELS = {
  a5: 'A5 Tunggal (148 × 210 mm)',
  a4: 'A4 Tunggal (210 × 297 mm)',
  booklet: 'Booklet A5 di Kertas A4 Landscape (Lipat Tengah)',
};

export const PrintGuideModal: React.FC<PrintGuideModalProps> = ({
  isOpen,
  config,
  compiled,
  onClose,
  onConfirmPrint,
}) => {
  const [preparing, setPreparing] = useState(false);

  if (!isOpen) return null;

  const isBooklet = config.print.format === 'booklet';

  const handlePrint = async () => {
    setPreparing(true);
    try {
      await onConfirmPrint();
    } finally {
      setPreparing(false);
    }
  };

  return (
    <div className="no-print fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden">
        <div className="px-5 py-4 bg-teal-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Printer className="w-5 h-5" />
            <div>
              <h2 className="text-sm font-black">Panduan Cetak / Simpan PDF Presisi</h2>
              <p className="text-[11px] text-teal-100">
                Pastikan pengaturan dialog print browser sesuai agar 0 halaman kosong
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/20 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-xs text-slate-700">
          {/* Summary Grid */}
          <div className="grid grid-cols-2 gap-2.5 bg-slate-50 rounded-xl p-3 border border-slate-200">
            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase">Format Kertas</div>
              <div className="font-extrabold text-slate-900 mt-0.5">
                {FORMAT_LABELS[config.print.format]}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase">Mode Warna</div>
              <div className="font-extrabold text-slate-900 mt-0.5">
                {config.print.colorMode === 'bw'
                  ? 'Hemat Tinta (B&W Fotokopi)'
                  : 'Full Color'}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase">Total Lembar Cetak</div>
              <div className="font-extrabold text-teal-800 mt-0.5">
                {isBooklet
                  ? `${compiled.printBookletSpreads.length} Sisi (${compiled.totalPhysicalSheets} Lembar A4 Bolak-Balik)`
                  : `${compiled.printSequentialPages.length} Halaman`}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase">Mode Siswa</div>
              <div className="font-extrabold text-slate-900 mt-0.5">
                {compiled.students.length === 0
                  ? '1 Buku Master (Tulis Tangan)'
                  : config.identity.batchPrintMode === 'cover-biodata'
                  ? `Batch ${compiled.students.length} Siswa (Sampul & Biodata)`
                  : `Batch ${compiled.students.length} Buku Utuh`}
              </div>
            </div>
          </div>

          {/* Checklist */}
          <div className="space-y-2">
            <div className="font-extrabold text-slate-900 flex items-center gap-1.5">
              <CheckSquare className="w-4 h-4 text-teal-700" />
              Pengaturan Wajib di Dialog Print Browser:
            </div>
            <ul className="space-y-1.5 pl-5 list-disc text-[11.5px] leading-relaxed">
              <li>
                <strong>Margins / Margin:</strong> Pilih <strong>None (Tidak Ada)</strong>.
              </li>
              <li>
                <strong>Scale / Skala:</strong> Pilih <strong>Default / 100%</strong>.
              </li>
              <li>
                <strong>Background Graphics:</strong> <strong>Centang / Aktifkan</strong> agar
                warna tema & kotak header tercetak sempurna.
              </li>
              <li>
                <strong>Headers and Footers:</strong> <strong>Matikan</strong> agar URL tanggal
                browser tidak ikut tercetak.
              </li>
            </ul>
          </div>

          {isBooklet && (
            <div className="rounded-xl bg-amber-50 border border-amber-300 p-3 space-y-1.5">
              <div className="font-extrabold text-amber-950 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-amber-700" />
                Panduan Cetak Booklet Lipat Tengah (Saddle-Stitch):
              </div>
              <p className="text-[11px] text-amber-900 leading-relaxed">
                1. Pilih orientasi <strong>Landscape</strong> pada kertas <strong>A4</strong>.
                <br />
                2. Aktifkan cetak 2 sisi (<em>Two-sided / Duplex</em>) → pilih{' '}
                <strong>Flip on Short Edge (Balik pada Sisi Pendek)</strong>.
                <br />
                3. Setelah selesai dicetak, tumpuk semua lembar rapi, lipat tepat di garis putus-putus
                tengah, lalu staples di bagian punggung lipatan!
              </p>
              {Math.ceil((compiled.masterPages.length + compiled.masterBookletPadding) / 4) > 12 && (
                <p className="text-[11px] font-bold text-rose-800 bg-rose-50 border border-rose-200 rounded-lg px-2.5 py-1.5 mt-1">
                  Catatan Ketebalan: Buku ini berjumlah{' '}
                  {Math.ceil((compiled.masterPages.length + compiled.masterBookletPadding) / 4)}{' '}
                  lembar A4 bolak-balik (&gt;12 lembar). Gunakan jilid spiral/lakban atau kurangi
                  halaman dengan mode 3 Hari/Hal agar lipatan tidak mekar.
                </p>
              )}
            </div>
          )}
        </div>

        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-200 transition"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={handlePrint}
            disabled={preparing}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-extrabold bg-teal-700 text-white hover:bg-teal-800 shadow-sm disabled:opacity-60 transition"
          >
            {preparing ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Printer className="w-4 h-4" />
            )}
            <span>{preparing ? 'Memuat Font Arab & Latin...' : 'Lanjut Cetak / Simpan PDF'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
