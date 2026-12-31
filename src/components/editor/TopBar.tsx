import React, { useRef } from 'react';
import {
  BookOpen,
  Download,
  KeyRound,
  MoonStar,
  Palette,
  Printer,
  RotateCcw,
  Smartphone,
  Upload,
} from 'lucide-react';
import { ColorMode, GradePreset } from '../../types';

interface TopBarProps {
  gradePreset: GradePreset;
  colorMode: ColorMode;
  hasApiKey: boolean;
  canInstallPwa: boolean;
  onSelectPreset: (preset: GradePreset) => void;
  onToggleColorMode: (mode: ColorMode) => void;
  onOpenApiKeyModal: () => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  onResetDefault: () => void;
  onOpenPrintModal: () => void;
  onInstallPwa: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  gradePreset,
  colorMode,
  hasApiKey,
  canInstallPwa,
  onSelectPreset,
  onToggleColorMode,
  onOpenApiKeyModal,
  onExportJson,
  onImportJson,
  onResetDefault,
  onOpenPrintModal,
  onInstallPwa,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 px-3 py-2 flex flex-wrap items-center justify-between gap-2 shadow-sm">
      {/* Brand + Creator Credit */}
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-700 text-white flex items-center justify-center shadow-sm shrink-0">
          <MoonStar className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-sm sm:text-base font-black text-slate-900 tracking-tight truncate">
              Studio Buku Amaliyah Ramadhan SD
            </h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-teal-50 text-teal-800 border border-teal-200">
              Create by : Yoyisme
            </span>
          </div>
          <p className="text-[11px] text-slate-500 hidden md:block">
            Generator Buku Cetak A5, A4 & Booklet Lipat Tengah • 100% Client-Side & PWA
          </p>
        </div>
      </div>

      {/* Center Controls: Preset & Color Mode */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Preset Selector */}
        <div className="inline-flex items-center rounded-lg bg-slate-100 p-0.5 border border-slate-200">
          <button
            type="button"
            onClick={() => onSelectPreset('low')}
            className={`px-2.5 py-1 rounded-md text-xs font-bold transition ${
              gradePreset === 'low'
                ? 'bg-teal-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            title="Preset Kelas Rendah (Kelas 1–3 SD)"
          >
            <BookOpen className="w-3.5 h-3.5 inline mr-1 -mt-0.5" />
            Kls 1–3
          </button>
          <button
            type="button"
            onClick={() => onSelectPreset('high')}
            className={`px-2.5 py-1 rounded-md text-xs font-bold transition ${
              gradePreset === 'high'
                ? 'bg-teal-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            title="Preset Kelas Tinggi (Kelas 4–6 SD)"
          >
            Kls 4–6
          </button>
        </div>

        {/* Color vs B&W Mode */}
        <div className="inline-flex items-center rounded-lg bg-slate-100 p-0.5 border border-slate-200">
          <button
            type="button"
            onClick={() => onToggleColorMode('color')}
            className={`px-2.5 py-1 rounded-md text-xs font-bold transition ${
              colorMode === 'color'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Palette className="w-3.5 h-3.5 inline mr-1 -mt-0.5" />
            Full Color
          </button>
          <button
            type="button"
            onClick={() => onToggleColorMode('bw')}
            className={`px-2.5 py-1 rounded-md text-xs font-bold transition ${
              colorMode === 'bw'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Hemat Tinta B&W
          </button>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex flex-wrap items-center gap-1.5">
        {canInstallPwa && (
          <button
            type="button"
            onClick={onInstallPwa}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 transition"
            title="Install aplikasi sebagai PWA di perangkat Anda"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Install App</span>
          </button>
        )}

        <button
          type="button"
          onClick={onOpenApiKeyModal}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition ${
            hasApiKey
              ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
          }`}
          title="Pengaturan API Key AI (Opsional BYOK)"
        >
          <KeyRound className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{hasApiKey ? 'AI Aktif' : 'API Key'}</span>
          <span
            className={`w-2 h-2 rounded-full ${hasApiKey ? 'bg-emerald-500' : 'bg-slate-300'}`}
          />
        </button>

        <button
          type="button"
          onClick={onExportJson}
          className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition"
          title="Export konfigurasi ke JSON (tanpa API Key)"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">Export</span>
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition"
          title="Import konfigurasi JSON"
        >
          <Upload className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">Import</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onImportJson(file);
            e.target.value = '';
          }}
        />

        <button
          type="button"
          onClick={onResetDefault}
          className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-bold bg-white text-rose-600 border border-rose-200 hover:bg-rose-50 transition"
          title="Reset semua pengaturan ke default"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={onOpenPrintModal}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-extrabold bg-teal-700 text-white hover:bg-teal-800 shadow-sm transition"
        >
          <Printer className="w-4 h-4" />
          <span>Cetak / Simpan PDF</span>
        </button>
      </div>
    </header>
  );
};
