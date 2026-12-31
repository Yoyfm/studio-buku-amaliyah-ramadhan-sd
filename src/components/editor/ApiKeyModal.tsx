import React, { useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  ShieldCheck,
  Trash2,
  X,
  AlertCircle,
} from 'lucide-react';
import { testAiConnection } from '../../engine/aiGenerator';
import { AiProvider, AiSettings } from '../../types';

interface ApiKeyModalProps {
  isOpen: boolean;
  settings: AiSettings;
  onClose: () => void;
  onSave: (settings: AiSettings) => void;
  onClear: () => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({
  isOpen,
  settings,
  onClose,
  onSave,
  onClear,
}) => {
  const [draft, setDraft] = useState<AiSettings>(settings);
  const [showKey, setShowKey] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; message: string } | null>(null);

  if (!isOpen) return null;

  const handleProviderChange = (provider: AiProvider) => {
    setDraft((prev) => ({
      ...prev,
      provider,
      model: provider === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini',
      baseUrl: provider === 'gemini' ? '' : prev.baseUrl || 'https://api.openai.com/v1',
    }));
    setTestResult(null);
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    try {
      const reply = await testAiConnection(draft);
      setTestResult({ ok: true, message: `Terhubung! Balasan AI: "${reply}"` });
    } catch (err) {
      setTestResult({
        ok: false,
        message: err instanceof Error ? err.message : 'Gagal menguji koneksi API.',
      });
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="no-print fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-teal-700 to-emerald-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <KeyRound className="w-5 h-5" />
            <div>
              <h2 className="text-sm font-black">Pengaturan API Key AI (BYOK — Opsional)</h2>
              <p className="text-[11px] text-teal-100">
                Bantu buat ulang 30 misi kebaikan, kata cari-kata, & prompt komik otomatis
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

        {/* Body */}
        <div className="p-5 space-y-4">
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 flex items-start gap-2.5 text-xs text-emerald-900">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <strong>100% Opsional & Aman:</strong> Aplikasi tetap berfungsi penuh tanpa API Key
              dengan preset lokal. Jika Anda memasukkan API Key, kunci hanya disimpan di{' '}
              <code>localStorage</code> browser Anda dan <strong>tidak ikut ter-export</strong> saat
              membagikan file JSON template.
            </div>
          </div>

          {/* Provider */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              Provider AI
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleProviderChange('gemini')}
                className={`px-3 py-2 rounded-xl border text-xs font-bold text-left transition ${
                  draft.provider === 'gemini'
                    ? 'border-teal-600 bg-teal-50 text-teal-900'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div>Google Gemini API</div>
                <div className="text-[10px] font-normal opacity-80">Direkomendasikan (gratis tier)</div>
              </button>
              <button
                type="button"
                onClick={() => handleProviderChange('openai-compatible')}
                className={`px-3 py-2 rounded-xl border text-xs font-bold text-left transition ${
                  draft.provider === 'openai-compatible'
                    ? 'border-teal-600 bg-teal-50 text-teal-900'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div>OpenAI-Compatible</div>
                <div className="text-[10px] font-normal opacity-80">OpenAI / OpenRouter / Groq</div>
              </button>
            </div>
          </div>

          {/* API Key Input */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1">
              API Key ({draft.provider === 'gemini' ? 'Google AI Studio' : 'Bearer Token'})
            </label>
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={draft.apiKey}
                onChange={(e) => {
                  setDraft({ ...draft, apiKey: e.target.value });
                  setTestResult(null);
                }}
                placeholder={
                  draft.provider === 'gemini' ? 'AIzaSy...' : 'sk-...'
                }
                className="w-full rounded-xl border border-slate-300 pl-3 pr-10 py-2 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <button
                type="button"
                onClick={() => setShowKey((s) => !s)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800"
                title={showKey ? 'Sembunyikan Key' : 'Tampilkan Key'}
              >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Model & Optional Base URL */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1">
                Nama Model
              </label>
              <input
                type="text"
                value={draft.model}
                onChange={(e) => setDraft({ ...draft, model: e.target.value })}
                placeholder={draft.provider === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini'}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            {draft.provider === 'openai-compatible' && (
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">
                  Base URL Endpoint
                </label>
                <input
                  type="url"
                  value={draft.baseUrl}
                  onChange={(e) => setDraft({ ...draft, baseUrl: e.target.value })}
                  placeholder="https://api.openai.com/v1"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            )}
          </div>

          {/* Test Result */}
          {testResult && (
            <div
              className={`rounded-xl p-3 text-xs flex items-start gap-2 border ${
                testResult.ok
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : 'bg-rose-50 border-rose-300 text-rose-900'
              }`}
            >
              {testResult.ok ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              )}
              <span>{testResult.message}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleTest}
              disabled={testing || !draft.apiKey.trim()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-white border border-slate-300 text-slate-800 hover:bg-slate-100 disabled:opacity-50 transition"
            >
              {testing && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              Uji Koneksi
            </button>
            {settings.apiKey && (
              <button
                type="button"
                onClick={() => {
                  onClear();
                  setDraft({ ...draft, apiKey: '' });
                  setTestResult(null);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-rose-600 hover:bg-rose-50 transition"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Hapus Key
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-200 transition"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={() => {
                onSave(draft);
                onClose();
              }}
              className="px-4 py-1.5 rounded-lg text-xs font-extrabold bg-teal-700 text-white hover:bg-teal-800 transition"
            >
              Simpan Key
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
