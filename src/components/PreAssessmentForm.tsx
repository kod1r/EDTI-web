import React, { useState } from 'react';
import {
  DoodlePencil,
  DoodleSparkle,
  DoodleMortarboard,
  DoodleCurlyArrow,
  DoodleLightbulb,
} from './doodles/DoodleAssets';
import {
  ArrowRight,
  CheckCircle,
  FileText,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';

export interface UserRegistrationData {
  name: string;
  email: string;
  nim: string;
  cohort: string;
  relevantExperience: string[];
  consentGiven: boolean;
}

interface PreAssessmentFormProps {
  initialData: UserRegistrationData;
  onSubmit: (data: UserRegistrationData) => void;
  onBack: () => void;
}

const COHORT_OPTIONS = [
  'Angkatan 2026 (Semester 2)',
  'Angkatan 2025 (Semester 4)',
  'Angkatan 2024 (Semester 6)',
  'Angkatan 2023 (Semester 8)',
  'Mahasiswa Tingkat Akhir / Alumni',
];

const EXPERIENCE_OPTIONS = [
  'Magang / Praktik Industri',
  'Asisten Dosen / Laboratorium TP',
  'Proyek Pengembangan Media / Bahan Ajar',
  'Usaha Mandiri / Freelance Bidang Edukasi',
  'Pengurus Organisasi Mahasiswa',
];

export const PreAssessmentForm: React.FC<PreAssessmentFormProps> = ({
  initialData,
  onSubmit,
  onBack,
}) => {
  const [name, setName] = useState(initialData.name || '');
  const [email, setEmail] = useState(initialData.email || '');
  const [nim, setNim] = useState(initialData.nim || '');
  const [cohort, setCohort] = useState(initialData.cohort || '');
  const [experiences, setExperiences] = useState<string[]>(
    initialData.relevantExperience || []
  );
  const [consentGiven, setConsentGiven] = useState(initialData.consentGiven ?? false);
  const [errorMessage, setErrorMessage] = useState('');

  const toggleExperience = (exp: string) => {
    setExperiences((prev) =>
      prev.includes(exp) ? prev.filter((item) => item !== exp) : [...prev, exp]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMessage('Silakan isi Nama atau Inisial Anda.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Silakan masukkan alamat email yang valid untuk pengiriman laporan PDF.');
      return;
    }
    if (!consentGiven) {
      setErrorMessage('Harap menyetujui persetujuan pemrosesan data untuk keperluan asesmen.');
      return;
    }

    setErrorMessage('');
    onSubmit({
      name,
      email,
      nim,
      cohort,
      relevantExperience: experiences,
      consentGiven,
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto py-4">
      {/* Back button */}
      <button
        onClick={onBack}
        className="text-sm text-slate-600 hover:text-slate-900 font-medium flex items-center gap-1.5 mb-4 cursor-pointer"
      >
        <span>← Kembali ke Beranda</span>
      </button>

      {/* Main Form Card */}
      <div className="relative bg-white rounded-3xl p-6 sm:p-9 border border-stone-200 shadow-sm overflow-hidden">
        {/* Floating playful doodle */}
        <div className="absolute top-4 right-4 opacity-70 pointer-events-none hidden sm:block">
          <DoodleMortarboard size={54} />
        </div>

        {/* Header */}
        <div className="pb-6 mb-6 border-b border-stone-100">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-semibold text-blue-800 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Langkah 1: Identitas & Pengiriman Laporan Hasil</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Sebelum Memulai Asesmen Diri
          </h2>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            Sesuai instrumen penelitian (Tabel 1.1), data identitas digunakan untuk mempersonalisasi
            laporan rekomendasi karier serta <strong>mengirimkan ringkasan nilai dan file PDF resmi</strong> langsung ke email Anda setelah selesai.
          </p>
        </div>

        {/* Brief Pre-Assessment Guide Box */}
        <div className="mb-6 p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-2">
          <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>Panduan Singkat Pengerjaan (60 Pernyataan)</span>
          </div>
          <ul className="space-y-1.5 text-sm text-slate-600 leading-relaxed list-disc list-inside">
            <li>Pilih skala <strong>1 (Sangat Tidak Sesuai)</strong> hingga <strong>5 (Sangat Sesuai)</strong> sesuai kondisi diri Anda saat ini.</li>
            <li>Tidak ada jawaban benar atau salah; estimasi pengerjaan sekitar <strong>5–7 menit</strong>.</li>
            <li>Seluruh <strong>60 butir pernyataan</strong> harus diisi agar diagram radar, rekomendasi karier, dan rekomendasi mata kuliah dapat dibuka.</li>
          </ul>
        </div>

        {errorMessage && (
          <div className="mb-6 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-800 font-medium">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Address - PRIMARY FOCUS */}
          <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-200/80 relative">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label className="text-sm font-bold text-indigo-950 flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>Alamat Email Pengiriman Hasil (Wajib)</span>
              </label>
              <span className="text-xs font-semibold text-indigo-700 bg-white px-2.5 py-0.5 rounded border border-indigo-200">
                PDF & Rekap Nilai
              </span>
            </div>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@upi.edu atau email@gmail.com"
              required
              className="w-full px-3.5 py-3 rounded-xl bg-white border border-indigo-300 text-slate-900 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Ringkasan skor diagram radar & laporan rekomendasi karier akan disiapkan untuk dikirim ke email ini setelah seluruh 60 butir selesai diisi.
            </p>
          </div>

          {/* Name & NIM */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                <User className="w-4 h-4 text-slate-500" />
                <span>Nama Lengkap / Inisial</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Rian Pratama / Inisial RP"
                required
                className="w-full px-3.5 py-3 rounded-xl bg-stone-50 border border-stone-200 text-slate-900 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700 mb-1.5 block">
                NIM Mahasiswa (Opsional)
              </label>
              <input
                type="text"
                value={nim}
                onChange={(e) => setNim(e.target.value)}
                placeholder="Contoh: 230xxxx"
                className="w-full px-3.5 py-3 rounded-xl bg-stone-50 border border-stone-200 text-slate-900 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white tabular-nums"
              />
            </div>
          </div>

          {/* Angkatan / Semester */}
          <div>
            <label className="text-sm font-bold text-slate-700 mb-1.5 block">
              Angkatan / Semester (Opsional)
            </label>
            <select
              value={cohort}
              onChange={(e) => setCohort(e.target.value)}
              className="w-full px-3.5 py-3 rounded-xl bg-stone-50 border border-stone-200 text-slate-900 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white"
            >
              <option value="">-- Pilih Angkatan / Semester (Opsional) --</option>
              {COHORT_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Relevant Experience Checkboxes */}
          <div>
            <label className="text-sm font-bold text-slate-700 mb-2 block">
              Pengalaman Relevan yang Pernah Diikuti:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {EXPERIENCE_OPTIONS.map((exp) => {
                const checked = experiences.includes(exp);
                return (
                  <button
                    type="button"
                    key={exp}
                    onClick={() => toggleExperience(exp)}
                    className={`p-3 rounded-xl border text-left text-sm transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                      checked
                        ? 'bg-blue-50/70 border-blue-400 text-slate-900 font-medium'
                        : 'bg-stone-50 border-stone-200 text-slate-700 hover:bg-stone-100'
                    }`}
                  >
                    <span>{exp}</span>
                    {checked && <CheckCircle className="w-4 h-4 text-blue-600 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Informed Consent / UU Perlindungan Data */}
          <div className="pt-2">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={consentGiven}
                onChange={(e) => setConsentGiven(e.target.checked)}
                className="mt-1 w-4 h-4 rounded text-slate-900 focus:ring-slate-900 shrink-0"
              />
              <span className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Saya menyetujui data identitas dan hasil asesmen diproses untuk keperluan
                pemetaan profil lulusan dan pengiriman laporan PDF sesuai prinsip Pelindungan Data
                Pribadi (UU No. 27 Tahun 2022).
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <span className="text-xs sm:text-sm text-slate-500">
              60 butir pernyataan (12 per profil) · estimasi 5–7 menit
            </span>

            <button
              type="submit"
              className="px-6 py-3 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>Lanjut ke Lembar Asesmen</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
