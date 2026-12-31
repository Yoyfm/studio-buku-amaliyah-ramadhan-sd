import React, { useEffect, useMemo, useState } from 'react';
import { ApiKeyModal } from './components/editor/ApiKeyModal';
import { EditorSidebar } from './components/editor/EditorSidebar';
import { PrintGuideModal } from './components/editor/PrintGuideModal';
import { TopBar } from './components/editor/TopBar';
import { PreviewCanvas } from './components/preview/PreviewCanvas';
import { PrintContainer } from './components/preview/PrintContainer';
import { DEFAULT_MISSIONS_HIGH, DEFAULT_MISSIONS_LOW } from './data/missions';
import { createDefaultBookConfig, DEFAULT_AI_SETTINGS } from './data/presets';
import { WORD_SEARCH_HIGH, WORD_SEARCH_LOW } from './data/wordLists';
import { compileBookOutput } from './engine/pageBuilder';
import { AiSettings, BookConfig, ColorMode, GradePreset } from './types';

const CONFIG_STORAGE_KEY = 'ramadhan_studio_book_config_v3';
const AI_STORAGE_KEY = 'ramadhan_studio_api_key';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

function loadSavedConfig(): BookConfig {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return createDefaultBookConfig('low');
    const parsed = JSON.parse(raw) as Partial<BookConfig>;
    const base = createDefaultBookConfig(parsed.gradePreset || 'low');
    return {
      gradePreset: parsed.gradePreset || base.gradePreset,
      identity: { ...base.identity, ...(parsed.identity || {}) },
      modules:
        Array.isArray(parsed.modules) && parsed.modules.length > 0
          ? parsed.modules
          : base.modules,
      content: { ...base.content, ...(parsed.content || {}) },
      print: { ...base.print, ...(parsed.print || {}) },
    };
  } catch {
    return createDefaultBookConfig('low');
  }
}

