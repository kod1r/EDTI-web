import React, { useState } from 'react';
import { UserRegistrationData } from './PreAssessmentForm';
import { GRADUATE_PROFILES } from '../data/proposalData';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  Info,
  Key,
  Lock,
  Mail,
  Send,
  X,
} from 'lucide-react';

const WEB3FORMS_ACCESS_KEY = '15c55099-d439-4870-86ce-d58daac1ea3f';

interface EmailDispatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  userData: UserRegistrationData;
  scores: Record<string, number>;
  primaryProfile: typeof GRADUATE_PROFILES[0];
  secondaryProfile: typeof GRADUATE_PROFILES[0];
  onDownloadPdf: () => void;
}

export const EmailDispatchModal: React.FC<EmailDispatchModalProps> = ({
  isOpen,
  onClose,
  userData,
  scores,
  primaryProfile,
  secondaryProfile,
  onDownloadPdf,
}) => {
  const [activeTab, setActiveTab] = useState<'web3forms' | 'preview'>('web3forms');
  const [nama, setNama] = useState(userData.name || '');
  const [email, setEmail] = useState(userData.email || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  const currentDate = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  // Default pre-filled message content containing the full assessment recap
  const generateDefaultReport = () => {
    return `RINGKASAN HASIL ASESMEN KARIER EDTI (TEKNOLOGI PENDIDIKAN FIP UPI)
==================================================
Identitas Peserta:
- Nama Lengkap: ${nama || userData.name || 'Mahasiswa Asesi'}
- NIM: ${userData.nim || '-'}
- Angkatan / Semester: ${userData.cohort || 'Teknologi Pendidikan UPI'}
- Email Pengiriman: ${email || userData.email || '-'}
- Tanggal Asesmen: ${currentDate}

REKOMENDASI KARIER BERBASIS PROFIL LULUSAN:
1. Rekomendasi Utama:
   ${primaryProfile.name} (${primaryProfile.code})
   Skor Kesiapan: ${(scores[primaryProfile.id] || 0).toFixed(1)}%

2. Rekomendasi Alternatif:
   ${secondaryProfile.name} (${secondaryProfile.code})
   Skor Kesiapan: ${(scores[secondaryProfile.id] || 0).toFixed(1)}%

DETAIL SKOR 5 PROFIL LULUSAN:
- [P1] Praktisi Teknologi Pendidikan: ${(scores['praktisi'] || 0).toFixed(1)}%
- [P2] Calon Pengajar / Pendidik: ${(scores['pengajar'] || 0).toFixed(1)}%
- [P3] Asisten Peneliti / Analis TP: ${(scores['peneliti'] || 0).toFixed(1)}%
- [P4] Edutechnopreneur: ${(scores['entrepreneur'] || 0).toFixed(1)}%
- [P5] Pengembang Kurikulum: ${(scores['kurikulum'] || 0).toFixed(1)}%

REKOMENDASI MATA KULIAH RELEVAN (KURTEK UPI):
${primaryProfile.recommendedCourses.slice(0, 5).map((c) => `- ${c.code} ${c.name} (${c.category})`).join('\n')}
Referensi LEC & MBKM Kurtek UPI: https://kurtek.upi.edu/learning-enrichment-center/ & https://kurtek.upi.edu/mbkm/

Catatan Tambahan:
Hasil asesmen ini dihitung menggunakan sistem EDTI (EdTech Direction & Insight) berbasis model R&D 4D Thiagarajan Prodi Teknologi Pendidikan FIP UPI.`;
  };

  const [pesan, setPesan] = useState(generateDefaultReport());

  if (!isOpen) return null;

  // Direct Gmail compose link so user immediately gets the report drafted in their own Gmail inbox!
  const gmailSubject = `Hasil Asesmen Karier EDTI UPI - ${nama || userData.name || 'Mahasiswa'}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    email || userData.email || 'mahasiswa@upi.edu'
  )}&su=${encodeURIComponent(gmailSubject)}&body=${encodeURIComponent(pesan)}`;

  const handleCopyText = () => {
    navigator.clipboard.writeText(pesan);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Asynchronous Web3Forms submit without page redirection
  const handleWeb3FormsSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: nama || 'Mahasiswa Asesi',
          email: email,
          message: pesan,
          subject: gmailSubject,
          from_name: 'EDTI Teknologi Pendidikan UPI',
          replyto: email,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitStatus('success');
        setStatusMessage(
          'Sukses! Formulir hasil asesmen telah berhasil dikirimkan via Web3Forms.'
        );
      } else {
        setSubmitStatus('error');
        setStatusMessage(result.message || 'Gagal mengirim form melalui Web3Forms.');
      }
    } catch {
      setSubmitStatus('error');
      setStatusMessage('Terjadi kesalahan jaringan saat mengirim via Web3Forms.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-stone-100 transition-colors cursor-pointer"
          title="Tutup Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="pb-4 mb-6 border-b border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
              <Mail className="w-4 h-4 text-indigo-600" />
              <span>Sistem Pengiriman Dokumen & Email Hasil EDTI</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
              Formulir Web3Forms & Pengiriman Gmail
            </h3>
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-stone-100 rounded-xl text-xs shrink-0 self-start sm:self-auto">
            <button
              onClick={() => setActiveTab('web3forms')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                activeTab === 'web3forms'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Form Web3Forms & Gmail
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                activeTab === 'preview'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Pratinjau Kotak Masuk
            </button>
          </div>
        </div>

        {/* TAB 1: FORM WEB3FORMS & GMAIL DIRECT */}
        {activeTab === 'web3forms' && (
          <div className="space-y-6">
            {/* Direct Answer Explanatory Banner: "Apakah bisa agar pengisi form mendapatkan hasil via Gmail?" */}
            <div className="p-4 rounded-2xl bg-amber-50/90 border border-amber-200 text-xs text-amber-950 space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-900">
                <Info className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Bagaimana Cara Responden Menerima Hasil di Gmail Mereka?</span>
              </div>
              <p className="leading-relaxed text-slate-700">
                Secara <em>default</em>, Web3Forms mengirimkan isi form ke email pemilik <strong>Access Key</strong> (admin/peneliti). Agar mahasiswa pengisi form <strong>langsung menerima hasilnya di Gmail mereka</strong>:
              </p>
              <ul className="list-disc list-inside space-y-1 text-slate-700">
                <li>
                  <strong>Fitur Autoresponder Web3Forms:</strong> Di dashboard Web3Forms akun Anda, aktifkan opsi <em>Autoresponder</em> agar sistem otomatis membalas email ke alamat asesi (<em>{email || 'email asesi'}</em>).
                </li>
                <li>
                  <strong>Tombol Buka di Gmail (1-Klik Instan):</strong> Mahasiswa dapat mengklik tombol <strong>"Buka Draf di Gmail Saya"</strong> di bawah untuk langsung menyimpan/mengirim rekap hasil ke kotak masuk Gmail mereka sendiri secara gratis tanpa perlu setup server!
                </li>
                <li>
                  <strong>Unduh Berkas PDF Resmi:</strong> Mahasiswa juga dapat mengunduh dokumen PDF ber-kop UPI sebagai salinan arsip resmi.
                </li>
              </ul>
            </div>

            {/* Submission Status Alerts */}
            {submitStatus === 'success' && (
              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{statusMessage}</span>
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900 flex items-center gap-2.5">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{statusMessage}</span>
              </div>
            )}

            {/* WEB3FORMS COMPLIANT FORM */}
            <form
              action="https://web3forms.com/submit"
              method="POST"
              onSubmit={handleWeb3FormsSubmit}
              className="space-y-4"
            >
              {/* Web3Forms Access Key (Locked / Non-editable) */}
              <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200">
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs sm:text-sm font-bold text-slate-800 flex items-center gap-1.5">
                    <Key className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Web3Forms Access Key</span>
                  </label>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-stone-200/80 text-slate-600 text-xs font-semibold">
                    <Lock className="w-3 h-3 text-slate-500" />
                    <span>Terkunci</span>
                  </span>
                </div>
                <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
                <input
                  type="text"
                  value={WEB3FORMS_ACCESS_KEY}
                  readOnly
                  disabled
                  aria-readonly="true"
                  tabIndex={-1}
                  className="w-full px-3 py-2.5 rounded-xl bg-stone-100 border border-stone-200 text-xs sm:text-sm text-slate-600 cursor-not-allowed select-none tabular-nums"
                />
                <span className="text-xs text-slate-500 mt-1.5 block">
                  *Access Key sistem sudah terpasang permanen dan tidak dapat diubah.
                </span>
              </div>

              {/* Input Nama & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 mb-1 block">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    name="nama"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Nama Anda"
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 mb-1 block">
                    Alamat Email (Gmail Asesi)
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Anda"
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white font-mono"
                  />
                </div>
              </div>

              {/* Textarea Pesan / Ringkasan Nilai */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-700">
                    Isi Pesan / Ringkasan Hasil Asesmen
                  </label>
                  <button
                    type="button"
                    onClick={handleCopyText}
                    className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{isCopied ? 'Tersalin!' : 'Salin Teks'}</span>
                  </button>
                </div>
                <textarea
                  name="pesan"
                  rows={7}
                  value={pesan}
                  onChange={(e) => setPesan(e.target.value)}
                  placeholder="Tulis pesan..."
                  required
                  className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-slate-800 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white leading-relaxed resize-y"
                />
              </div>

              {/* Actions row: Web3Forms Submit + Direct Gmail Open + Download PDF */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100">
                <div className="flex flex-wrap items-center gap-2">
                  {/* Direct Gmail Compose Link */}
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 text-xs font-semibold bg-rose-50 text-rose-800 hover:bg-rose-100 border border-rose-200 rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
                    title="Buka langsung draf rekap ini di web/app Gmail Anda"
                  >
                    <Mail className="w-3.5 h-3.5 text-rose-600" />
                    <span>Buka Draf di Gmail Saya</span>
                  </a>

                  {/* Official PDF Document button */}
                  <button
                    type="button"
                    onClick={onDownloadPdf}
                    className="px-3.5 py-2.5 text-xs font-semibold bg-stone-100 text-slate-700 hover:bg-stone-200 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh PDF</span>
                  </button>
                </div>

                {/* Primary Submit Button via Web3Forms */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Mengirimkan...' : 'Kirim via Web3Forms'}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 2: PRATINJAU KOTAK MASUK EMAIL */}
        {activeTab === 'preview' && (
          <div className="space-y-6">
            {/* Delivery Status Indicator Banner */}
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-emerald-950">
                    Laporan Hasil Disiapkan untuk Email!
                  </div>
                  <div className="text-[11px] text-emerald-800">
                    Ditujukan ke: <strong>{email || userData.email || 'mahasiswa@upi.edu'}</strong> pada {currentDate}
                  </div>
                </div>
              </div>

              <span className="px-2.5 py-1 text-[10px] font-mono font-bold bg-white text-emerald-800 rounded-lg border border-emerald-300">
                STATUS: READY
              </span>
            </div>

            {/* Email Message Preview Mockup */}
            <div className="rounded-2xl border border-stone-200 overflow-hidden bg-white shadow-xs">
              {/* Email Client Header */}
              <div className="bg-stone-50/80 px-4 py-3 border-b border-stone-200 text-xs space-y-1.5 font-sans">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-slate-400 w-16 inline-block">Pengirim:</span>
                    <strong className="text-slate-800">
                      EDTI UPI &lt;notifikasi-edti@upi.edu&gt;
                    </strong>
                  </div>
                  <span className="text-slate-400 font-mono text-[11px]">{currentDate}</span>
                </div>
                <div>
                  <span className="text-slate-400 w-16 inline-block">Kepada:</span>
                  <span className="text-slate-700 font-mono">{email || userData.email || 'mahasiswa@upi.edu'}</span>
                </div>
                <div>
                  <span className="text-slate-400 w-16 inline-block">Subjek:</span>
                  <span className="text-slate-900 font-semibold">
                    {gmailSubject}
                  </span>
                </div>
              </div>

              {/* Email Content Body */}
              <div className="p-5 sm:p-6 text-xs text-slate-700 space-y-4 leading-relaxed font-sans">
                <p>
                  Halo <strong className="text-slate-900">{nama || userData.name || 'Mahasiswa'}</strong>,
                </p>
                <p>
                  Terima kasih telah berpartisipasi dalam asesmen mandiri kesiapan profil lulusan pada platform{' '}
                  <strong>EDTI (EdTech Direction & Insight)</strong>, Program Studi Teknologi Pendidikan FIP UPI.
                </p>

                {/* Highlight Box inside Email */}
                <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-100 space-y-2">
                  <div className="text-[11px] font-mono font-bold text-indigo-700 uppercase">
                    Rekomendasi Utama Karier Anda:
                  </div>
                  <div className="text-base font-bold text-indigo-950">
                    {primaryProfile.number} : {primaryProfile.name} ({primaryProfile.code})
                  </div>
                  <div className="text-xs text-slate-600">
                    Tingkat Kesiapan:{' '}
                    <strong className="text-indigo-900 font-mono text-sm">
                      {(scores[primaryProfile.id] || 0).toFixed(1)}%
                    </strong>
                  </div>
                </div>

                <p>
                  Rekomendasi alternatif kedua Anda adalah{' '}
                  <strong>{secondaryProfile.name}</strong> dengan skor kesiapan{' '}
                  <span className="font-mono font-bold">
                    {(scores[secondaryProfile.id] || 0).toFixed(1)}%
                  </span>.
                </p>

                {/* PDF Attachment Simulation Card */}
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 text-xs">
                        Laporan_Resmi_EDTI_{nama.replace(/\s+/g, '_') || 'Mahasiswa'}.pdf
                      </div>
                      <div className="text-[10px] text-slate-400">
                        Dokumen Resmi Hasil Rekomendasi Karier (Ber-Kop UPI) · 1.2 MB
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={onDownloadPdf}
                    className="px-3 py-1.5 text-xs font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
