import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  BookMarked,
  FileText,
  ImagePlus,
  Layers,
  Loader2,
  Lock,
  Plus,
  Printer,
  RefreshCw,
  School,
  Sparkles,
  Trash2,
  Users,
} from 'lucide-react';
import {
  generateComicPromptWithAi,
  generateMissionsWithAi,
  generateWordSearchWordsWithAi,
} from '../../engine/aiGenerator';
import { compressCoverImage, compressLogoImage } from '../../engine/imageCompressor';
import {
  COVER_ILLUSTRATION_OPTIONS,
  CoverIllustrationRenderer,
} from '../pages/SvgIllustrations';
import { CompiledBookOutput } from '../../engine/pageBuilder';
import { generateWordSearch } from '../../engine/wordSearchGenerator';
import {
  AiSettings,
  BookConfig,
  CoverTheme,
  MazeDifficulty,
  PrintFormat,
} from '../../types';

type EditorTab = 'identity' | 'modules' | 'content' | 'print';

interface EditorSidebarProps {
  config: BookConfig;
  aiSettings: AiSettings;
  compiled: CompiledBookOutput;
  onChange: (updater: (prev: BookConfig) => BookConfig) => void;
  onOpenApiKeyModal: () => void;
}

export const EditorSidebar: React.FC<EditorSidebarProps> = ({
  config,
  aiSettings,
  compiled,
  onChange,
  onOpenApiKeyModal,
}) => {
  const [activeTab, setActiveTab] = useState<EditorTab>('identity');
  const [logoStatus, setLogoStatus] = useState<string>('');
  const [coverImgStatus, setCoverImgStatus] = useState<string>('');
  const [aiBusy, setAiBusy] = useState<string | null>(null);
  const [aiMessage, setAiMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const hasApiKey = Boolean(aiSettings.apiKey.trim());

  const wordSearchCheck = useMemo(
    () =>
      generateWordSearch(
        config.content.wordSearchWords,
        config.gradePreset,
        config.content.wordSearchSeed
      ),
    [config.content.wordSearchWords, config.gradePreset, config.content.wordSearchSeed]
  );

  const handleLogoUpload = async (file: File) => {
    setLogoStatus('Mengompresi logo...');
    try {
      const base64 = await compressLogoImage(file, 300);
      onChange((prev) => ({
        ...prev,
        identity: { ...prev.identity, logoBase64: base64 },
      }));
      const kb = Math.round((base64.length * 3) / 4 / 1024);
      setLogoStatus(`Logo tersimpan (${kb} KB — aman di localStorage)`);
    } catch (err) {
      setLogoStatus(err instanceof Error ? err.message : 'Gagal memuat logo.');
    }
  };

  const handleCoverImageUpload = async (file: File) => {
    setCoverImgStatus('Mengompresi gambar sampul...');
    try {
      const base64 = await compressCoverImage(file, 720);
      onChange((prev) => ({
        ...prev,
        print: {
          ...prev.print,
          coverIllustration: 'custom',
          customCoverImageBase64: base64,
        },
      }));
      const kb = Math.round((base64.length * 3) / 4 / 1024);
      setCoverImgStatus(`Gambar sampul tersimpan (${kb} KB — tajam untuk cetak A5/A4)`);
    } catch (err) {
      setCoverImgStatus(err instanceof Error ? err.message : 'Gagal memuat gambar sampul.');
    }
  };

  const moveModule = (index: number, direction: -1 | 1) => {
    onChange((prev) => {
      const next = [...prev.modules];
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= next.length) return prev;
      if (next[index].lockedPosition || next[targetIndex].lockedPosition) return prev;
      const temp = next[index];
      next[index] = next[targetIndex];
      next[targetIndex] = temp;
      return { ...prev, modules: next };
    });
  };

  const handleAiAction = async (kind: 'missions' | 'words' | 'comic') => {
    if (!hasApiKey) {
      onOpenApiKeyModal();
      return;
    }
    setAiBusy(kind);
    setAiMessage(null);
    try {
      if (kind === 'missions') {
        const missions = await generateMissionsWithAi(aiSettings, config.gradePreset);
        onChange((prev) => ({
          ...prev,
          content: { ...prev.content, missions },
        }));
        setAiMessage({ ok: true, text: '30 Misi Kebaikan Harian baru berhasil dibuat oleh AI!' });
      } else if (kind === 'words') {
        const words = await generateWordSearchWordsWithAi(aiSettings, config.gradePreset);
        onChange((prev) => ({
          ...prev,
          content: {
            ...prev.content,
            wordSearchWords: words,
            wordSearchSeed: prev.content.wordSearchSeed + 17,
          },
        }));
        setAiMessage({ ok: true, text: `${words.length} kata Islami baru berhasil dibuat AI!` });
      } else {
        const prompt = await generateComicPromptWithAi(aiSettings, config.gradePreset);
        onChange((prev) => ({
          ...prev,
          content: { ...prev.content, comicPrompt: prompt },
        }));
        setAiMessage({ ok: true, text: `Judul komik baru: "${prompt}"` });
      }
    } catch (err) {
      setAiMessage({
        ok: false,
        text: err instanceof Error ? err.message : 'Terjadi kesalahan saat memanggil AI.',
      });
    } finally {
      setAiBusy(null);
    }
  };

  const tabs: Array<{ id: EditorTab; label: string; icon: React.ReactNode }> = [
    { id: 'identity', label: 'Identitas', icon: <School className="w-3.5 h-3.5" /> },
    { id: 'modules', label: 'Halaman', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'content', label: 'Konten', icon: <FileText className="w-3.5 h-3.5" /> },
    { id: 'print', label: 'Cetak', icon: <Printer className="w-3.5 h-3.5" /> },
  ];

  return (
    <aside className="no-print w-full lg:w-[390px] xl:w-[420px] bg-white border-r border-slate-200 flex flex-col shrink-0 h-full overflow-hidden">
      {/* Tab Navigation */}
      <div className="grid grid-cols-4 border-b border-slate-200 bg-slate-50 p-1.5 gap-1 shrink-0">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`flex items-center justify-center gap-1 py-2 px-2 rounded-lg text-xs font-extrabold transition ${
              activeTab === t.id
                ? 'bg-teal-700 text-white shadow-sm'
                : 'text-slate-600 hover:bg-white hover:text-slate-900'
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* Scrollable Editor Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* TAB 1: IDENTITAS SEKOLAH & BATCH SISWA */}
        {activeTab === 'identity' && (
          <>
            <section className="space-y-3">
              <h2 className="text-xs font-black uppercase tracking-wider text-teal-800">
                Identitas Sekolah & Buku
              </h2>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Nama Sekolah
                </label>
                <input
                  type="text"
                  value={config.identity.schoolName}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      identity: { ...prev.identity, schoolName: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Alamat Sekolah
                </label>
                <input
                  type="text"
                  value={config.identity.schoolAddress}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      identity: { ...prev.identity, schoolAddress: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Judul Sampul Buku
                </label>
                <input
                  type="text"
                  value={config.identity.bookTitle}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      identity: { ...prev.identity, bookTitle: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Subjudul Buku
                </label>
                <input
                  type="text"
                  value={config.identity.bookSubtitle}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      identity: { ...prev.identity, bookSubtitle: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Tahun Hijriah
                  </label>
                  <input
                    type="text"
                    value={config.identity.hijriYear}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        identity: { ...prev.identity, hijriYear: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Tahun Masehi
                  </label>
                  <input
                    type="text"
                    value={config.identity.masehiYear}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        identity: { ...prev.identity, masehiYear: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Kelas Default
                  </label>
                  <input
                    type="text"
                    value={config.identity.className}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        identity: { ...prev.identity, className: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>

              {/* Logo Upload */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-slate-700">
                    Logo Sekolah (Auto-Compress ≤ 300px)
                  </span>
                  {config.identity.logoBase64 && (
                    <button
                      type="button"
                      onClick={() => {
                        onChange((prev) => ({
                          ...prev,
                          identity: { ...prev.identity, logoBase64: '' },
                        }));
                        setLogoStatus('');
                      }}
                      className="text-[10px] font-bold text-rose-600 hover:underline"
                    >
                      Hapus Logo
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {config.identity.logoBase64 ? (
                    <img
                      src={config.identity.logoBase64}
                      alt="Preview Logo"
                      className="w-12 h-12 rounded-lg object-contain bg-white border border-slate-200 p-1"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-white border border-dashed border-slate-300 flex items-center justify-center text-slate-400">
                      <ImagePlus className="w-5 h-5" />
                    </div>
                  )}
                  <label className="flex-1 cursor-pointer">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100">
                      <ImagePlus className="w-3.5 h-3.5" />
                      Pilih File Logo
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void handleLogoUpload(file);
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>
                {logoStatus && <p className="text-[10px] text-teal-700 font-semibold">{logoStatus}</p>}
              </div>

              {/* Principal & Teacher */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Kepala Sekolah
                  </label>
                  <input
                    type="text"
                    value={config.identity.principalName}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        identity: { ...prev.identity, principalName: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    NIP Kepala Sekolah
                  </label>
                  <input
                    type="text"
                    value={config.identity.principalNip}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        identity: { ...prev.identity, principalNip: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Wali Kelas / Guru PAI
                  </label>
                  <input
                    type="text"
                    value={config.identity.teacherName}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        identity: { ...prev.identity, teacherName: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    NIP Wali Kelas
                  </label>
                  <input
                    type="text"
                    value={config.identity.teacherNip}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        identity: { ...prev.identity, teacherNip: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={config.identity.showCreatorCreditOnBackCover}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      identity: {
                        ...prev.identity,
                        showCreatorCreditOnBackCover: e.target.checked,
                      },
                    }))
                  }
                  className="rounded border-slate-300 text-teal-700 focus:ring-teal-500"
                />
                <span>Tampilkan credit kecil “Create by : Yoyisme” di Sampul Belakang</span>
              </label>
            </section>

            {/* Batch Mode Section */}
            <section className="space-y-2.5 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-black uppercase tracking-wider text-teal-800 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  Daftar Nama Siswa (Batch Mode)
                </h2>
                {compiled.students.length > 0 && (
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-teal-100 text-teal-800">
                    {compiled.students.length} Siswa
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-500 leading-snug">
                Opsional: tempel 1 nama per baris untuk generate otomatis. Biarkan kosong jika
                siswa ingin menulis namanya sendiri dengan tangan.
              </p>
              <textarea
                rows={4}
                value={config.identity.studentBatchText}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    identity: { ...prev.identity, studentBatchText: e.target.value },
                  }))
                }
                placeholder={'Contoh:\nAhmad Fauzan\nAisyah Putri\nBudi Santoso'}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
              />

              {compiled.students.length > 0 && (
                <div className="space-y-2">
                  <div className="grid grid-cols-1 gap-1.5">
                    <label
                      className={`flex items-start gap-2 p-2.5 rounded-xl border cursor-pointer text-xs ${
                        config.identity.batchPrintMode === 'cover-biodata'
                          ? 'border-teal-600 bg-teal-50'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <input
                        type="radio"
                        name="batchMode"
                        checked={config.identity.batchPrintMode === 'cover-biodata'}
                        onChange={() =>
                          onChange((prev) => ({
                            ...prev,
                            identity: { ...prev.identity, batchPrintMode: 'cover-biodata' },
                          }))
                        }
                        className="mt-0.5 text-teal-700"
                      />
                      <div>
                        <div className="font-extrabold text-slate-900">
                          Hanya Sampul (+ Biodata) Massal — Ringan
                        </div>
                        <div className="text-[10.5px] text-slate-600">
                          Cocok jika isi buku difotokopi dari 1 master lalu cover dicetak per siswa.
                        </div>
                      </div>
                    </label>

                    <label
                      className={`flex items-start gap-2 p-2.5 rounded-xl border cursor-pointer text-xs ${
                        config.identity.batchPrintMode === 'full-book'
                          ? 'border-teal-600 bg-teal-50'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <input
                        type="radio"
                        name="batchMode"
                        checked={config.identity.batchPrintMode === 'full-book'}
                        onChange={() =>
                          onChange((prev) => ({
                            ...prev,
                            identity: { ...prev.identity, batchPrintMode: 'full-book' },
                          }))
                        }
                        className="mt-0.5 text-teal-700"
                      />
                      <div>
                        <div className="font-extrabold text-slate-900">
                          Buku Utuh per Siswa
                        </div>
                        <div className="text-[10.5px] text-slate-600">
                          Setiap siswa mendapat jilid lengkap (Booklet di-imposisi per siswa).
                        </div>
                      </div>
                    </label>
                  </div>

                  {config.identity.batchPrintMode === 'full-book' &&
                    compiled.students.length > 15 && (
                      <div className="rounded-xl bg-amber-50 border border-amber-300 p-2.5 flex items-start gap-2 text-[11px] text-amber-900">
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>
                          Peringatan performa: {compiled.students.length} buku utuh ={' '}
                          <strong>{compiled.printSequentialPages.length} halaman</strong>. Disarankan
                          cetak per 10–15 siswa atau pilih mode <em>Sampul Massal</em> agar browser
                          tetap lancar.
                        </span>
                      </div>
                    )}
                </div>
              )}
            </section>
          </>
        )}

        {/* TAB 2: SUSUNAN HALAMAN (MODULAR BUILDER) */}
        {activeTab === 'modules' && (
          <section className="space-y-3">
            <div className="rounded-xl bg-teal-50 border border-teal-200 p-3 text-xs space-y-1">
              <div className="flex items-center justify-between font-extrabold text-teal-900">
                <span>Total Halaman Buku Master:</span>
                <span className="text-sm">{compiled.masterPages.length} Halaman</span>
              </div>
              {config.print.format === 'booklet' ? (
                compiled.masterBookletPadding > 0 ? (
                  <p className="text-[11px] text-teal-800 leading-snug">
                    Mode Booklet aktif: otomatis disisipkan{' '}
                    <strong>{compiled.masterBookletPadding} halaman pelengkap</strong> (Catatan &
                    Gambar Bebas) sebelum Sampul Belakang agar genap{' '}
                    <strong>{compiled.masterPages.length + compiled.masterBookletPadding} halaman</strong>{' '}
                    (kelipatan 4).
                  </p>
                ) : (
                  <p className="text-[11px] text-emerald-800 font-semibold">
                    Pas kelipatan 4! Tidak perlu halaman tambahan untuk Booklet.
                  </p>
                )
              ) : (
                <p className="text-[11px] text-slate-600">
                  Sampul Depan & Sampul Belakang terkunci di awal dan akhir agar siap untuk Booklet.
                </p>
              )}
            </div>

            <div className="space-y-2">
              {config.modules.map((mod, idx) => {
                const isLocked = Boolean(mod.lockedPosition);
                const canMoveUp =
                  !isLocked && idx > 0 && !config.modules[idx - 1].lockedPosition;
                const canMoveDown =
                  !isLocked &&
                  idx < config.modules.length - 1 &&
                  !config.modules[idx + 1].lockedPosition;

                return (
                  <div
                    key={mod.id}
                    className={`rounded-xl border p-2.5 flex items-center justify-between gap-2 transition ${
                      mod.enabled
                        ? 'bg-white border-slate-200 shadow-2xs'
                        : 'bg-slate-50 border-slate-200 opacity-60'
                    }`}
                  >
                    <label className="flex items-start gap-2.5 flex-1 min-w-0 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={mod.enabled}
                        onChange={(e) =>
                          onChange((prev) => ({
                            ...prev,
                            modules: prev.modules.map((m) =>
                              m.id === mod.id ? { ...m, enabled: e.target.checked } : m
                            ),
                          }))
                        }
                        className="mt-1 rounded border-slate-300 text-teal-700 focus:ring-teal-500"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-extrabold text-slate-900 truncate">
                            {mod.label}
                          </span>
                          {isLocked && (
                            <span
                              className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[9px] font-bold"
                              title="Posisi dikunci untuk konsistensi Booklet"
                            >
                              <Lock className="w-2.5 h-2.5" />
                              {mod.lockedPosition === 'first' ? 'Awal' : 'Akhir'}
                            </span>
                          )}
                        </div>
                        <p className="text-[10.5px] text-slate-500 leading-tight mt-0.5">
                          {mod.description}
                        </p>
                      </div>
                    </label>

                    <div className="flex flex-col gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={!canMoveUp}
                        onClick={() => moveModule(idx, -1)}
                        className="p-1 rounded border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                        title="Geser Naik"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        disabled={!canMoveDown}
                        onClick={() => moveModule(idx, 1)}
                        className="p-1 rounded border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                        title="Geser Turun"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 3: EDITOR KONTEN (+ AI HELPER OPSIONAL) */}
        {activeTab === 'content' && (
          <div className="space-y-5">
            {aiMessage && (
              <div
                className={`rounded-xl p-2.5 text-xs border ${
                  aiMessage.ok
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                    : 'bg-rose-50 border-rose-300 text-rose-900'
                }`}
              >
                {aiMessage.text}
              </div>
            )}

            {/* Journal & Page Counts */}
            <section className="space-y-3">
              <h2 className="text-xs font-black uppercase tracking-wider text-teal-800">
                Pengaturan Jumlah & Kepadatan Halaman
              </h2>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Kepadatan Jurnal Ibadah 30 Hari
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        content: { ...prev.content, journalDensity: 2 },
                      }))
                    }
                    className={`p-2 rounded-xl border text-left text-xs transition ${
                      config.content.journalDensity === 2
                        ? 'border-teal-600 bg-teal-50 text-teal-900'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    <div className="font-extrabold">2 Hari / Hal (Lega)</div>
                    <div className="text-[10px] opacity-80">15 halaman • Nyaman untuk SD</div>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        content: { ...prev.content, journalDensity: 3 },
                      }))
                    }
                    className={`p-2 rounded-xl border text-left text-xs transition ${
                      config.content.journalDensity === 3
                        ? 'border-teal-600 bg-teal-50 text-teal-900'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    <div className="font-extrabold">3 Hari / Hal (Ringkas)</div>
                    <div className="text-[10px] opacity-80">10 halaman • Hemat kertas</div>
                  </button>
                </div>
              </div>

              {/* Catatan Ceramah Tarawih Tiap Malam */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-slate-800">
                    Catatan Ceramah Tarawih Tiap Malam
                  </span>
                  <span className="text-[10px] font-bold text-teal-800 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-full">
                    {Math.ceil(config.content.sermonNightCount / config.content.sermonDensity)} Hal
                  </span>
                </div>

                <div>
                  <label className="block text-[10.5px] font-bold text-slate-600 mb-1">
                    Jumlah Malam Tarawih (Malam ke-1 s.d. ke-N)
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[10, 20, 30].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() =>
                          onChange((prev) => ({
                            ...prev,
                            content: { ...prev.content, sermonNightCount: n },
                          }))
                        }
                        className={`px-2.5 py-1 rounded-lg text-xs font-extrabold border transition ${
                          config.content.sermonNightCount === n
                            ? 'bg-teal-700 text-white border-teal-700'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {n} Malam
                      </button>
                    ))}
                    <input
                      type="number"
                      min={2}
                      max={30}
                      value={config.content.sermonNightCount}
                      onChange={(e) =>
                        onChange((prev) => ({
                          ...prev,
                          content: {
                            ...prev.content,
                            sermonNightCount: Math.max(
                              2,
                              Math.min(30, Number(e.target.value) || 30)
                            ),
                          },
                        }))
                      }
                      className="w-16 rounded-lg border border-slate-300 px-2 py-1 text-xs bg-white text-center font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        content: { ...prev.content, sermonDensity: 3 },
                      }))
                    }
                    className={`p-2 rounded-lg border text-left text-[11px] transition ${
                      config.content.sermonDensity === 3
                        ? 'border-teal-600 bg-teal-50 text-teal-900'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    <div className="font-extrabold">3 Malam / Hal</div>
                    <div className="text-[9.5px] opacity-80">30 malam = 10 hal</div>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        content: { ...prev.content, sermonDensity: 2 },
                      }))
                    }
                    className={`p-2 rounded-lg border text-left text-[11px] transition ${
                      config.content.sermonDensity === 2
                        ? 'border-teal-600 bg-teal-50 text-teal-900'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    <div className="font-extrabold">2 Malam / Hal (Lega)</div>
                    <div className="text-[9.5px] opacity-80">30 malam = 15 hal</div>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Halaman Jurnal Tadarus
                </label>
                <input
                  type="number"
                  min={1}
                  max={6}
                  value={config.content.tadarusPageCount}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      content: {
                        ...prev.content,
                        tadarusPageCount: Math.max(1, Math.min(6, Number(e.target.value) || 1)),
                      },
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                />
              </div>
            </section>

            {/* Zona Ngabuburit Controls */}
            <section className="space-y-3 pt-4 border-t border-slate-200">
              <h2 className="text-xs font-black uppercase tracking-wider text-teal-800">
                Zona Ngabuburit (Cari Kata, Labirin & Komik)
              </h2>

              {/* Word Search */}
              <div className="rounded-xl border border-slate-200 p-3 space-y-2 bg-slate-50/70">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold text-slate-800">
                    Kata Cari-Kata (1 kata/baris, maks {config.gradePreset === 'low' ? '8' : '10'}{' '}
                    huruf)
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => void handleAiAction('words')}
                      disabled={aiBusy !== null}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 disabled:opacity-50"
                      title={hasApiKey ? 'Buat daftar kata Islami dengan AI' : 'Atur API Key AI dulu'}
                    >
                      {aiBusy === 'words' ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Sparkles className="w-3 h-3" />
                      )}
                      AI
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          content: {
                            ...prev.content,
                            wordSearchSeed: prev.content.wordSearchSeed + 1,
                          },
                        }))
                      }
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-extrabold bg-teal-700 text-white hover:bg-teal-800"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Acak Grid
                    </button>
                  </div>
                </div>
                <textarea
                  rows={3}
                  value={config.content.wordSearchWords.join('\n')}
                  onChange={(e) => {
                    const words = e.target.value
                      .split(/\r?\n/)
                      .map((w) => w.trim())
                      .filter(Boolean);
                    onChange((prev) => ({
                      ...prev,
                      content: { ...prev.content, wordSearchWords: words },
                    }));
                  }}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-mono uppercase bg-white"
                />
                {wordSearchCheck.skippedWords.length > 0 && (
                  <p className="text-[10px] text-amber-800 bg-amber-50 border border-amber-200 rounded px-2 py-1">
                    Kata dilewati (terlalu panjang/penuh): {wordSearchCheck.skippedWords.join(', ')}
                  </p>
                )}
              </div>

              {/* Maze */}
              <div className="rounded-xl border border-slate-200 p-3 space-y-2 bg-slate-50/70">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-slate-800">
                    Labirin Menuju Masjid
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        content: { ...prev.content, mazeSeed: prev.content.mazeSeed + 1 },
                      }))
                    }
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-extrabold bg-teal-700 text-white hover:bg-teal-800"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Acak Labirin
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'easy', label: 'Mudah' },
                      { id: 'medium', label: 'Sedang' },
                      { id: 'hard', label: 'Sulit' },
                    ] as Array<{ id: MazeDifficulty; label: string }>
                  ).map((lvl) => (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          content: { ...prev.content, mazeDifficulty: lvl.id },
                        }))
                      }
                      className={`py-1.5 rounded-lg text-xs font-bold border ${
                        config.content.mazeDifficulty === lvl.id
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-white text-slate-700 border-slate-300'
                      }`}
                    >
                      {lvl.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Comic Prompt & Back Cover Quote */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-bold text-slate-700">
                    Prompt Komik 4 Panel
                  </label>
                  <button
                    type="button"
                    onClick={() => void handleAiAction('comic')}
                    disabled={aiBusy !== null}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
                  >
                    {aiBusy === 'comic' ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <Sparkles className="w-3 h-3" />
                    )}
                    Ide AI
                  </button>
                </div>
                <input
                  type="text"
                  value={config.content.comicPrompt}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      content: { ...prev.content, comicPrompt: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                />

                <label className="block text-[11px] font-bold text-slate-700 pt-1">
                  Kutipan Sampul Belakang
                </label>
                <textarea
                  rows={2}
                  value={config.content.backCoverQuote}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      content: { ...prev.content, backCoverQuote: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                />
              </div>
            </section>

            {/* 30 Daily Missions Editor */}
            <section className="space-y-2.5 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xs font-black uppercase tracking-wider text-teal-800">
                  30 Misi Kebaikan Harian
                </h2>
                <button
                  type="button"
                  onClick={() => void handleAiAction('missions')}
                  disabled={aiBusy !== null}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10.5px] font-extrabold bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50"
                  title={hasApiKey ? 'Buat ulang 30 misi unik dengan AI' : 'Atur API Key AI dulu'}
                >
                  {aiBusy === 'missions' ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Sparkles className="w-3 h-3" />
                  )}
                  Buat Ulang AI
                </button>
              </div>
              <div className="max-h-60 overflow-y-auto space-y-1.5 pr-1">
                {config.content.missions.map((mission, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <span className="w-6 text-center text-[10px] font-black text-teal-800 bg-teal-50 border border-teal-200 rounded py-1 shrink-0">
                      {idx + 1}
                    </span>
                    <input
                      type="text"
                      value={mission}
                      onChange={(e) => {
                        const val = e.target.value;
                        onChange((prev) => {
                          const next = [...prev.content.missions];
                          next[idx] = val;
                          return { ...prev, content: { ...prev.content, missions: next } };
                        });
                      }}
                      className="flex-1 rounded-lg border border-slate-300 px-2.5 py-1 text-[11.5px]"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Prayers Editor */}
            <section className="space-y-2.5 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-black uppercase tracking-wider text-teal-800">
                  Daftar Doa & Niat ({config.content.prayers.length})
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    onChange((prev) => ({
                      ...prev,
                      content: {
                        ...prev.content,
                        prayers: [
                          ...prev.content.prayers,
                          {
                            id: `doa-${Date.now()}`,
                            title: 'Doa Tambahan',
                            arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً',
                            transliteration: 'Rabbana atina fid-dunya hasanah...',
                            translation: 'Ya Tuhan kami, berilah kami kebaikan di dunia...',
                          },
                        ],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10.5px] font-bold bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-100"
                >
                  <Plus className="w-3 h-3" />
                  Tambah Doa
                </button>
              </div>

              <div className="space-y-2.5">
                {config.content.prayers.map((prayer, idx) => (
                  <div
                    key={prayer.id}
                    className="rounded-xl border border-slate-200 p-2.5 space-y-1.5 bg-slate-50/70"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={prayer.title}
                        onChange={(e) => {
                          const val = e.target.value;
                          onChange((prev) => {
                            const next = [...prev.content.prayers];
                            next[idx] = { ...next[idx], title: val };
                            return { ...prev, content: { ...prev.content, prayers: next } };
                          });
                        }}
                        className="flex-1 rounded border border-slate-300 px-2 py-1 text-xs font-bold bg-white"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          onChange((prev) => ({
                            ...prev,
                            content: {
                              ...prev.content,
                              prayers: prev.content.prayers.filter((_, i) => i !== idx),
                            },
                          }))
                        }
                        className="p-1 text-rose-600 hover:bg-rose-50 rounded"
                        title="Hapus Doa"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      dir="rtl"
                      lang="ar"
                      value={prayer.arabic}
                      onChange={(e) => {
                        const val = e.target.value;
                        onChange((prev) => {
                          const next = [...prev.content.prayers];
                          next[idx] = { ...next[idx], arabic: val };
                          return { ...prev, content: { ...prev.content, prayers: next } };
                        });
                      }}
                      className="w-full rounded border border-slate-300 px-2 py-1 font-arabic text-sm bg-white"
                      style={{ lineHeight: 2 }}
                    />
                    <input
                      type="text"
                      value={prayer.transliteration}
                      onChange={(e) => {
                        const val = e.target.value;
                        onChange((prev) => {
                          const next = [...prev.content.prayers];
                          next[idx] = { ...next[idx], transliteration: val };
                          return { ...prev, content: { ...prev.content, prayers: next } };
                        });
                      }}
                      placeholder="Transliterasi Latin"
                      className="w-full rounded border border-slate-300 px-2 py-1 text-[11px] italic bg-white"
                    />
                    <input
                      type="text"
                      value={prayer.translation}
                      onChange={(e) => {
                        const val = e.target.value;
                        onChange((prev) => {
                          const next = [...prev.content.prayers];
                          next[idx] = { ...next[idx], translation: val };
                          return { ...prev, content: { ...prev.content, prayers: next } };
                        });
                      }}
                      placeholder="Arti Bahasa Indonesia"
                      className="w-full rounded border border-slate-300 px-2 py-1 text-[11px] bg-white"
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAB 4: PENGATURAN CETAK & TEMA */}
        {activeTab === 'print' && (
          <div className="space-y-5">
            <section className="space-y-2.5">
              <h2 className="text-xs font-black uppercase tracking-wider text-teal-800">
                Format Kertas & Imposisi Cetak
              </h2>
              {(
                [
                  {
                    id: 'a5',
                    title: 'A5 Tunggal (148 × 210 mm)',
                    desc: '1 halaman per lembar kertas A5. Ideal untuk jilid spiral atau cetak langsung A5.',
                  },
                  {
                    id: 'a4',
                    title: 'A4 Tunggal (210 × 297 mm)',
                    desc: 'Skala proporsional presisi ke ukuran A4 besar — tulisan anak SD makin lega!',
                  },
                  {
                    id: 'booklet',
                    title: 'Booklet A5 di A4 Landscape (Lipat Tengah)',
                    desc: 'Imposisi otomatis bolak-balik (saddle-stitch) kelipatan 4. Tinggal lipat & staples tengah!',
                  },
                ] as Array<{ id: PrintFormat; title: string; desc: string }>
              ).map((fmt) => (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() =>
                    onChange((prev) => ({
                      ...prev,
                      print: { ...prev.print, format: fmt.id },
                    }))
                  }
                  className={`w-full text-left p-3 rounded-xl border-2 transition ${
                    config.print.format === fmt.id
                      ? 'border-teal-700 bg-teal-50/80'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                    <BookMarked className="w-3.5 h-3.5 text-teal-700" />
                    {fmt.title}
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">{fmt.desc}</p>
                </button>
              ))}

              {config.print.format === 'booklet' && (
                <div className="space-y-2 pt-1">
                  <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={config.print.showFoldLine}
                      onChange={(e) =>
                        onChange((prev) => ({
                          ...prev,
                          print: { ...prev.print, showFoldLine: e.target.checked },
                        }))
                      }
                      className="rounded border-slate-300 text-teal-700"
                    />
                    <span>Tampilkan garis putus-putus tipis di sumbu lipatan tengah</span>
                  </label>

                  {(() => {
                    const sheets = Math.ceil(
                      (compiled.masterPages.length + compiled.masterBookletPadding) / 4
                    );
                    if (sheets > 12) {
                      return (
                        <div className="rounded-xl bg-amber-50 border border-amber-300 p-2.5 flex items-start gap-2 text-[11px] text-amber-900">
                          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <span>
                            <strong>Ketebalan Booklet ({sheets} lembar A4):</strong> Melebihi batas
                            nyaman staples tengah (12 lembar). Disarankan aktifkan mode ringkas (3
                            Hari/Hal atau 3 Malam/Hal) atau gunakan jilid spiral/lakban.
                          </span>
                        </div>
                      );
                    }
                    if (sheets > 10) {
                      return (
                        <div className="rounded-xl bg-sky-50 border border-sky-200 p-2.5 text-[11px] text-sky-900">
                          <strong>Info Jilid ({sheets} lembar A4):</strong> Masih aman untuk lipat
                          tengah; gunakan kertas HVS 70 gsm & staples panjang agar lipatan rapi.
                        </div>
                      );
                    }
                    return (
                      <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 text-[11px] text-emerald-900">
                        <strong>Ketebalan Ideal ({sheets} lembar A4 bolak-balik):</strong> Sangat
                        nyaman dilipat tengah dan distaples rapi!
                      </div>
                    );
                  })()}
                </div>
              )}
            </section>

            {/* Cover Themes */}
            <section className="space-y-2.5 pt-4 border-t border-slate-200">
              <h2 className="text-xs font-black uppercase tracking-wider text-teal-800">
                Pilihan Tema Sampul (SVG)
              </h2>
              <div className="grid grid-cols-1 gap-2">
                {(
                  [
                    {
                      id: 'masjid-ceria',
                      name: 'Masjid Ceria',
                      desc: 'Nuansa hijau toska & kuning hangat ramah anak SD',
                      swatch: 'from-teal-500 to-amber-300',
                    },
                    {
                      id: 'lentera-malam',
                      name: 'Lentera Malam',
                      desc: 'Langit malam biru indigo elegan dengan lentera keemasan',
                      swatch: 'from-indigo-950 to-amber-400',
                    },
                    {
                      id: 'minimalis-modern',
                      name: 'Minimalis Modern',
                      desc: 'Bersih, rapi, hemat tinta & elegan untuk cetak harian',
                      swatch: 'from-slate-800 to-slate-200',
                    },
                  ] as Array<{ id: CoverTheme; name: string; desc: string; swatch: string }>
                ).map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        print: { ...prev.print, coverTheme: theme.id },
                      }))
                    }
                    className={`flex items-center gap-3 p-2.5 rounded-xl border-2 text-left transition ${
                      config.print.coverTheme === theme.id
                        ? 'border-teal-700 bg-teal-50'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-lg bg-gradient-to-br ${theme.swatch} border border-slate-300 shrink-0`}
                    />
                    <div>
                      <div className="text-xs font-extrabold text-slate-900">{theme.name}</div>
                      <div className="text-[10.5px] text-slate-600">{theme.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Cover Center Illustration Picker + Custom Upload */}
            <section className="space-y-3 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-black uppercase tracking-wider text-teal-800">
                  Gambar Ilustrasi Sampul
                </h2>
                <span className="text-[10px] font-bold text-slate-500">
                  6 Pilihan + Upload File
                </span>
              </div>

              {/* 6 Curated Child-Friendly Vector Illustrations */}
              <div className="grid grid-cols-2 gap-2">
                {COVER_ILLUSTRATION_OPTIONS.map((opt) => {
                  const active = (config.print.coverIllustration || 'masjid-ceria') === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          print: { ...prev.print, coverIllustration: opt.id },
                        }))
                      }
                      className={`rounded-xl border-2 p-2 text-left transition flex flex-col gap-1.5 ${
                        active
                          ? 'border-teal-700 bg-teal-50/80 shadow-2xs'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="w-full h-16 rounded-lg bg-slate-50 border border-slate-200/80 p-1 flex items-center justify-center overflow-hidden">
                        <CoverIllustrationRenderer
                          illustrationId={opt.id}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <div className="text-[11px] font-extrabold text-slate-900 leading-tight">
                          {opt.name}
                        </div>
                        <div className="text-[9.5px] text-slate-500 leading-tight mt-0.5">
                          {opt.desc}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Upload Custom Cover Illustration File */}
              <div
                className={`rounded-xl border-2 p-3 space-y-2 transition ${
                  config.print.coverIllustration === 'custom' && config.print.customCoverImageBase64
                    ? 'border-teal-700 bg-teal-50/60'
                    : 'border-dashed border-slate-300 bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold text-slate-800">
                    Upload Gambar / File Sendiri
                  </span>
                  {config.print.customCoverImageBase64 && (
                    <button
                      type="button"
                      onClick={() => {
                        onChange((prev) => ({
                          ...prev,
                          print: {
                            ...prev.print,
                            coverIllustration: 'masjid-ceria',
                            customCoverImageBase64: '',
                          },
                        }));
                        setCoverImgStatus('');
                      }}
                      className="text-[10px] font-bold text-rose-600 hover:underline"
                    >
                      Hapus Gambar
                    </button>
                  )}
                </div>

                <p className="text-[10px] text-slate-500 leading-snug">
                  Ganti ilustrasi tengah sampul dengan gambar PNG, JPG, WebP, atau SVG milik Anda
                  (otomatis dikompres agar tajam saat dicetak & ringan di browser).
                </p>

                <div className="flex items-center gap-3">
                  {config.print.customCoverImageBase64 ? (
                    <button
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          print: { ...prev.print, coverIllustration: 'custom' },
                        }))
                      }
                      className="w-16 h-12 rounded-lg bg-white border border-teal-400 p-0.5 overflow-hidden shrink-0"
                      title="Klik untuk memakai gambar upload ini"
                    >
                      <img
                        src={config.print.customCoverImageBase64}
                        alt="Preview Sampul Kustom"
                        className="w-full h-full object-contain"
                      />
                    </button>
                  ) : (
                    <div className="w-16 h-12 rounded-lg bg-white border border-dashed border-slate-300 flex items-center justify-center text-slate-400 shrink-0">
                      <ImagePlus className="w-5 h-5" />
                    </div>
                  )}

                  <label className="flex-1 cursor-pointer">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold text-slate-800 hover:bg-slate-100 transition">
                      <ImagePlus className="w-3.5 h-3.5 text-teal-700" />
                      {config.print.customCoverImageBase64
                        ? 'Ganti File Gambar'
                        : 'Pilih File Gambar'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void handleCoverImageUpload(file);
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>

                {coverImgStatus && (
                  <p className="text-[10px] font-semibold text-teal-800">{coverImgStatus}</p>
                )}
              </div>
            </section>
          </div>
        )}
      </div>

      {/* Sidebar Bottom Status */}
      <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 text-[10.5px] text-slate-500 flex items-center justify-between shrink-0">
        <span>Auto-save aktif di browser</span>
        <span className="font-bold text-teal-800">Create by : Yoyisme</span>
      </div>
    </aside>
  );
};
