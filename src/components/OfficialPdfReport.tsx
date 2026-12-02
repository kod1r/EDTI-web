import React from 'react';
import { UserRegistrationData } from './PreAssessmentForm';
import { GRADUATE_PROFILES, RESEARCH_TEAM } from '../data/proposalData';
import { Printer, X } from 'lucide-react';

interface OfficialPdfReportProps {
  isOpen: boolean;
  onClose: () => void;
  userData: UserRegistrationData;
  scores: Record<string, number>;
  primaryProfile: typeof GRADUATE_PROFILES[0];
  secondaryProfile: typeof GRADUATE_PROFILES[0];
}

export const OfficialPdfReport: React.FC<OfficialPdfReportProps> = ({
  isOpen,
  onClose,
  userData,
  scores,
  primaryProfile,
  secondaryProfile,
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const currentDate = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const primaryScore = scores[primaryProfile.id] || 0;
  const secondaryScore = scores[secondaryProfile.id] || 0;

  const getStatusBadge = (sc: number) => {
    if (sc >= 81) {
      return {
        label: 'Sangat Layak / Sangat Siap',
        cls: 'bg-emerald-100 text-emerald-950 border-emerald-700',
      };
    }
    if (sc >= 61) {
      return {
        label: 'Layak / Baik',
        cls: 'bg-blue-100 text-blue-950 border-blue-700',
      };
    }
    if (sc >= 41) {
      return {
        label: 'Cukup Layak',
        cls: 'bg-amber-100 text-amber-950 border-amber-700',
      };
    }
    return {
      label: 'Perlu Penguatan',
      cls: 'bg-rose-100 text-rose-950 border-rose-700',
    };
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto print:p-0 print:bg-white print:static">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl p-5 sm:p-10 border-2 border-slate-300 shadow-2xl max-h-[95vh] overflow-y-auto print:max-h-none print:shadow-none print:border-none print:p-0 print:rounded-none [print-color-adjust:exact]">
        {/* Floating Print & Close Action Bar (Hidden in Print) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b-2 border-slate-200 print:hidden">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 shrink-0" />
            <span>Dokumen PDF Kontras Tinggi Siap Cetak / Simpan</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2.5 text-xs sm:text-sm font-bold bg-slate-950 hover:bg-slate-800 text-white rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak / Simpan PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              aria-label="Tutup pratinjau PDF"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ================= OFFICIAL UPI LETTERHEAD (HIGH CONTRAST) ================= */}
        <div className="bg-slate-950 text-white rounded-2xl p-4 sm:p-5 mb-6 text-center space-y-1 print:rounded-lg">
          <div className="text-xs uppercase font-semibold tracking-wider text-amber-300">
            KEMENTERIAN PENDIDIKAN TINGGI, SAINS, DAN TEKNOLOGI
          </div>
          <div className="text-lg sm:text-2xl font-extrabold tracking-tight text-white uppercase">
            UNIVERSITAS PENDIDIKAN INDONESIA
          </div>
          <div className="text-xs sm:text-sm font-bold text-slate-100 uppercase">
            FAKULTAS ILMU PENDIDIKAN · PROGRAM STUDI TEKNOLOGI PENDIDIKAN
          </div>
          <div className="text-xs text-slate-300">
            Jl. Dr. Setiabudhi No. 229, Isola, Sukasari, Kota Bandung, Jawa Barat 40154
          </div>
        </div>

        {/* Title */}
        <div className="text-center my-5 space-y-1.5 border-b-2 border-slate-900 pb-4">
          <h2 className="text-lg sm:text-xl font-extrabold uppercase tracking-wide text-slate-950">
            SURAT KETERANGAN REKOMENDASI KARIER LULUSAN
          </h2>
          <div className="inline-block px-3 py-1 rounded-md bg-slate-100 border border-slate-300 text-xs font-bold text-slate-900 tabular-nums">
            Nomor Dokumen: EDTI-UPI/R&amp;D-4D/2026/{userData.nim || 'DOC-REG'}
          </div>
        </div>

        {/* Student Identity Metadata */}
        <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border-2 border-slate-800 text-xs sm:text-sm mb-6 grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-6">
          <div>
            <span className="text-slate-700 font-semibold w-36 inline-block">Nama Mahasiswa:</span>
            <strong className="text-slate-950 font-bold">{userData.name || 'Mahasiswa Asesi'}</strong>
          </div>
          <div>
            <span className="text-slate-700 font-semibold w-36 inline-block">NIM:</span>
            <strong className="text-slate-950 font-bold tabular-nums">{userData.nim || '-'}</strong>
          </div>
          <div>
            <span className="text-slate-700 font-semibold w-36 inline-block">Angkatan/Semester:</span>
            <strong className="text-slate-950 font-semibold">{userData.cohort || 'Teknologi Pendidikan UPI'}</strong>
          </div>
          <div>
            <span className="text-slate-700 font-semibold w-36 inline-block">Email Terdaftar:</span>
            <strong className="text-slate-950 font-semibold break-all">{userData.email || 'mahasiswa@upi.edu'}</strong>
          </div>
          <div className="sm:col-span-2">
            <span className="text-slate-700 font-semibold w-36 inline-block">Tanggal Asesmen:</span>
            <strong className="text-slate-950 font-semibold">{currentDate}</strong>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="text-sm text-slate-900 leading-relaxed mb-6">
          <p>
            Berdasarkan hasil pengisian instrumen asesmen diri mandiri 60 butir berbasis 4 dimensi
            (<em>Pemahaman, Minat, Persepsi Kompetensi, Kesiapan</em>) yang diolah melalui algoritma berbasis
            aturan (<em>rule-based</em>) sistem <strong>EDTI (EdTech Direction &amp; Insight)</strong>,
            mahasiswa bersangkutan direkomendasikan pada profil lulusan berikut:
          </p>
        </div>

        {/* Primary & Alternative Recommendation Boxes (High Contrast) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="rounded-xl border-2 border-indigo-950 bg-white overflow-hidden">
            <div className="bg-indigo-900 text-white px-4 py-2 flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider">
                Rekomendasi Utama
              </span>
              <span className="px-2 py-0.5 rounded bg-amber-300 text-slate-950 text-xs font-extrabold tabular-nums">
                {primaryScore.toFixed(1)}%
              </span>
            </div>
            <div className="p-4 space-y-1.5">
              <div className="text-base sm:text-lg font-extrabold text-slate-950">
                {primaryProfile.name}
              </div>
              <div className="text-xs sm:text-sm font-bold text-indigo-900 tabular-nums">
                Kode: {primaryProfile.code}
              </div>
              <div className="text-xs text-slate-800 leading-relaxed pt-1">
                <strong>Dasar:</strong> {primaryProfile.legalBasis}
              </div>
            </div>
          </div>

          <div className="rounded-xl border-2 border-slate-800 bg-white overflow-hidden">
            <div className="bg-slate-800 text-white px-4 py-2 flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider">
                Rekomendasi Alternatif
              </span>
              <span className="px-2 py-0.5 rounded bg-white text-slate-950 text-xs font-extrabold tabular-nums">
                {secondaryScore.toFixed(1)}%
              </span>
            </div>
            <div className="p-4 space-y-1.5">
              <div className="text-base sm:text-lg font-extrabold text-slate-950">
                {secondaryProfile.name}
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-800 tabular-nums">
                Kode: {secondaryProfile.code}
              </div>
              <div className="text-xs text-slate-800 leading-relaxed pt-1">
                <strong>Dasar:</strong> {secondaryProfile.legalBasis}
              </div>
            </div>
          </div>
        </div>

        {/* Table of Scores Across all 5 Profiles */}
        <div className="mb-6">
          <div className="text-sm font-extrabold text-slate-950 mb-2">
            Tabel Rekapitulasi Skor Kesiapan Profil Lulusan (Model 4D R&amp;D):
          </div>
          <div className="overflow-x-auto rounded-xl border-2 border-slate-900">
            <table className="w-full text-xs sm:text-sm text-left border-collapse">
              <thead className="bg-slate-900 text-white font-bold">
                <tr>
                  <th className="p-2.5 border-r border-slate-700">No</th>
                  <th className="p-2.5 border-r border-slate-700">Profil Lulusan TP UPI</th>
                  <th className="p-2.5 border-r border-slate-700">Kode</th>
                  <th className="p-2.5 border-r border-slate-700 text-right">Skor (%)</th>
                  <th className="p-2.5">Kategori Kesiapan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-300">
                {GRADUATE_PROFILES.map((p, idx) => {
                  const sc = scores[p.id] || 0;
                  const badge = getStatusBadge(sc);
                  const isPrimary = p.id === primaryProfile.id;

                  return (
                    <tr
                      key={p.id}
                      className={
                        isPrimary
                          ? 'bg-indigo-100 font-bold text-slate-950'
                          : idx % 2 === 1
                          ? 'bg-slate-50 text-slate-900'
                          : 'bg-white text-slate-900'
                      }
                    >
                      <td className="p-2.5 border-r border-slate-300 tabular-nums">{idx + 1}</td>
                      <td className="p-2.5 border-r border-slate-300 font-semibold text-slate-950">
                        {p.name}
                        {isPrimary && (
                          <span className="ml-2 px-1.5 py-0.5 rounded bg-indigo-900 text-white text-[11px] font-bold">
                            UTAMA
                          </span>
                        )}
                      </td>
                      <td className="p-2.5 border-r border-slate-300 font-semibold text-slate-800 tabular-nums">
                        {p.code}
                      </td>
                      <td className="p-2.5 border-r border-slate-300 font-extrabold text-right text-slate-950 tabular-nums">
                        {sc.toFixed(1)}%
                      </td>
                      <td className="p-2.5">
                        <span className={`inline-block px-2 py-0.5 rounded border text-xs font-bold ${badge.cls}`}>
                          {badge.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Actionable Next Steps, Competencies & Courses */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 text-xs sm:text-sm">
          <div className="rounded-xl border-2 border-slate-800 bg-white overflow-hidden">
            <div className="bg-slate-900 text-white px-4 py-2 font-bold text-xs uppercase tracking-wider">
              Rekomendasi Portofolio &amp; Keahlian Praktis
            </div>
            <div className="p-4">
              <ul className="list-disc list-inside space-y-1.5 text-slate-900 leading-relaxed">
                {primaryProfile.concreteSkills.map((sk, i) => (
                  <li key={i}>{sk}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-xl border-2 border-indigo-950 bg-white overflow-hidden">
            <div className="bg-indigo-900 text-white px-4 py-2 font-bold text-xs uppercase tracking-wider">
              Mata Kuliah Relevan &amp; Jalur MBKM (Kurtek UPI)
            </div>
            <div className="p-4 space-y-2.5">
              <ul className="list-disc list-inside space-y-1.5 text-slate-900 leading-relaxed">
                {primaryProfile.recommendedCourses.slice(0, 4).map((c, idx) => (
                  <li key={`${c.code}-${idx}`}>
                    <strong className="text-indigo-950">{c.code}</strong> – {c.name}
                  </li>
                ))}
              </ul>
              <div className="p-2.5 rounded-lg bg-indigo-50 border border-indigo-300 text-xs font-bold text-indigo-950">
                Jalur MBKM: {primaryProfile.mbkmPathways[0]}
              </div>
            </div>
          </div>
        </div>

        {/* Official Signatures Block */}
        <div className="pt-5 border-t-2 border-slate-900 text-xs sm:text-sm text-slate-900 grid grid-cols-1 sm:grid-cols-2 gap-8 mt-6">
          <div className="space-y-14">
            <div>
              Bandung, {currentDate}
              <div className="font-bold text-slate-950 mt-1">Mahasiswa Asesi,</div>
            </div>
            <div>
              <div className="font-extrabold underline text-slate-950">
                {userData.name || 'Mahasiswa Asesi'}
              </div>
              <div className="text-xs font-semibold text-slate-800 tabular-nums mt-0.5">
                NIM: {userData.nim || '-'}
              </div>
            </div>
          </div>

          <div className="space-y-14 sm:text-left">
            <div>
              Mengetahui,
              <div className="font-bold text-slate-950 mt-1">
                Tim Litbang EDTI Kelompok 4 / Dosen Pembimbing
              </div>
            </div>
            <div>
              <div className="font-extrabold underline text-slate-950">
                {RESEARCH_TEAM.supervisor}
              </div>
              <div className="text-xs font-semibold text-slate-800 mt-0.5">
                Dosen Pengampu Matakuliah Penelitian &amp; Pengembangan TP
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center text-xs font-medium text-slate-700 border-t border-slate-300 pt-3">
          Dokumen ini dibuat secara otomatis oleh sistem EDTI (EdTech Direction &amp; Insight) Prodi Teknologi Pendidikan UPI.
        </div>
      </div>
    </div>
  );
};
