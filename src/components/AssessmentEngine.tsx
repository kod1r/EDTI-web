import React, { useState } from 'react';
import {
  ASSESSMENT_INSTRUCTION,
  ASSESSMENT_QUESTIONS,
  GRADUATE_PROFILES,
  PRESET_PROFILES,
  AssessmentQuestion,
} from '../data/proposalData';
import { DoodlePencil } from './doodles/DoodleAssets';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  HelpCircle,
  Lock,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

interface AssessmentEngineProps {
  userAnswers: Record<number, number>;
  onAnswerChange: (questionId: number, value: number) => void;
  onComplete: () => void;
  onApplyPreset: (answers: Record<number, number>) => void;
  onReset: () => void;
}

const SCALE_LABELS = [
  {
    value: 1,
    label: 'Sangat Tidak Sesuai',
    short: '1',
    desc: 'Sangat tidak menggambarkan keadaan diri saya saat ini',
  },
  {
    value: 2,
    label: 'Tidak Sesuai',
    short: '2',
    desc: 'Kurang menggambarkan keadaan diri saya saat ini',
  },
  {
    value: 3,
    label: 'Cukup Sesuai',
    short: '3',
    desc: 'Cukup menggambarkan keadaan diri saya saat ini',
  },
  {
    value: 4,
    label: 'Sesuai',
    short: '4',
    desc: 'Menggambarkan keadaan diri saya dengan baik',
  },
  {
    value: 5,
    label: 'Sangat Sesuai',
    short: '5',
    desc: 'Sangat menggambarkan keadaan diri saya saat ini',
  },
];

