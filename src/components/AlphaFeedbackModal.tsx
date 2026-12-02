import React, { useState } from 'react';
import { CheckCircle2, MessageSquarePlus, Send, Sparkles, Tag, X, ListFilter } from 'lucide-react';

interface AlphaFeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FeedbackEntry {
  id: string;
  category: string;
  author: string;
  note: string;
  date: string;
  status: 'Ditinjau' | 'Direncanakan' | 'Tercatat';
}

const INITIAL_FEEDBACK_LOG: FeedbackEntry[] = [
  {
    id: 'FB-01',
    category: 'Tampilan & Doodle Art',
    author: 'Validator Ahli Media',
    note: 'Tata letak dan warna soft sudah nyaman, mohon pertahankan kontras teks saat dicetak ke PDF.',
    date: 'Hari ini',
    status: 'Direncanakan',
  },
  {
    id: 'FB-02',
    category: 'Butir Asesmen',
    author: 'Mahasiswa Angkatan 2024',
    note: 'Pernyataan pada dimensi kompetensi praktisi sudah sangat jelas menggambarkan tugas mata kuliah.',
    date: 'Kemarin',
    status: 'Tercatat',
  },
  {
    id: 'FB-03',
    category: 'Rekomendasi Karier',
    author: 'Dosen Pembimbing',
    note: 'Pastikan kode profesi mengacu secara konsisten pada PermenPANRB dan profil lulusan APS-TPI.',
    date: '2 hari lalu',
    status: 'Ditinjau',
  },
];

export const AlphaFeedbackModal: React.FC<AlphaFeedbackModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [feedbackList, setFeedbackList] = useState<FeedbackEntry[]>(INITIAL_FEEDBACK_LOG);
  const [authorName, setAuthorName] = useState('');
  const [category, setCategory] = useState('Tampilan / UI & UX');
  const [note, setNote] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'form' | 'roadmap'>('form');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;

    const newEntry: FeedbackEntry = {
      id: `FB-${String(feedbackList.length + 1).padStart(2, '0')}`,
      category,
      author: authorName.trim() || 'Pengguna Mahasiswa',
      note: note.trim(),
      date: 'Baru saja',
      status: 'Tercatat',
    };

    setFeedbackList([newEntry, ...feedbackList]);
    setNote('');
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setActiveTab('roadmap');
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-stone-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="pb-4 mb-6 border-b border-stone-100">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-indigo-100 text-indigo-800 border border-indigo-300">
              Versi Beta v0.2
            </span>
            <span className="text-xs text-slate-400">·</span>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
              Uji Coba Terbuka & Evaluasi Kelayakan
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
            Pusat Masukan &amp; Log Revisi Versi Beta
          </h3>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            Website EDTI kini berada pada fase Beta (Tahap Develop-Disseminate Model 4D) dengan 60 butir asesmen terstandar. Masukan Anda membantu penyempurnaan sebelum rilis final v1.0.
          </p>

          {/* Tab Selector */}
          <div className="flex items-center gap-2 mt-4 pt-2">
            <button
              onClick={() => setActiveTab('form')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === 'form'
                  ? 'bg-slate-900 text-white'
                  : 'bg-stone-100 text-slate-600 hover:bg-stone-200'
              }`}
            >
              Kirim Masukan Perbaikan
            </button>
            <button
              onClick={() => setActiveTab('roadmap')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === 'roadmap'
                  ? 'bg-slate-900 text-white'
                  : 'bg-stone-100 text-slate-600 hover:bg-stone-200'
              }`}
            >
              Log Catatan Revisi ({feedbackList.length})
            </button>
          </div>
        </div>

        {/* Tab 1: Form Input */}
        {activeTab === 'form' && (
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSuccess && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Terima kasih! Masukan perbaikan Anda telah tercatat dalam log revisi tim peneliti.</span>
              </div>
            )}

            <div>
              <label className="text-xs font-bold text-slate-700 mb-1.5 block">
                Kategori Masukan / Bagian yang Perlu Diperbaiki:
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white"
              >
                <option value="Tampilan / UI & UX">Tampilan / UI & Doodle Art (Layout, Kerapian, Warna)</option>
                <option value="Butir Soal Asesmen">Butir Soal Asesmen (Kejelasan Kalimat, Skala Penilaian)</option>
                <option value="Diagram Radar & Skor">Perhitungan Skor & Visualisasi Diagram Radar</option>
                <option value="Rekomendasi Karier">Akurasi Rekomendasi Karier & Kode Profesi</option>
                <option value="Fitur Teknis / Bug">Fitur Teknis, Pengiriman Email & Unduh PDF</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 mb-1.5 block">
                Nama / Inisial Anda (Opsional):
              </label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Contoh: Mahasiswa TP 2024 / Validator Ahli"
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 mb-1.5 block">
                Rincian Masukan, Kritik, atau Saran Perbaikan:
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                required
                rows={3}
                placeholder="Tuliskan saran perbaikan secara spesifik, misalnya: tombol kurang jelas, butir nomor X membingungkan, dll."
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white resize-none"
              />
            </div>

            <div className="pt-3 border-t border-stone-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <span className="text-xs text-slate-500">
                Bahan penyempurnaan menuju Rilis Final v1.0
              </span>

              <button
                type="submit"
                className="w-full sm:w-auto px-5 py-2.5 text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Simpan Masukan Revisi</span>
              </button>
            </div>
          </form>
        )}

        {/* Tab 2: Roadmap & Log */}
        {activeTab === 'roadmap' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#FAF8F5] border border-stone-200 text-sm text-slate-700">
              <strong>Pencapaian &amp; Tindak Lanjut Versi Beta (Model 4D):</strong>
              <ul className="list-disc list-inside mt-2 space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <li>Instrumen lengkap 60 butir pernyataan (5 Profil × 4 Dimensi) dengan penguncian validasi pengisian penuh.</li>
                <li>Uji coba kelompok mahasiswa TP UPI untuk evaluasi System Usability Scale (SUS).</li>
                <li>Penyempurnaan pengiriman hasil via email &amp; cetak berkas PDF menuju rilis final v1.0.</li>
              </ul>
            </div>

            <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
              {feedbackList.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80 text-sm"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-500 tabular-nums">
                        {item.id}
                      </span>
                      <span className="font-semibold text-slate-900">{item.category}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded text-xs font-semibold bg-amber-100 text-amber-800">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{item.note}</p>
                  <div className="mt-1.5 text-xs text-slate-400 flex items-center justify-between">
                    <span>Oleh: {item.author}</span>
                    <span>{item.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
