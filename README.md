# Studio Buku Amaliyah Ramadhan SD

**Create by : Yoyisme**

Aplikasi web **100% client-side + Progressive Web App (PWA)** untuk guru Sekolah Dasar di Indonesia guna menyusun, mengkustomisasi, dan mencetak **Buku Kegiatan Amaliyah Ramadhan** secara presisi (*WYSIWYG*).

## Fitur Utama
- **Preset Siap Pakai:** Kelas Rendah (1–3 SD) & Kelas Tinggi (4–6 SD).
- **Mode Warna & Hemat Tinta:** Saklar instan **Full Color** vs **Hemat Tinta (B&W Fotokopi)** dengan garis *line-art* tajam.
- **3 Format Cetak Presisi:**
  - A5 Tunggal (`148 × 210 mm`)
  - A4 Tunggal (`210 × 297 mm`, skala proporsional presisi)
  - **Booklet A5 di A4 Landscape (Lipat Tengah / Saddle-Stitch)** dengan imposisi otomatis & halaman pelengkap kelipatan 4.
- **Modular Builder:** Toggle aktif/nonaktif & atur urutan modul halaman (Sampul Depan & Sampul Belakang terkunci di awal dan akhir), termasuk **Catatan Ceramah Tarawih Tiap Malam (Malam ke-1 s.d. 30)** yang dapat diatur 3 malam/halaman (10 halaman) atau 2 malam/halaman (15 halaman lega).
- **Zona Ngabuburit Prosedural:** Generator Cari Kata (`wordSearchGenerator.ts`), Labirin Menuju Masjid berbasis DFS (`mazeGenerator.ts`), Komik 4 Panel, dan Halaman Mewarnai *line-art*.
- **Batch Mode Siswa:** Cetak Sampul (+ Biodata) massal atau Buku Utuh per siswa.
- **Opsional AI Assistant (BYOK):** Masukkan API Key Gemini atau OpenAI-compatible untuk membuat ulang 30 misi harian, daftar kata cari-kata, dan ide komik. Disimpan hanya di `localStorage` lokal & tidak pernah ikut ter-export ke file JSON.
- **PWA Offline-Ready:** Dapat diinstal di laptop/HP dan tetap berjalan mulus secara offline.

## Menjalankan & Build
```bash
npm install
npm run dev
npm run build
```

Hasil build statis berada di folder `dist/` dengan `base: './'`, siap langsung di-deploy ke **GitHub Pages**, **Cloudflare Pages**, atau **Netlify**.
