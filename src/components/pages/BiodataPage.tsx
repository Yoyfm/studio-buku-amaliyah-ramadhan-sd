import React from 'react';
import { BookConfig } from '../../types';
import { PageFrame } from './PageFrame';
import { StarOutlineIcon } from './SvgIllustrations';

interface BiodataPageProps {
  config: BookConfig;
  pageNumber: number;
  studentName?: string;
}

export const BiodataPage: React.FC<BiodataPageProps> = ({ config, pageNumber, studentName }) => {
  const { identity } = config;

  const fields = [
    { label: 'Nama Lengkap', value: studentName || '' },
    { label: 'Nama Panggilan', value: '' },
    { label: 'Kelas / No. Absen', value: studentName ? identity.className : '' },
    { label: 'Nama Sekolah', value: identity.schoolName },
    { label: 'Tempat, Tgl Lahir', value: '' },
    { label: 'Alamat Rumah', value: '' },
    { label: 'Nama Orang Tua', value: '' },
    { label: 'Cita-Citaku', value: '' },
  ];

  return (
    <PageFrame
      pageNumber={pageNumber}
      headerTitle="Biodata & Target Ramadhanku"
      headerSubtitle={`Tahun ${identity.hijriYear} / ${identity.masehiYear}`}
      schoolName={identity.schoolName}
    >
      <div className="flex flex-col gap-3 flex-1 min-h-0">
        {/* Top Row: Photo Box + Welcome Bubble */}
        <div className="flex gap-3 items-stretch">
          <div className="w-[34mm] h-[42mm] rounded-xl border-2 border-dashed border-teal-500 bw-border-black bg-teal-50/40 bw-bg-white flex flex-col items-center justify-center text-center p-2 shrink-0">
            <span className="text-[9px] font-extrabold text-teal-800 bw-text-black leading-tight">
              Tempel Foto
            </span>
            <span className="text-[7.5px] text-slate-500 mt-1 leading-tight">
              atau gambar dirimu di sini! (3×4)
            </span>
          </div>

          <div className="flex-1 rounded-xl border border-amber-300 bg-amber-50/60 bw-bg-white bw-border-black p-2.5 flex flex-col justify-center">
            <p className="text-[10.5px] font-extrabold text-teal-800 bw-text-black">
              Assalamu’alaikum Warahmatullahi Wabarakatuh!
            </p>
            <p className="text-[8.8px] text-slate-700 mt-1 leading-relaxed">
              Selamat datang di bulan suci Ramadhan yang penuh berkah! Isi buku ini dengan jujur,
              semangat, dan gembira setiap hari. Jangan lupa minta paraf Ayah/Ibu ya!
            </p>
          </div>
        </div>

        {/* Biodata Form */}
        <div className="rounded-xl border border-slate-300 bw-border-black p-3 bg-white">
          <div className="text-[9.5px] font-extrabold uppercase tracking-wide text-teal-800 bw-text-black mb-2">
            Data Diri Siswa
          </div>
          <div className="space-y-2">
            {fields.map((f) => (
              <div key={f.label} className="flex items-end gap-1.5 text-[9.2px]">
                <span className="w-[31mm] font-bold text-slate-700 shrink-0">{f.label}</span>
                <span className="font-bold">:</span>
                <div className="flex-1 border-b border-dotted border-slate-400 pb-0.5 font-semibold text-slate-900 min-h-[14px]">
                  {f.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Target Hebatku */}
        <div className="flex-1 rounded-xl border-2 border-teal-500/70 bg-teal-50/40 bw-bg-white bw-border-black p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-1.5">
            <h3 className="text-[10.5px] font-extrabold text-teal-900 bw-text-black">
              3 Target Hebatku di Ramadhan Ini
            </h3>
            <span className="text-[7.5px] font-bold text-teal-700 bw-text-black">
              Warnai bintang jika tercapai!
            </span>
          </div>

          <div className="space-y-2.5 flex-1 flex flex-col justify-around">
            {[1, 2, 3].map((num) => (
              <div key={num} className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-teal-700 text-white bw-badge text-[9px] font-black flex items-center justify-center shrink-0">
                  {num}
                </div>
                <div className="flex-1 border-b border-dashed border-slate-400 h-5" />
                <StarOutlineIcon className="w-5 h-5 text-amber-500 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageFrame>
  );
};