export const AssessmentEngine: React.FC<AssessmentEngineProps> = ({
  userAnswers,
  onAnswerChange,
  onComplete,
  onApplyPreset,
  onReset,
}) => {
  // Current question index (0 to 59)
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isGuideExpanded, setIsGuideExpanded] = useState<boolean>(true);

  const currentQ: AssessmentQuestion = ASSESSMENT_QUESTIONS[currentIndex];
  const currentProfile = GRADUATE_PROFILES.find((p) => p.id === currentQ.profileId)!;
  const currentProfileQuestions = ASSESSMENT_QUESTIONS.filter(
    (q) => q.profileId === currentProfile.id
  );

  const answeredCount = Object.keys(userAnswers).length;
  const totalQuestions = ASSESSMENT_QUESTIONS.length;
  const progressPercent = Math.round((answeredCount / totalQuestions) * 100);
  const isAllAnswered = answeredCount === totalQuestions;

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleSelectProfileTab = (profileId: string) => {
    const firstIdx = ASSESSMENT_QUESTIONS.findIndex((q) => q.profileId === profileId);
    if (firstIdx !== -1) {
      setCurrentIndex(firstIdx);
    }
  };

  const handleJumpToUnanswered = () => {
    const firstEmptyIdx = ASSESSMENT_QUESTIONS.findIndex(
      (q) => userAnswers[q.id] === undefined
    );
    if (firstEmptyIdx !== -1) {
      setCurrentIndex(firstEmptyIdx);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-5">
      {/* Collapsible Panduan Pengerjaan & Official Instruction Card */}
      <div className="bg-indigo-50/80 rounded-2xl border border-indigo-200/90 shadow-2xs overflow-hidden">
        <button
          type="button"
          onClick={() => setIsGuideExpanded((prev) => !prev)}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-indigo-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm sm:text-base font-bold text-indigo-950">
                Panduan Pengerjaan & Instruksi Pengisian
              </div>
              <p className="text-xs sm:text-sm text-indigo-800/80 mt-0.5">
                {isGuideExpanded
                  ? 'Baca panduan singkat sebelum mengisi 60 pernyataan (estimasi 5–7 menit).'
                  : 'Ketuk untuk melihat tata cara pengisian, arti skala 1–5, & tips pengerjaan.'}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-indigo-200 text-xs sm:text-sm font-semibold text-indigo-800 shrink-0">
            <span className="hidden sm:inline">{isGuideExpanded ? 'Tutup' : 'Buka Panduan'}</span>
            {isGuideExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </button>

        {isGuideExpanded && (
          <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-indigo-200/60 space-y-4">
            <div className="p-3.5 rounded-xl bg-white border border-indigo-100 space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                Pertanyaan Utama Asesmen:
              </div>
              <p className="text-sm sm:text-base font-semibold text-slate-900">
                “{ASSESSMENT_INSTRUCTION.prompt}”
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                {ASSESSMENT_INSTRUCTION.guide}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
              <div className="p-3 rounded-xl bg-white/90 border border-indigo-100">
                <div className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span>1. Jujur & Apa Adanya</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Tidak ada jawaban benar atau salah. Jawab sesuai kondisi diri Anda saat ini, bukan yang dianggap ideal.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white/90 border border-indigo-100">
                <div className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>2. Otomatis Berlanjut</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Saat memilih angka 1–5, sistem otomatis berpindah ke butir berikutnya. Gunakan nomor di bawah untuk meninjau ulang.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white/90 border border-indigo-100">
                <div className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>3. Wajib Lengkap 60/60</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Seluruh 60 butir harus terisi agar diagram radar, rekomendasi profesi, & mata kuliah relevan dapat dibuka.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Top Banner with Quick Preset Selectors for Fast Demonstration */}
      <div className="p-4 bg-white/90 backdrop-blur-sm rounded-2xl border border-stone-200 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Simulasi Cepat untuk Evaluasi & Uji Coba</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
              Klik preset profil mahasiswa untuk menguji hasil radar dan rekomendasi secara instan:
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PRESET_PROFILES.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => onApplyPreset(preset.answers)}
                className="px-3 py-2 text-xs sm:text-sm font-medium bg-stone-100 hover:bg-stone-200 text-slate-800 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                title={preset.name}
              >
                Preset {idx + 1}: {preset.badge}
              </button>
            ))}
            <button
              onClick={onReset}
              className="px-3 py-2 text-xs sm:text-sm font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              title="Reset Semua Jawaban ke 0%"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Jawaban (0%)</span>
            </button>
          </div>
        </div>
      </div>

      {/* 5-Profile Quick Section Switcher */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {GRADUATE_PROFILES.map((prof) => {
          const profQuestions = ASSESSMENT_QUESTIONS.filter((q) => q.profileId === prof.id);
          const profAnswered = profQuestions.filter((q) => userAnswers[q.id] !== undefined).length;
          const isCurrentProf = prof.id === currentProfile.id;
          const isProfComplete = profAnswered === profQuestions.length;

          return (
            <button
              key={prof.id}
              onClick={() => handleSelectProfileTab(prof.id)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                isCurrentProf
                  ? 'bg-white border-indigo-500 ring-2 ring-indigo-500/20 shadow-xs'
                  : 'bg-white/80 hover:bg-white border-stone-200 text-slate-600'
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-1.5">
                <span
                  className="px-2 py-0.5 rounded text-xs font-bold tabular-nums"
                  style={{ backgroundColor: prof.color.pillBg, color: prof.color.text }}
                >
                  {prof.number}
                </span>
                <span
                  className={`text-xs font-semibold tabular-nums ${
                    isProfComplete ? 'text-emerald-600' : 'text-slate-500'
                  }`}
                >
                  {profAnswered}/{profQuestions.length}
                </span>
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug line-clamp-2">
                {prof.name.replace('Teknologi Pendidikan', 'TP')}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Assessment Card */}
      <div className="relative bg-white rounded-3xl p-5 sm:p-8 border border-stone-200 shadow-sm overflow-hidden">
        {/* Floating playful doodle in card corner */}
        <div className="absolute -top-3 -right-3 opacity-45 pointer-events-none hidden sm:block">
          <DoodlePencil size={52} />
        </div>

        {/* Header: Progress & Active Dimension */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-stone-100">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600 font-medium">
              <span className="text-slate-900 font-bold tabular-nums">
                Pernyataan {currentIndex + 1} / {totalQuestions}
              </span>
              <span aria-hidden="true">·</span>
              <span
                className="px-2.5 py-0.5 rounded-lg text-xs sm:text-sm font-semibold"
                style={{
                  backgroundColor: currentProfile.color.pillBg,
                  color: currentProfile.color.text,
                }}
              >
                {currentProfile.number} : {currentProfile.name}
              </span>
              <span aria-hidden="true">·</span>
              <span className="px-2.5 py-0.5 rounded-lg bg-stone-100 text-slate-700 font-semibold text-xs sm:text-sm">
                Dimensi: {currentQ.dimension}
              </span>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="w-full sm:w-56 flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs sm:text-sm text-slate-600">
              <span>Progres ({answeredCount}/{totalQuestions})</span>
              <span className="font-bold text-slate-800 tabular-nums">{progressPercent}%</span>
            </div>
            <div className="w-full h-2.5 bg-stone-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-linear-to-r from-blue-500 via-indigo-500 to-amber-500 transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Question Statement Body */}
        <div className="my-6 sm:my-8">
          <div className="text-xs sm:text-sm font-medium text-slate-500 mb-2">
            {ASSESSMENT_INSTRUCTION.prompt}
          </div>
          <h3 className="text-lg sm:text-2xl font-bold text-slate-900 leading-snug">
            “{currentQ.text}”
          </h3>
          <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
            Keterangan: {currentQ.subtext}
          </p>
        </div>

        {/* 5-Point Likert Scale Selection */}
        <div className="space-y-3 mb-7">
          <div className="text-xs sm:text-sm font-semibold text-slate-600 mb-2">
            Pilih skala 1 sampai 5 yang paling sesuai dengan diri Anda:
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
            {SCALE_LABELS.map((item) => {
              const isSelected = userAnswers[currentQ.id] === item.value;
              return (
                <button
                  key={item.value}
                  onClick={() => {
                    onAnswerChange(currentQ.id, item.value);
                    // Auto advance after brief pause if not last
                    if (currentIndex < totalQuestions - 1) {
                      setTimeout(() => {
                        setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1));
                      }, 220);
                    }
                  }}
                  className={`group relative p-3.5 sm:p-4 rounded-2xl text-left border transition-all duration-200 flex sm:flex-col items-center sm:items-start justify-between gap-3 sm:gap-2 cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50/80 border-blue-500 ring-2 ring-blue-500/20 text-slate-900 shadow-xs'
                      : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50/80 text-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between sm:w-full gap-2">
                    <span
                      className={`w-8 h-8 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-sm font-bold tabular-nums shrink-0 ${
                        isSelected
                          ? 'bg-blue-600 text-white'
                          : 'bg-stone-100 text-slate-700 group-hover:bg-stone-200'
                      }`}
                    >
                      {item.value}
                    </span>
                    {isSelected && <Check className="w-4 h-4 text-blue-600 hidden sm:block" />}
                  </div>

                  <div className="flex-1">
                    <div className="text-sm font-semibold text-slate-900 leading-tight">
                      {item.label}
                    </div>
                    <div className="text-xs text-slate-600 mt-1 leading-normal">
                      {item.desc}
                    </div>
                  </div>

                  {isSelected && <Check className="w-5 h-5 text-blue-600 sm:hidden shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Action Row */}
        <div className="pt-5 border-t border-stone-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex items-center justify-between sm:justify-start gap-2.5">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium rounded-xl border transition-colors ${
                currentIndex === 0
                  ? 'border-stone-200 text-stone-300 cursor-not-allowed'
                  : 'border-stone-200 text-slate-700 hover:bg-stone-100 cursor-pointer'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            <button
              onClick={handleNext}
              disabled={currentIndex === totalQuestions - 1}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium rounded-xl border transition-colors ${
                currentIndex === totalQuestions - 1
                  ? 'border-stone-200 text-stone-300 cursor-not-allowed'
                  : 'border-stone-200 text-slate-700 hover:bg-stone-100 cursor-pointer'
              }`}
            >
              <span>Berikutnya</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Finish & View Results CTA (strictly locked until all 60 items are answered) */}
          <div className="flex flex-wrap items-center justify-end gap-2.5">
            {!isAllAnswered && answeredCount > 0 && (
              <button
                type="button"
                onClick={handleJumpToUnanswered}
                className="px-4 py-3 text-sm font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl transition-colors cursor-pointer"
              >
                Ke Butir Kosong
              </button>
            )}

            {isAllAnswered ? (
              <button
                type="button"
                onClick={onComplete}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl transition-all shadow-xs cursor-pointer bg-slate-900 hover:bg-slate-800 text-white"
              >
                <span>Lihat Hasil Asesmen</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl bg-stone-100 text-slate-500 border border-stone-200 cursor-not-allowed"
                title="Isi seluruh 60 pernyataan terlebih dahulu untuk melanjutkan ke halaman hasil"
              >
                <Lock className="w-4 h-4 shrink-0" />
                <span>Lengkapi Semua Soal ({answeredCount}/{totalQuestions})</span>
              </button>
            )}
          </div>
        </div>

        {/* Clean, Uniform 12-Column Question Number Navigator */}
        <div className="mt-5 p-4 rounded-2xl bg-stone-50/90 border border-stone-200/80 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
            <span className="font-semibold text-slate-800">
              Navigasi Nomor · {currentProfile.number} ({currentProfileQuestions[0].id}–
              {currentProfileQuestions[currentProfileQuestions.length - 1].id})
            </span>
            <div className="flex items-center gap-3 text-xs text-slate-600">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-blue-600 inline-block" />
                Aktif
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-emerald-200 border border-emerald-400 inline-block" />
                Terisi
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-white border border-stone-300 inline-block" />
                Kosong
              </span>
            </div>
          </div>

          <div className="grid grid-cols-6 sm:grid-cols-12 gap-2">
            {currentProfileQuestions.map((q) => {
              const idx = ASSESSMENT_QUESTIONS.findIndex((item) => item.id === q.id);
              const isAnswered = userAnswers[q.id] !== undefined;
              const isCurrent = currentIndex === idx;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-10 sm:h-9 rounded-xl text-sm font-semibold tabular-nums flex items-center justify-center transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-blue-600 text-white ring-2 ring-blue-300 shadow-2xs'
                      : isAnswered
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 hover:bg-emerald-200/70'
                      : 'bg-white text-slate-600 border border-stone-200 hover:border-stone-300 hover:text-slate-900'
                  }`}
                  title={`Pernyataan ${q.id} (${q.dimension})`}
                >
                  {q.id}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
