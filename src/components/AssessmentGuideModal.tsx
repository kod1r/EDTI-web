import React from 'react';
import { BookOpen, CheckCircle2, ClipboardList, Compass, HelpCircle, Lock, X } from 'lucide-react';

interface AssessmentGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStart?: () => void;
}

export const AssessmentGuideModal: React.FC<AssessmentGuideModalProps> = ({
  isOpen,
  onClose,
  onStart,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-stone-100 transition-colors cursor-pointer"
          aria-label="Tutup panduan"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="pb-4 mb-6 border-b border-stone-100 pr-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-semibold text-indigo-800 mb-2">
            <HelpCircle className="w-3.5 h-3.5 text-indigo-600" />
            <span>Panduan Pengerjaan Asesmen EDTI</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
            Cara Mengisi Lembar Asesmen Mandiri
          </h3>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            Ikuti 4 langkah singkat berikut agar hasil pemetaan profil lulusan, diagram radar, dan rekomendasi mata kuliah Anda akurat.
          </p>
        </div>

        {/* 4 Steps */}
        <div className="space-y-4 mb-6">
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-xl bg-slate-900 text-white text-sm font-bold flex items-center justify-center shrink-0">
              1
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Isi Identitas & Email Aktif</h4>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                Masukkan nama/inisial serta email aktif sebelum masuk ke soal agar ringkasan hasil dan lampiran PDF resmi dapat dikirimkan ke email Anda.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white text-sm font-bold flex items-center justify-center shrink-0">
              2
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Baca Setiap Pernyataan dengan Jujur</h4>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                Terdapat <strong>60 butir pernyataan</strong> (12 butir per profil lulusan TP UPI). <strong>Tidak ada jawaban benar atau salah</strong>—pilih kondisi yang paling menggambarkan diri Anda saat ini.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500 text-white text-sm font-bold flex items-center justify-center shrink-0">
              3
            </div>
            <div className="w-full">
              <h4 className="text-sm font-bold text-slate-900">Pilih Skala Kesesuaian (1 sampai 5)</h4>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 mt-2.5 text-xs">
                <div className="p-2 rounded-xl bg-white border border-stone-200">
                  <div className="font-bold text-slate-900">1</div>
                  <div className="text-slate-600">Sangat Tidak Sesuai</div>
                </div>
                <div className="p-2 rounded-xl bg-white border border-stone-200">
                  <div className="font-bold text-slate-900">2</div>
                  <div className="text-slate-600">Tidak Sesuai</div>
                </div>
                <div className="p-2 rounded-xl bg-white border border-stone-200">
                  <div className="font-bold text-slate-900">3</div>
                  <div className="text-slate-600">Cukup Sesuai</div>
                </div>
                <div className="p-2 rounded-xl bg-white border border-stone-200">
                  <div className="font-bold text-slate-900">4</div>
                  <div className="text-slate-600">Sesuai</div>
                </div>
                <div className="p-2 rounded-xl bg-white border border-stone-200">
                  <div className="font-bold text-slate-900">5</div>
                  <div className="text-slate-600">Sangat Sesuai</div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white text-sm font-bold flex items-center justify-center shrink-0">
              4
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <span>Lengkapi Semua 60 Soal untuk Membuka Hasil</span>
                <Lock className="w-3.5 h-3.5 text-emerald-700" />
              </h4>
              <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                Gunakan kotak <strong>Navigasi Nomor</strong> di bawah lembar soal atau tombol <strong>Ke Butir Kosong</strong> jika ada nomor yang terlewat. Setelah 60/60 terisi, tombol <strong>Lihat Hasil Asesmen</strong> akan otomatis terbuka beserta rekomendasi profesi, mata kuliah relevan, dan jalur MBKM.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
            <ClipboardList className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>Estimasi waktu pengisian: 5–7 menit</span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2.5 text-sm font-semibold text-slate-700 bg-stone-100 hover:bg-stone-200 rounded-xl transition-colors cursor-pointer"
            >
              Tutup
            </button>
            {onStart && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStart();
                }}
                className="flex-1 sm:flex-initial px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Mulai Mengisi</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