function loadSavedAiSettings(): AiSettings {
  try {
    const raw = localStorage.getItem(AI_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_AI_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<AiSettings>;
    return { ...DEFAULT_AI_SETTINGS, ...parsed };
  } catch {
    return { ...DEFAULT_AI_SETTINGS };
  }
}

export const App: React.FC = () => {
  const [config, setConfig] = useState<BookConfig>(() => loadSavedConfig());
  const [aiSettings, setAiSettings] = useState<AiSettings>(() => loadSavedAiSettings());
  const [apiModalOpen, setApiModalOpen] = useState(false);
  const [printModalOpen, setPrintModalOpen] = useState(false);
  const [toast, setToast] = useState<string>('');
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  // Auto-save book config to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch {
      setToast('Peringatan: Penyimpanan lokal penuh. Coba hapus logo atau perpendek data.');
    }
  }, [config]);

  // Listen for PWA install prompt
  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  // Auto-hide toast notifications
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const compiled = useMemo(() => compileBookOutput(config), [config]);

  const handleSelectPreset = (preset: GradePreset) => {
    const isLow = preset === 'low';
    setConfig((prev) => ({
      ...prev,
      gradePreset: preset,
      modules: prev.modules.map((m) =>
        m.id === 'sermon-notes' ? { ...m, enabled: !isLow } : m
      ),
      identity: {
        ...prev.identity,
        bookSubtitle: isLow
          ? 'Panduan Ibadah & Misi Kebaikan Anak Hebat (Kelas 1–3)'
          : 'Jurnal Ibadah, Tadarus & Karakter Mulia (Kelas 4–6)',
        className: isLow ? 'Kelas II (Dua)' : 'Kelas V (Lima)',
      },
      content: {
        ...prev.content,
        missions: isLow ? [...DEFAULT_MISSIONS_LOW] : [...DEFAULT_MISSIONS_HIGH],
        wordSearchWords: isLow ? [...WORD_SEARCH_LOW] : [...WORD_SEARCH_HIGH],
        mazeDifficulty: isLow ? 'easy' : 'medium',
        sermonNightCount: 30,
        sermonDensity: 3,
        tadarusPageCount: isLow ? 1 : 2,
        comicPrompt: isLow
          ? 'Serunya Sahur Pertamaku Bersama Keluarga'
          : 'Kisah Berbagi Kebaikan di Bulan Ramadhan',
      },
    }));
    setToast(
      isLow
        ? 'Preset Kelas Rendah (1–3 SD) aktif! Catatan Ceramah dimatikan default (bisa diaktifkan di tab Halaman).'
        : 'Preset Kelas Tinggi (4–6 SD) aktif! Catatan Ceramah Tarawih 30 Malam diaktifkan.'
    );
  };

  const handleToggleColorMode = (mode: ColorMode) => {
    setConfig((prev) => ({
      ...prev,
      print: { ...prev.print, colorMode: mode },
    }));
  };

  const handleSaveAiSettings = (next: AiSettings) => {
    setAiSettings(next);
    try {
      localStorage.setItem(AI_STORAGE_KEY, JSON.stringify(next));
      setToast('Pengaturan API Key disimpan lokal di browser Anda.');
    } catch {
      setToast('Gagal menyimpan API Key ke localStorage.');
    }
  };

  const handleClearAiSettings = () => {
    const cleared = { ...DEFAULT_AI_SETTINGS };
    setAiSettings(cleared);
    localStorage.removeItem(AI_STORAGE_KEY);
    setToast('API Key telah dihapus dari perangkat ini.');
  };

  const handleExportJson = () => {
    // Strictly export ONLY BookConfig — API Key is NEVER included!
    const payload = {
      app: 'Studio Buku Amaliyah Ramadhan SD',
      credit: 'Create by : Yoyisme',
      exportedAt: new Date().toISOString(),
      config,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `buku-amaliyah-ramadhan-${config.gradePreset}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setToast('Konfigurasi JSON berhasil diunduh (API Key tidak ikut diekspor).');
  };

  const handleImportJson = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as { config?: BookConfig } | BookConfig;
        const imported: Partial<BookConfig> =
          'config' in parsed && parsed.config ? parsed.config : (parsed as Partial<BookConfig>);

        const base = createDefaultBookConfig(imported.gradePreset || 'low');
        setConfig({
          gradePreset: imported.gradePreset || base.gradePreset,
          identity: { ...base.identity, ...(imported.identity || {}) },
          modules:
            Array.isArray(imported.modules) && imported.modules.length > 0
              ? imported.modules
              : base.modules,
          content: { ...base.content, ...(imported.content || {}) },
          print: { ...base.print, ...(imported.print || {}) },
        });
        setToast('Konfigurasi JSON berhasil dimuat!');
      } catch {
        setToast('File JSON tidak valid atau rusak.');
      }
    };
    reader.readAsText(file);
  };

  const handleResetDefault = () => {
    const confirmed = window.confirm(
      'Reset seluruh isi buku, identitas sekolah, dan pengaturan cetak ke default? (API Key Anda tidak akan dihapus)'
    );
    if (!confirmed) return;
    const fresh = createDefaultBookConfig(config.gradePreset);
    setConfig(fresh);
    setToast('Konfigurasi buku direset ke bawaan.');
  };

  const handleConfirmPrint = async () => {
    // Font guard: ensure Arabic Amiri & Latin Nunito fonts are fully loaded before printing
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    setPrintModalOpen(false);
    // Small tick so modal unmounts cleanly before print dialog opens
    window.setTimeout(() => {
      window.print();
    }, 120);
  };

  const handleInstallPwa = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const result = await deferredPrompt.userChoice;
    if (result.outcome === 'accepted') {
      setToast('Aplikasi berhasil diinstal sebagai PWA!');
    }
    setDeferredPrompt(null);
  };

  return (
    <>
      <div className="no-print h-screen flex flex-col overflow-hidden bg-slate-100">
        <TopBar
          gradePreset={config.gradePreset}
          colorMode={config.print.colorMode}
          hasApiKey={Boolean(aiSettings.apiKey.trim())}
          canInstallPwa={Boolean(deferredPrompt)}
          onSelectPreset={handleSelectPreset}
          onToggleColorMode={handleToggleColorMode}
          onOpenApiKeyModal={() => setApiModalOpen(true)}
          onExportJson={handleExportJson}
          onImportJson={handleImportJson}
          onResetDefault={handleResetDefault}
          onOpenPrintModal={() => setPrintModalOpen(true)}
          onInstallPwa={() => void handleInstallPwa()}
        />

        {/* Split-Screen Studio Workspace */}
        <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
          <EditorSidebar
            config={config}
            aiSettings={aiSettings}
            compiled={compiled}
            onChange={setConfig}
            onOpenApiKeyModal={() => setApiModalOpen(true)}
          />
          <PreviewCanvas config={config} compiled={compiled} />
        </div>

        {/* Modals */}
        <ApiKeyModal
          isOpen={apiModalOpen}
          settings={aiSettings}
          onClose={() => setApiModalOpen(false)}
          onSave={handleSaveAiSettings}
          onClear={handleClearAiSettings}
        />

        <PrintGuideModal
          isOpen={printModalOpen}
          config={config}
          compiled={compiled}
          onClose={() => setPrintModalOpen(false)}
          onConfirmPrint={handleConfirmPrint}
        />

        {/* Toast Notification */}
        {toast && (
          <div className="fixed bottom-4 right-4 z-50 bg-slate-900 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xl border border-slate-700 max-w-sm">
            {toast}
          </div>
        )}
      </div>

      {/* Dedicated Print-Only Precision Container (direct child of #root, outside h-screen/overflow-hidden) */}
      <PrintContainer config={config} compiled={compiled} />
    </>
  );
};

export default App;
