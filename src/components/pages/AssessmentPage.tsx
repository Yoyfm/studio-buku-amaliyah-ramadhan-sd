import React from 'react';
import { BookConfig } from '../../types';
import { PageFrame } from './PageFrame';

interface AssessmentPageProps {
  config: BookConfig;
  pageNumber: number;
}

const RUBRIC_ROWS = [
  'Keaktifan Ibadah Shalat & Puasa',
  'Kelengkapan Jurnal Harian (30 Hari)',
  'Pelaksanaan Misi Kebaikan Harian',
  'Tadarus Al-Qur’an & Hafalan Surat',
  'Kerapian, Kejujuran & Kreativitas Buku',
];

export const AssessmentPage: React.FC<AssessmentPageProps> = ({ config, pageNumber }) => {
  const { identity } = config;

  return (
    <PageFrame
      pageNumber={pageNumber}
      headerTitle="Rubrik Penilaian Guru & Pesan Orang Tua"
      headerSubtitle="Evaluasi capaian kegiatan Amaliyah Ramadhan siswa"
      schoolName={identity.schoolName}
    >
      <div className="flex-1 min-h-0 flex flex-col justify-between gap-2.5">
        {/* Grading Rubric Table */}
        <div>
          <div className="text-[9px] font-extrabold text-teal-900 bw-text-black uppercase mb-1">
            A. Rekap Penilaian Guru
          </div>
          <div className="rounded-xl border border-slate-400 bw-border-black overflow-hidden">
            <table className="w-full border-collapse text-[8px]">
              <thead>
                <tr className="bg-teal-100/80 bw-bg-white text-teal-950 bw-text-black font-extrabold">
                  <th className="border-b border-r border-slate-400 py-1.5 px-1.5 text-left">
                    Aspek Penilaian
                  </th>
                  <th className="border-b border-r border-slate-400 py-1.5 px-1 w-[13mm] text-center">
                    Sangat Baik
                  </th>
                  <th className="border-b border-r border-slate-400 py-1.5 px-1 w-[12mm] text-center">
                    Baik
                  </th>
                  <th className="border-b border-r border-slate-400 py-1.5 px-1 w-[12mm] text-center">
                    Cukup
                  </th>
                  <th className="border-b border-slate-400 py-1.5 px-1 w-[15mm] text-center">
                    Nilai
                  </th>
                </tr>
              </thead>
              <tbody>
                {RUBRIC_ROWS.map((row) => (
                  <tr key={row} className="even:bg-slate-50/50 bw-bg-white">
                    <td className="border-b border-r border-slate-300 py-1.5 px-1.5 font-semibold text-slate-800">
                      {row}
                    </td>
                    <td className="border-b border-r border-slate-300 py-1.5 text-center">[ ]</td>
                    <td className="border-b border-r border-slate-300 py-1.5 text-center">[ ]</td>
                    <td className="border-b border-r border-slate-300 py-1.5 text-center">[ ]</td>
                    <td className="border-b border-slate-300 py-1.5 text-center" />
                  </tr>
                ))}
                <tr className="bg-amber-50/60 bw-bg-white font-extrabold">
                  <td
                    colSpan={4}
                    className="border-r border-slate-300 py-1.5 px-1.5 text-right text-teal-950 bw-text-black"
                  >
                    Predikat / Nilai Akhir Ramadhan :
                  </td>
                  <td className="py-1.5 text-center" />
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Parent Notes Box */}
        <div className="rounded-xl border border-amber-400 bg-amber-50/40 bw-bg-white bw-border-black p-2.5 flex-1 flex flex-col justify-between min-h-0">
          <div className="text-[9px] font-extrabold text-teal-900 bw-text-black uppercase">
            B. Pesan & Apresiasi Orang Tua / Wali Murid
          </div>
          <div className="space-y-4 my-2">
            <div className="border-b border-dashed border-slate-400" />
            <div className="border-b border-dashed border-slate-400" />
            <div className="border-b border-dashed border-slate-400" />
          </div>
          <div className="flex justify-end text-[8px] text-slate-700 font-semibold">
            Orang Tua / Wali Murid : ( .............................................. )
          </div>
        </div>

        {/* Signature Block: Teacher & Principal */}
        <div className="rounded-xl border border-slate-300 bw-border-black p-2.5 bg-white">
          <div className="text-right text-[8px] text-slate-600 mb-2">
            .........................................., Syawal {identity.hijriYear} / {identity.masehiYear}
          </div>
          <div className="grid grid-cols-2 gap-4 text-[8.2px] text-center">
            <div className="flex flex-col justify-between">
              <div>
                <div className="text-slate-600">Mengetahui,</div>
                <div className="font-bold text-slate-900">Kepala Sekolah</div>
              </div>
              <div className="h-11" />
              <div>
                <div className="font-extrabold underline text-slate-900">
                  {identity.principalName || '........................................'}
                </div>
                {identity.principalNip && (
                  <div className="text-[7.2px] text-slate-600">NIP. {identity.principalNip}</div>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <div className="text-slate-600">Diperiksa oleh,</div>
                <div className="font-bold text-slate-900">Wali Kelas / Guru PAI</div>
              </div>
              <div className="h-11" />
              <div>
                <div className="font-extrabold underline text-slate-900">
                  {identity.teacherName || '........................................'}
                </div>
                {identity.teacherNip && (
                  <div className="text-[7.2px] text-slate-600">NIP. {identity.teacherNip}</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageFrame>
  );
};
