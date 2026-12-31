import { AiSettings, GradePreset } from '../types';

async function callLlmText(settings: AiSettings, prompt: string): Promise<string> {
  const apiKey = settings.apiKey.trim();
  if (!apiKey) {
    throw new Error('API Key belum diisi. Buka Pengaturan API Key terlebih dahulu.');
  }

  if (settings.provider === 'gemini') {
    const model = settings.model.trim() || 'gemini-2.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    let response: Response;
    try {
      response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
          },
        }),
      });
    } catch {
      throw new Error('Gagal terhubung ke Gemini API. Periksa koneksi internet Anda.');
    }

    if (!response.ok) {
      const errBody = await response.text().catch(() => '');
      if (response.status === 400 || response.status === 401 || response.status === 403) {
        throw new Error('API Key Gemini tidak valid atau tidak memiliki izin akses model.');
      }
      if (response.status === 429) {
        throw new Error('Kuota API Gemini sedang habis (rate limit 429). Coba beberapa saat lagi.');
      }
      throw new Error(`Permintaan Gemini gagal (${response.status}): ${errBody.slice(0, 140)}`);
    }

    const json = (await response.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = json.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      throw new Error('Respon AI kosong. Coba ulangi permintaan.');
    }
    return text.trim();
  }

  // OpenAI-compatible endpoint
  const baseUrl = (settings.baseUrl.trim() || 'https://api.openai.com/v1').replace(/\/+$/, '');
  const model = settings.model.trim() || 'gpt-4o-mini';

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.7,
        messages: [
          {
            role: 'system',
            content:
              'Kamu adalah asisten pendidik guru SD Indonesia yang ramah anak, santun, dan selalu menjawab dalam Bahasa Indonesia yang baik dan sesuai usia siswa SD.',
          },
          { role: 'user', content: prompt },
        ],
      }),
    });
  } catch {
    throw new Error('Gagal terhubung ke endpoint API. Periksa URL endpoint dan koneksi internet.');
  }

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error('API Key tidak valid atau akses ditolak (401/403).');
    }
    if (response.status === 429) {
      throw new Error('Kuota API habis atau melebihi batas permintaan (429).');
    }
    throw new Error(`Permintaan API gagal dengan status ${response.status}.`);
  }

  const json = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const text = json.choices?.[0]?.message?.content;
  if (!text) {
    throw new Error('Respon AI kosong.');
  }
  return text.trim();
}

function extractJsonArray(raw: string): string[] {
  const cleaned = raw.replace(/```json\s*/gi, '').replace(/```/g, '').trim();
  const start = cleaned.indexOf('[');
  const end = cleaned.lastIndexOf(']');
  if (start === -1 || end === -1 || end <= start) {
    throw new Error('Format balasan AI tidak sesuai JSON array. Silakan coba lagi.');
  }
  const parsed: unknown = JSON.parse(cleaned.slice(start, end + 1));
  if (!Array.isArray(parsed)) {
    throw new Error('Balasan AI bukan array.');
  }
  return parsed.map((item) => String(item).trim()).filter(Boolean);
}

export async function testAiConnection(settings: AiSettings): Promise<string> {
  const reply = await callLlmText(
    settings,
    'Jawab singkat maksimal 6 kata dalam Bahasa Indonesia: "Koneksi AI Ramadhan berhasil!"'
  );
  return reply;
}

export async function generateMissionsWithAi(
  settings: AiSettings,
  gradePreset: GradePreset
): Promise<string[]> {
  const target =
    gradePreset === 'low'
      ? 'siswa SD Kelas Rendah (Kelas 1–3, usia 7–9 tahun)'
      : 'siswa SD Kelas Tinggi (Kelas 4–6, usia 10–12 tahun)';

  const prompt = `Buatkan tepat 30 misi kebaikan harian Ramadhan yang konkret, unik, berbeda tiap hari, ramah anak, mudah dilakukan di rumah/sekolah/masjid, dalam Bahasa Indonesia yang baik untuk ${target}.
Panjang tiap misi 6–14 kata saja agar muat di buku cetak A5.
Kembalikan HANYA JSON array berisi 30 string tanpa teks pembuka atau penutup. Contoh: ["Misi 1...", "Misi 2..."]`;

  const raw = await callLlmText(settings, prompt);
  const list = extractJsonArray(raw);
  if (list.length < 15) {
    throw new Error('AI menghasilkan kurang dari 30 misi. Silakan coba lagi.');
  }

  const result: string[] = [];
  for (let i = 0; i < 30; i++) {
    result.push(list[i % list.length]);
  }
  return result;
}

export async function generateWordSearchWordsWithAi(
  settings: AiSettings,
  gradePreset: GradePreset
): Promise<string[]> {
  const maxLen = gradePreset === 'low' ? 7 : 9;
  const count = gradePreset === 'low' ? 8 : 10;
  const target = gradePreset === 'low' ? 'SD Kelas 1–3' : 'SD Kelas 4–6';

  const prompt = `Buatkan tepat ${count} kata tunggal bertema Ramadhan & ibadah Islami yang mudah dikenali siswa ${target}.
Syarat WAJIB:
- Hanya huruf A-Z tanpa spasi, tanda hubung, atau apostrof.
- Panjang tiap kata minimal 4 huruf dan maksimal ${maxLen} huruf.
Kembalikan HANYA JSON array berisi ${count} string huruf kapital. Contoh: ["PUASA","SAHUR"]`;

  const raw = await callLlmText(settings, prompt);
  const words = extractJsonArray(raw)
    .map((w) => w.toUpperCase().replace(/[^A-Z]/g, ''))
    .filter((w) => w.length >= 4 && w.length <= maxLen);

  const unique = Array.from(new Set(words)).slice(0, count);
  if (unique.length < 5) {
    throw new Error('Kata yang dihasilkan AI terlalu sedikit. Silakan coba lagi.');
  }
  return unique;
}

export async function generateComicPromptWithAi(
  settings: AiSettings,
  gradePreset: GradePreset
): Promise<string> {
  const target = gradePreset === 'low' ? 'anak SD Kelas 1–3' : 'anak SD Kelas 4–6';
  const prompt = `Buatkan 1 judul prompt cerita komik 4 panel bertema Ramadhan yang seru, inspiratif, dan ramah untuk ${target} (maksimal 8 kata, Bahasa Indonesia). Jawab hanya judulnya saja tanpa tanda kutip.`;
  const raw = await callLlmText(settings, prompt);
  return raw.replace(/^["'“”]+|["'“”]+$/g, '').trim();
}
