import React, { useState } from 'react';
import {
  GRADUATE_PROFILES,
} from '../data/proposalData';
import { UserRegistrationData } from './PreAssessmentForm';
import { RadarChart } from './RadarChart';
import { EmailDispatchModal } from './EmailDispatchModal';
import { OfficialPdfReport } from './OfficialPdfReport';
import {
  DoodleSparkle,
  DoodleMortarboard,
} from './doodles/DoodleAssets';
import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Compass,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail,
  Printer,
  RotateCcw,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

interface ResultsDashboardProps {
  scores: Record<string, number>;
  userData: UserRegistrationData;
  answeredCount?: number;
  totalQuestions?: number;
  onRetake: () => void;
  onContinueAssessment?: () => void;
  onOpenSurvey: () => void;
}

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({
  scores,
  userData,
  answeredCount = 0,
  totalQuestions = 60,
  onRetake,
  onContinueAssessment,
  onOpenSurvey,
}) => {
  const [selectedProfileId, setSelectedProfileId] = useState<string>(
    GRADUATE_PROFILES[0].id
  );
  const [isCopied, setIsCopied] = useState(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  // Sort profiles by score descending
  const sortedProfiles = [...GRADUATE_PROFILES].sort((a, b) => {
    const scoreA = scores[a.id] || 0;
    const scoreB = scores[b.id] || 0;
    return scoreB - scoreA;
  });

  const primaryProfile = sortedProfiles[0];
  const secondaryProfile = sortedProfiles[1];
  const primaryScore = scores[primaryProfile.id] || 0;
  const secondaryScore = scores[secondaryProfile.id] || 0;

  // Selected profile details for deep-dive panel
  const activeProfile =
    GRADUATE_PROFILES.find((p) => p.id === selectedProfileId) || primaryProfile;
  const activeScore = scores[activeProfile.id] || 0;

  // Proposal Table 2.11 Kriteria Interpretasi Persentase Skor
  const getReadinessLevel = (score: number) => {
    if (score >= 81) return { level: 'Sangat Layak / Sangat Siap', badge: 'Kesiapan Sangat Tinggi', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
    if (score >= 61) return { level: 'Layak / Baik', badge: 'Kesiapan Baik & Potensial', color: 'text-blue-700 bg-blue-50 border-blue-200' };
    if (score >= 41) return { level: 'Cukup Layak / Cukup', badge: 'Perlu Penguatan Kompetensi', color: 'text-amber-700 bg-amber-50 border-amber-200' };
    if (score >= 21) return { level: 'Kurang Layak', badge: 'Kesiapan Kurang', color: 'text-orange-700 bg-orange-50 border-orange-200' };
    return { level: 'Sangat Kurang', badge: 'Belum Siap', color: 'text-rose-700 bg-rose-50 border-rose-200' };
  };

  const primaryStatus = getReadinessLevel(primaryScore);

  const handleCopySummary = () => {
    const topCourses = primaryProfile.recommendedCourses
      .slice(0, 3)
      .map((c) => `${c.code} ${c.name}`)
      .join(', ');
    const text = `Hasil Asesmen Karier EDTI UPI:\n- Nama: ${userData.name || 'Mahasiswa'} (NIM: ${userData.nim || '-'} · ${userData.cohort || 'TP UPI'})\n- Email Terdaftar: ${userData.email}\n- Rekomendasi Utama: ${primaryProfile.name} (${primaryScore.toFixed(1)}% - ${primaryStatus.level})\n- Rekomendasi Alternatif: ${secondaryProfile.name} (${secondaryScore.toFixed(1)}%)\n- Kode Profesi: ${primaryProfile.code}\n- Mata Kuliah Pendukung Utama: ${topCourses}\nDiuji pada platform EDTI Teknologi Pendidikan UPI 2026.`;
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const isZeroScores = Object.values(scores).length === 0 || Object.values(scores).every((s) => s === 0);
  const isIncomplete = answeredCount < totalQuestions;

  if (isZeroScores || isIncomplete) {
    const hasStarted = answeredCount > 0;
    return (
      <div className="w-full max-w-2xl mx-auto my-8 p-6 sm:p-12 bg-white rounded-3xl border border-stone-200 text-center shadow-xs space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mx-auto">
          <Sparkles className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
            {hasStarted
              ? `Lembar Asesmen Belum Lengkap (${answeredCount}/${totalQuestions})`
              : 'Belum Ada Data Asesmen Diri'}
          </h3>
          <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
            {hasStarted
              ? `Anda baru mengisi ${answeredCount} dari ${totalQuestions} butir pernyataan. Lengkapi seluruh pernyataan pada lembar asesmen terlebih dahulu untuk membuka diagram radar dan rekomendasi karier resmi.`
              : `Data penilaian Anda saat ini masih kosong. Silakan mulai mengerjakan ${totalQuestions} butir asesmen mandiri untuk memetakan kesiapan profil lulusan dan memperoleh visualisasi diagram radar serta rekomendasi karier resmi.`}
          </p>
        </div>
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={hasStarted && onContinueAssessment ? onContinueAssessment : onRetake}
            className="w-full sm:w-auto px-6 py-3 text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>
              {hasStarted
                ? `Lanjutkan Mengisi Asesmen (${totalQuestions - answeredCount} Soal Tersisa)`
                : `Mulai Asesmen Diri (Isi Identitas & ${totalQuestions} Soal)`}
            </span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      {/* EMAIL DISPATCH NOTIFICATION BANNER */}
      <div className="p-5 sm:p-6 bg-linear-to-r from-blue-50 via-indigo-50/60 to-amber-50/50 rounded-3xl border border-indigo-200/80 shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-900">
                  Laporan Hasil & Ringkasan Nilai PDF
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-semibold text-emerald-700">Siap Dikirim</span>
              </div>
              <p className="text-sm text-slate-800 mt-1 leading-relaxed">
                Dokumen hasil asesmen lengkap dan lampiran PDF resmi telah disiapkan untuk:{' '}
                <strong className="text-indigo-950 underline break-all">{userData.email || 'mahasiswa@upi.edu'}</strong>
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Peserta: <strong>{userData.name || 'Mahasiswa Asesi'}</strong> · {userData.cohort || 'Teknologi Pendidikan UPI'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full md:w-auto">
            <button
              onClick={() => setIsEmailModalOpen(true)}
              className="flex-1 sm:flex-initial px-4 py-2.5 text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Kirim ke Email & Gmail</span>
            </button>

            <button
              onClick={() => setIsPdfModalOpen(true)}
              className="flex-1 sm:flex-initial px-4 py-2.5 text-sm font-semibold bg-white hover:bg-stone-50 text-slate-800 border border-stone-300 rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-rose-600" />
              <span>Dokumen PDF Resmi</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hero Result Banner */}
      <div className="relative bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm overflow-hidden">
        {/* Soft background doodle decorations */}
        <div className="absolute top-6 right-6 opacity-80 pointer-events-none hidden sm:block">
          <DoodleMortarboard size={64} />
        </div>
        <div className="absolute bottom-6 right-20 opacity-70 pointer-events-none hidden md:block">
          <DoodleSparkle size={32} color="#F59E0B" />
        </div>

        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Hasil Analisis Profil Kesiapan Mahasiswa</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
            Kecenderungan Karier Utamamu:{' '}
            <span className="text-indigo-600 underline decoration-amber-400 decoration-wavy decoration-2">
              {primaryProfile.name}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Berdasarkan algoritma penilaian berbasis aturan (<em>rule-based</em>) EDTI,
            potensi dan minatmu paling dominan berada pada profil <strong>{primaryProfile.number}</strong> dengan tingkat kesiapan{' '}
            <strong className="text-slate-900 tabular-nums">{primaryScore.toFixed(1)}%</strong> ({primaryStatus.level}).
          </p>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <button
              onClick={() => setIsPdfModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak / Unduh PDF</span>
            </button>

            <button
              onClick={handleCopySummary}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-stone-100 hover:bg-stone-200 text-slate-700 rounded-xl transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{isCopied ? 'Tersalin ke Clipboard!' : 'Salin Ringkasan'}</span>
            </button>

            <button
              onClick={onRetake}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-stone-200 hover:bg-stone-50 text-slate-700 rounded-xl transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Asesmen</span>
            </button>

            <button
              onClick={onOpenSurvey}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 rounded-xl transition-colors cursor-pointer"
            >
              <Award className="w-4 h-4 text-amber-600" />
              <span>Isi Angket SUS</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid: Radar Visualization (Left) + 5 Profiles Breakdown (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Interactive Radar (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-8 border border-stone-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-stone-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Visualisasi Diagram Radar (5 Profil)
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Perbandingan kecenderungan diri pada seluruh profil lulusan TP UPI
                </p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 bg-stone-100 rounded-lg text-slate-600 self-start sm:self-auto tabular-nums">
                P = (Σx / Σxi) × 100%
              </span>
            </div>

            <div className="py-2">
              <RadarChart
                profiles={GRADUATE_PROFILES}
                scores={scores}
                selectedProfileId={selectedProfileId}
                onSelectProfile={(id) => setSelectedProfileId(id)}
              />
            </div>
          </div>

          <div className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200/80 text-xs sm:text-sm text-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-2 mt-4">
            <span>
              Terendah: <strong>{sortedProfiles[4].name} ({scores[sortedProfiles[4].id]?.toFixed(1)}%)</strong>
            </span>
            <span className="hidden sm:inline text-slate-400">·</span>
            <span>
              Tertinggi: <strong>{primaryProfile.name} ({primaryScore.toFixed(1)}%)</strong>
            </span>
          </div>
        </div>

        {/* Right Column: Comparative Ranked List (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-8 border border-stone-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-stone-100">
              <h3 className="text-lg font-bold text-slate-900">
                Peringkat Kesiapan Profil
              </h3>
              <span className="text-xs sm:text-sm text-slate-500">5 Profil Lulusan</span>
            </div>

            <div className="space-y-3">
              {sortedProfiles.map((prof, idx) => {
                const score = scores[prof.id] || 0;
                const status = getReadinessLevel(score);
                const isSelected = selectedProfileId === prof.id;

                return (
                  <div
                    key={prof.id}
                    onClick={() => setSelectedProfileId(prof.id)}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-50/50 ring-2 ring-indigo-500/20 shadow-xs'
                        : 'border-stone-200 hover:border-stone-300 hover:bg-stone-50/60 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-6 h-6 rounded-full bg-stone-100 text-slate-700 text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                          {idx + 1}
                        </span>
                        <span className="text-sm font-semibold text-slate-900 truncate">
                          {prof.name}
                        </span>
                      </div>
                      <span className="text-sm font-bold text-slate-900 tabular-nums shrink-0">
                        {score.toFixed(1)}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden mb-2">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${score}%`,
                          backgroundColor: prof.color.accent,
                        }}
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs">
                      <span className="text-slate-500 font-medium tabular-nums">{prof.code}</span>
                      <span className={`px-2 py-0.5 rounded-md font-medium border ${status.color}`}>
                        {status.level}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 text-xs sm:text-sm text-slate-500">
            Ketuk salah satu profil di atas untuk meninjau rincian profesi, mata kuliah relevan, & rekomendasi proyeknya di bawah.
          </div>
        </div>
      </div>

      {/* Deep Dive: Selected Profile Career, Course Recommendations & Competency Roadmap */}
      <div className="bg-white rounded-3xl p-5 sm:p-9 border border-stone-200 shadow-sm space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-stone-100">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
              <span className="px-2.5 py-0.5 rounded-md font-bold text-white bg-slate-900">
                {activeProfile.code}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-slate-700">{activeProfile.number}</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-700 font-semibold tabular-nums">{activeScore.toFixed(1)}% Kesiapan</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1.5">
              Rekomendasi Profesi, Mata Kuliah & Roadmap: {activeProfile.name}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Dasar Regulasi: <em>{activeProfile.legalBasis}</em>
            </p>
          </div>

          {activeProfile.id === primaryProfile.id && (
            <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
              Rekomendasi Utama Kamu
            </span>
          )}
          {activeProfile.id === secondaryProfile.id && (
            <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-blue-100 text-blue-800 border border-blue-200 shrink-0">
              Rekomendasi Alternatif
            </span>
          )}
        </div>

        {/* 1. Roles & Career Options */}
        <div>
          <div className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-slate-700" />
            <span>Pilihan Profesi & Jabatan Kerja Terkait</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeProfile.careerRoles.map((role) => (
              <div
                key={role.code}
                className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 flex flex-col justify-between gap-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm sm:text-base font-bold text-slate-900">{role.title}</h4>
                  <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-200/60 tabular-nums">
                    {role.code}
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{role.scope}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. NEW: Rekomendasi Mata Kuliah Relevan & Jalur MBKM (Kurtek UPI) */}
        <div className="pt-6 border-t border-stone-100 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-xs sm:text-sm font-bold text-indigo-700 uppercase tracking-wider flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                <span>Rekomendasi Mata Kuliah Relevan & Jalur MBKM</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Kurikulum Prodi Teknologi Pendidikan UPI yang mendukung penguatan profil <strong>{activeProfile.name}</strong>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto shrink-0">
              <a
                href="https://kurtek.upi.edu/learning-enrichment-center/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Learning Enrichment Center</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://kurtek.upi.edu/mbkm/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Portal MBKM Kurtek UPI</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {activeProfile.recommendedCourses.map((course, idx) => (
              <div
                key={`${course.code}-${idx}`}
                className="p-4 rounded-2xl bg-[#FAF8F5] border border-stone-200/90 flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-slate-900 text-white text-xs font-bold tabular-nums">
                      {course.code}
                    </span>
                    <span className="text-xs font-medium text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100">
                      {course.category}
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {course.name}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {course.relevance}
                </p>
              </div>
            ))}
          </div>

          {/* MBKM Pathways Banner */}
          <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/60 border border-indigo-200/80 space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-bold text-indigo-950">
              <Compass className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>Rekomendasi Program MBKM (Merdeka Belajar Kampus Merdeka)</span>
            </div>
            <ul className="space-y-1.5 text-sm text-slate-700">
              {activeProfile.mbkmPathways.map((pathway, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{pathway}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs sm:text-sm text-slate-600 pt-1 leading-relaxed">
              Referensi mata kuliah &amp; pengayaan belajar:{' '}
              <a
                href="https://kurtek.upi.edu/learning-enrichment-center/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-700 font-semibold hover:underline"
              >
                kurtek.upi.edu/learning-enrichment-center/
              </a>
              ,{' '}
              <a
                href="https://kurtek.upi.edu/mbkm/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-700 font-semibold hover:underline"
              >
                kurtek.upi.edu/mbkm/
              </a>
              , &amp;{' '}
              <a
                href="https://kurtek.upi.edu"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-700 font-semibold hover:underline"
              >
                kurtek.upi.edu
              </a>
            </p>
          </div>
        </div>

        {/* 3. Actionable Competency Roadmap / Saran Pengembangan Diri */}
        <div className="pt-6 border-t border-stone-100">
          <div className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-slate-700" />
            <span>Saran Pengembangan Kompetensi & Portofolio</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: Concrete skills */}
            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-stone-200">
              <h4 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Keahlian & Portofolio yang Perlu Dimiliki</span>
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                {activeProfile.concreteSkills.map((skill, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-600 font-bold shrink-0">•</span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Sample portfolio projects */}
            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-stone-200">
              <h4 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>Rekomendasi Proyek Tugas / Magang</span>
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                {activeProfile.sampleProjects.map((proj, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-indigo-600 font-bold shrink-0">•</span>
                    <span>{proj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Modals for Email Dispatch & PDF Report */}
      <EmailDispatchModal
        isOpen={isEmailModalOpen}
        onClose={() => setIsEmailModalOpen(false)}
        userData={userData}
        scores={scores}
        primaryProfile={primaryProfile}
        secondaryProfile={secondaryProfile}
        onDownloadPdf={() => {
          setIsEmailModalOpen(false);
          setIsPdfModalOpen(true);
        }}
      />

      <OfficialPdfReport
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
        userData={userData}
        scores={scores}
        primaryProfile={primaryProfile}
        secondaryProfile={secondaryProfile}
      />
    </div>
  );
};
