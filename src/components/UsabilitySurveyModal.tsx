import React, { useState } from 'react';
import { SUS_QUESTIONS } from '../data/proposalData';
import { Award, CheckCircle, RotateCcw, Sparkles, X } from 'lucide-react';

interface UsabilitySurveyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UsabilitySurveyModal: React.FC<UsabilitySurveyModalProps> = ({
  isOpen,
  onClose,
}) => {
  // Default values set to good responses (all 4s and 5s for positive, 1s and 2s for negative)
  const [answers, setAnswers] = useState<Record<number, number>>({
    1: 5,
    2: 1,
    3: 5,
    4: 1,
    5: 4,
    6: 1,
    7: 5,
    8: 1,
    9: 5,
    10: 1,
  });

  const [submitted, setSubmitted] = useState<boolean>(false);

  if (!isOpen) return null;

  // Calculate SUS Score
  // Brooke (1996) standard formula:
  // Odd items (1, 3, 5, 7, 9): score - 1
  // Even items (2, 4, 6, 8, 10): 5 - score
  // Sum * 2.5 = SUS score out of 100
  let totalScoreContribution = 0;
  SUS_QUESTIONS.forEach((q) => {
    const val = answers[q.id] || 3;
    if (q.positive) {
      totalScoreContribution += val - 1;
    } else {
      totalScoreContribution += 5 - val;
    }
  });
  const susScore = totalScoreContribution * 2.5;

  const getSusRating = (score: number) => {
    if (score >= 80.3) return { grade: 'A (Sangat Layak / Unggul)', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
    if (score >= 68) return { grade: 'B (Layak / Di Atas Rata-rata Standar Sauro & Lewis)', color: 'text-blue-700 bg-blue-50 border-blue-200' };
    if (score >= 51) return { grade: 'C (Cukup / Marginal)', color: 'text-amber-700 bg-amber-50 border-amber-200' };
    return { grade: 'D/F (Kurang Layak / Perlu Perbaikan)', color: 'text-rose-700 bg-rose-50 border-rose-200' };
  };

  const rating = getSusRating(susScore);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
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
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
            <Award className="w-4 h-4 text-amber-500" />
            <span>Instrumen Validasi & Uji Coba Pengguna (Proposal Tabel 2.6)</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
            Angket Respon Pengguna & System Usability Scale (SUS)
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Mengacu pada konstruksi Davis (1989) & Brooke (1996) dengan skor acuan rata-rata kelayakan 68 (Sauro & Lewis, 2016).
          </p>
        </div>

        {/* Live Score Preview Bar */}
        <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs sm:text-sm text-slate-500 font-medium">Skor Kegunaan Sistem (SUS) Terkalkulasi:</div>
            <div className="flex flex-wrap items-center gap-2.5 mt-1">
              <span className="text-2xl font-bold text-indigo-700 tabular-nums">{susScore.toFixed(1)}</span>
              <span className="text-xs text-slate-400">/ 100</span>
              <span className={`text-xs px-2.5 py-0.5 rounded-md font-semibold border ${rating.color}`}>
                {rating.grade}
              </span>
            </div>
          </div>
          <div className="text-xs text-slate-500 max-w-xs sm:text-right">
            Skor acuan minimal kelayakan: <strong>68.0</strong>. Produk dinyatakan layak jika mencapai &ge; 61% (Riduwan, 2012).
          </div>
        </div>

        {/* Questions list */}
        <div className="space-y-4 mb-8">
          {SUS_QUESTIONS.map((q) => {
            const currentVal = answers[q.id] || 3;
            return (
              <div key={q.id} className="p-4 rounded-2xl bg-[#FAF8F5] border border-stone-200">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className="text-sm font-semibold text-slate-800 leading-snug">
                    {q.id}. {q.text}
                  </span>
                  <span className="text-xs text-slate-400 shrink-0">
                    {q.positive ? '(Positif)' : '(Negatif)'}
                  </span>
                </div>

                {/* 1 - 5 Radio row */}
                <div className="grid grid-cols-5 gap-1.5 text-center">
                  {[1, 2, 3, 4, 5].map((val) => {
                    const isChecked = currentVal === val;
                    return (
                      <button
                        key={val}
                        onClick={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            [q.id]: val,
                          }))
                        }
                        className={`py-2 rounded-lg text-sm font-semibold border transition-colors cursor-pointer tabular-nums ${
                          isChecked
                            ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                            : 'bg-white text-slate-600 border-stone-200 hover:bg-stone-50'
                        }`}
                      >
                        {val}
                      </button>
                    );
                  })}
                </div>
                <div className="flex justify-between text-xs text-slate-500 mt-1.5 px-1">
                  <span>1 (Sangat Tidak Setuju)</span>
                  <span>5 (Sangat Setuju)</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
          <button
            onClick={() =>
              setAnswers({
                1: 5, 2: 1, 3: 5, 4: 1, 5: 4, 6: 1, 7: 5, 8: 1, 9: 5, 10: 1,
              })
            }
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Respons</span>
          </button>

          <button
            onClick={() => {
              setSubmitted(true);
              setTimeout(() => {
                onClose();
              }, 1200);
            }}
            className="px-5 py-2.5 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-xs transition-colors"
          >
            {submitted ? 'Tersimpan! Terima Kasih' : 'Simpan Skor Respon'}
          </button>
        </div>
      </div>
    </div>
  );
};
