import React, { useState } from 'react';
import {
  RESEARCH_FINDINGS,
  RESEARCH_TEAM,
} from '../data/proposalData';
import {
  DoodleLightbulb,
  DoodleMagnifier,
  DoodlePaperPlane,
  DoodleSparkle,
} from './doodles/DoodleAssets';
import {
  AlertCircle,
  BarChart3,
  CheckCircle2,
  FileSpreadsheet,
  GraduationCap,
  Layers,
  Sparkles,
  Users,
} from 'lucide-react';

export const ResearchInsights: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'gap' | 'needs' | 'method' | 'team'>('gap');

  return (
    <section id="riset-data" className="w-full max-w-6xl mx-auto py-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Landasan Ilmiah Litbang Teknologi Pendidikan UPI</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
          Data Riset & Analisis Kebutuhan 201 Responden
        </h2>
        <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
          EDTI dikembangkan bukan berdasarkan asumsi, melainkan berdasarkan temuan faktual pada
          201 mahasiswa Program Studi Teknologi Pendidikan FIP UPI lintas semester (angkatan 2023–2026).
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-8">
        <div className="flex flex-wrap justify-center gap-1.5 p-1.5 bg-white border border-stone-200 rounded-2xl shadow-xs">
          <button
            onClick={() => setActiveTab('gap')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer ${
              activeTab === 'gap'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Kesenjangan Pemahaman vs Karier (Tabel 1.2)
          </button>
          <button
            onClick={() => setActiveTab('needs')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer ${
              activeTab === 'needs'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Kebutuhan Media Asesmen (Tabel 1.3)
          </button>
          <button
            onClick={() => setActiveTab('method')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer ${
              activeTab === 'method'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Model 4D Thiagarajan
          </button>
          <button
            onClick={() => setActiveTab('team')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer ${
              activeTab === 'team'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tim Pengembang &amp; Dosen
          </button>
        </div>
      </div>

      {/* Tab 1: The Gap */}
      {activeTab === 'gap' && (
        <div className="bg-white rounded-3xl p-6 sm:p-9 border border-stone-200 shadow-sm">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-stone-100">
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Temuan Masalah: Kesenjangan Pemahaman Bidang vs Kesiapan Karier
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Sampel N = 201 Mahasiswa TP UPI (54 mhs 2023, 46 mhs 2024, 50 mhs 2025, 51 mhs 2026)
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono bg-amber-50 text-amber-900 border border-amber-200/80 px-3 py-1.5 rounded-xl">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              <span>Gap Teridentifikasi: 3.62 vs 2.78</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
            {RESEARCH_FINDINGS.generalUnderstandingVsCareerGap.map((item, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-2xl border ${
                  item.type === 'gap'
                    ? 'bg-amber-50/40 border-amber-200/70'
                    : item.type === 'alert'
                    ? 'bg-rose-50/30 border-rose-200/60'
                    : 'bg-stone-50 border-stone-200/80'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-sm font-semibold text-slate-900">{item.metric}</span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 tabular-nums shrink-0">
                    {item.score.toFixed(2)} / 4.00
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden mb-2">
                  <div
                    className={`h-full rounded-full ${
                      item.type === 'gap'
                        ? 'bg-amber-500'
                        : item.type === 'alert'
                        ? 'bg-rose-500'
                        : 'bg-blue-600'
                    }`}
                    style={{ width: `${(item.score / 4) * 100}%` }}
                  />
                </div>

                <div className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.note}</div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-stone-200 text-sm text-slate-700 leading-relaxed">
            <strong>Kesimpulan Hasil Analisis Kebutuhan:</strong> Mahasiswa memiliki pemahaman teori
            Teknologi Pendidikan yang sangat kuat (skor 3.62), namun mengalami kebingungan karena luasnya
            pilihan karier (skor 3.23) sehingga gambaran arah karier konkret setelah lulus rendah (skor 2.78).
            Hal ini melandasi urgensi website asesmen mandiri EDTI.
          </div>
        </div>
      )}

      {/* Tab 2: Media Needs */}
      {activeTab === 'needs' && (
        <div className="bg-white rounded-3xl p-6 sm:p-9 border border-stone-200 shadow-sm">
          <div className="pb-6 border-b border-stone-100 mb-6">
            <h3 className="text-xl font-bold text-slate-900">
              Spesifikasi Desain Berdasarkan Kebutuhan Mahasiswa (Tabel 1.3)
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Prioritas fitur ditentukan secara langsung dari skor permintaan tertinggi mahasiswa.
            </p>
          </div>

          <div className="space-y-4">
            {RESEARCH_FINDINGS.mediaNeedsData.map((item) => (
              <div
                key={item.rank}
                className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-xl bg-indigo-600 text-white font-mono font-bold text-xs flex items-center justify-center">
                    #{item.rank}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      {item.metric}
                    </h4>
                    <span className="text-xs sm:text-sm text-slate-500">
                      Tingkat persetujuan: {item.percentage}% dari 201 responden
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-28 sm:w-36 h-2 bg-stone-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 w-14 text-right tabular-nums">
                    {item.score.toFixed(2)} / 4
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Model 4D */}
      {activeTab === 'method' && (
        <div className="bg-white rounded-3xl p-6 sm:p-9 border border-stone-200 shadow-sm">
          <div className="pb-6 border-b border-stone-100 mb-6">
            <h3 className="text-xl font-bold text-slate-900">
              Metodologi R&D Model 4D (Thiagarajan, Semmel, & Semmel, 1974)
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Tahapan sistematis penelitian dan pengembangan produk pembelajaran digital.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-blue-50/50 border border-blue-200/70">
              <span className="text-xs font-mono font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
                Tahap 1
              </span>
              <h4 className="text-base font-bold text-slate-900 mt-2">1. Define (Pendefinisian)</h4>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Studi pendahuluan, analisis pengguna, analisis konsep 5 profil lulusan, dan survei
                kebutuhan terhadap 201 mahasiswa TP UPI.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200/70">
              <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded">
                Tahap 2
              </span>
              <h4 className="text-base font-bold text-slate-900 mt-2">2. Design (Perancangan)</h4>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Penyusunan kisi-kisi instrumen asesmen, perancangan algoritma penskoran rule-based,
                storyboard, dan antarmuka visual yang nyaman.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-200/70">
              <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded">
                Tahap 3
              </span>
              <h4 className="text-base font-bold text-slate-900 mt-2">3. Develop (Pengembangan)</h4>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Pembuatan prototipe website, validasi 3 ahli (ahli materi, media, instrumen), uji
                coba terbatas, dan evaluasi SUS (skor acuan 68).
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-purple-50/50 border border-purple-200/70">
              <span className="text-xs font-bold text-purple-700 bg-purple-100 px-2.5 py-0.5 rounded">
                Tahap 4
              </span>
              <h4 className="text-base font-bold text-slate-900 mt-2">4. Disseminate (Penyebarluasan)</h4>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Pengemasan panduan produk, integrasi ke prodi TP UPI untuk pemantauan sebaran
                kesiapan karier lulusan, dan publikasi ilmiah.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Team */}
      {activeTab === 'team' && (
        <div className="bg-white rounded-3xl p-6 sm:p-9 border border-stone-200 shadow-sm">
          <div className="pb-6 border-b border-stone-100 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Tim Pengembang Kelompok 4 & Dosen Pembimbing
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {RESEARCH_TEAM.institution}
              </p>
            </div>
            <div className="text-xs bg-stone-100 px-3 py-1.5 rounded-xl text-slate-700 font-medium">
              Dosen Pembimbing: <strong>{RESEARCH_TEAM.supervisor}</strong>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {RESEARCH_TEAM.members.map((member, idx) => (
              <div
                key={member.nim}
                className="p-5 rounded-2xl bg-stone-50 border border-stone-200/80 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-white border border-stone-200 text-indigo-600 font-mono font-bold text-xs flex items-center justify-center mb-3">
                    0{idx + 1}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{member.name}</h4>
                  <div className="text-xs font-mono text-slate-500 mt-0.5">NIM {member.nim}</div>
                </div>
                <div className="mt-4 pt-3 border-t border-stone-200/60 text-xs sm:text-sm text-slate-600">
                  {member.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
