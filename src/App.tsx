import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  GRADUATE_PROFILES,
  ASSESSMENT_QUESTIONS,
  RESEARCH_FINDINGS,
  RESEARCH_TEAM,
  PRESET_PROFILES,
} from './data/proposalData';
import {
  DoodleLightbulb,
  DoodlePaperPlane,
  DoodleRocket,
  DoodlePencil,
  DoodleMortarboard,
  DoodleSparkle,
  DoodleCurlyArrow,
  DoodleScribbleUnderline,
  FloatingDoodleCanvas,
} from './components/doodles/DoodleAssets';
import { RadarChart } from './components/RadarChart';
import { PreAssessmentForm, UserRegistrationData } from './components/PreAssessmentForm';
import { AssessmentEngine } from './components/AssessmentEngine';
import { ResultsDashboard } from './components/ResultsDashboard';
import { ProfileExplorer } from './components/ProfileExplorer';
import { ResearchInsights } from './components/ResearchInsights';
import { UsabilitySurveyModal } from './components/UsabilitySurveyModal';
import { AlphaFeedbackModal } from './components/AlphaFeedbackModal';
import { AssessmentGuideModal } from './components/AssessmentGuideModal';
import {
  ArrowRight,
  BarChart2,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  FileText,
  HelpCircle,
  Lock,
  Mail,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  UserCheck,
  Users,
} from 'lucide-react';

export default function App() {
  // Current active view: 'landing' | 'pre-assessment' | 'assessment' | 'results'
  const [activeView, setActiveView] = useState<'landing' | 'pre-assessment' | 'assessment' | 'results'>('landing');
  const [isAlphaFeedbackOpen, setIsAlphaFeedbackOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  // Student registration data (starts completely empty)
  const [userData, setUserData] = useState<UserRegistrationData>({
    name: '',
    email: '',
    nim: '',
    cohort: '',
    relevantExperience: [],
    consentGiven: false,
  });

  // User answers map: starts empty so assessment starts from 0
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [showSampleRadar, setShowSampleRadar] = useState(false);

  const [isSurveyOpen, setIsSurveyOpen] = useState(false);
  const [doodleIntensity, setDoodleIntensity] = useState<'normal' | 'low'>('normal');

  const answeredCount = Object.keys(userAnswers).length;
  const totalQuestions = ASSESSMENT_QUESTIONS.length;
  const hasUserAnswers = answeredCount > 0;
  const isAssessmentComplete = answeredCount === totalQuestions;

  // Compute profile percentage scores based on proposal rule:
  // P = (sum_user_scores / sum_max_scores) * 100%
  // Each profile has 4 items with max 5 each = 20 max score.
  const calculateScores = (): Record<string, number> => {
    const calculated: Record<string, number> = {};

    GRADUATE_PROFILES.forEach((profile) => {
      const profileQuestions = ASSESSMENT_QUESTIONS.filter(
        (q) => q.profileId === profile.id
      );
      const maxScore = profileQuestions.length * 5;

      if (!hasUserAnswers) {
        calculated[profile.id] = 0;
      } else {
        const actualScore = profileQuestions.reduce((acc, q) => {
          return acc + (userAnswers[q.id] || 0);
        }, 0);
        calculated[profile.id] = (actualScore / maxScore) * 100;
      }
    });

    return calculated;
  };

  const scores = calculateScores();

  // Baseline sample scores for the landing page teaser preview
  const getSampleScores = (): Record<string, number> => {
    const sample: Record<string, number> = {};
    const presetAnswers = PRESET_PROFILES[0].answers as Record<number, number>;
    GRADUATE_PROFILES.forEach((profile) => {
      const profileQuestions = ASSESSMENT_QUESTIONS.filter(
        (q) => q.profileId === profile.id
      );
      const maxScore = profileQuestions.length * 5;
      const actualScore = profileQuestions.reduce((acc, q) => {
        return acc + (presetAnswers[q.id] || 3);
      }, 0);
      sample[profile.id] = (actualScore / maxScore) * 100;
    });
    return sample;
  };

  // By default, radar starts completely at 0% (reset), only shows sample if explicitly toggled
  const teaserScores = hasUserAnswers
    ? scores
    : showSampleRadar
    ? getSampleScores()
    : scores;

  const handleAnswerChange = (questionId: number, value: number) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleGoToPreAssessment = () => {
    setActiveView('pre-assessment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePreAssessmentSubmit = (data: UserRegistrationData) => {
    setUserData(data);
    setActiveView('assessment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteAssessment = () => {
    if (!isAssessmentComplete) return;
    setActiveView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyPreset = (presetAnswers: Record<number, number>) => {
    setUserAnswers(presetAnswers);
  };

  const handleResetAnswers = () => {
    setUserAnswers({});
  };

  const isDedicatedMode = activeView === 'pre-assessment' || activeView === 'assessment';

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-slate-800 flex flex-col selection:bg-amber-200 selection:text-slate-900 relative">
      {/* Dynamic Ambient Floating Doodle Canvas */}
      {doodleIntensity === 'normal' && <FloatingDoodleCanvas />}

      {/* TOP BAR CONTRACT */}
      {!isDedicatedMode ? (
        <header className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-stone-200/80 px-4 sm:px-10 py-3.5 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Wordmark with Beta badge */}
          <button
            onClick={() => {
              setActiveView('landing');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 text-left group shrink-0 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-slate-900 text-white font-bold text-sm flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              E
            </div>
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap">
                EDTI <span className="font-normal text-slate-400 text-xs sm:text-sm">· UPI</span>
              </span>
              <span className="px-2 py-0.5 text-xs font-bold uppercase tracking-wider bg-indigo-100 text-indigo-900 rounded-md border border-indigo-300">
                Beta v0.2
              </span>
            </div>
          </button>

          {/* Zone 2: 4–5 single-line clean text navigation links */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-slate-600">
            <button
              onClick={() => {
                setActiveView('landing');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Beranda
            </button>
            <a
              href="#profil-lulusan"
              onClick={() => setActiveView('landing')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              5 Profil Lulusan
            </a>
            <button
              onClick={handleGoToPreAssessment}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Asesmen Mandiri
            </button>
            <button
              onClick={() => setActiveView('results')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'results' ? 'text-slate-950 font-bold' : ''
              }`}
            >
              Diagram Radar
            </button>
            <a
              href="#riset-data"
              onClick={() => setActiveView('landing')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Data Riset Mahasiswa
            </a>
          </nav>

          {/* Zone 3: 1 primary action + Beta Feedback */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setIsAlphaFeedbackOpen(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-900 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200/90 rounded-xl transition-colors whitespace-nowrap shrink-0"
              title="Kirim saran atau laporkan bagian yang perlu diperbaiki"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
              <span>Masukan Beta</span>
            </button>
            <button
              onClick={handleGoToPreAssessment}
              className="px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-all shadow-xs whitespace-nowrap shrink-0 flex items-center gap-2"
            >
              <span>Mulai Asesmen Diri</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>
      ) : (
        /* DEDICATED ASSESSMENT PORTAL TOP BAR */
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 px-4 sm:px-10 py-3.5 flex items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-bold text-sm flex items-center justify-center shadow-xs shrink-0">
              E
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs sm:text-sm font-bold text-slate-900">
                  Portal Asesmen Mandiri EDTI
                </span>
                <span className="px-2 py-0.5 text-xs font-bold uppercase bg-indigo-100 text-indigo-800 rounded border border-indigo-300">
                  Beta v0.2
                </span>
              </div>
              <div className="text-xs text-slate-500 hidden sm:block">
                Teknologi Pendidikan FIP Universitas Pendidikan Indonesia
              </div>
            </div>
          </div>

          {/* Step Progress Pill */}
          <div className="hidden sm:flex items-center gap-2 text-xs font-medium">
            <span
              className={`px-2.5 py-1 rounded-lg flex items-center gap-1.5 ${
                activeView === 'pre-assessment'
                  ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-200'
                  : 'text-slate-400'
              }`}
            >
              <span>1. Identitas & Email</span>
            </span>
            <span className="text-slate-300">→</span>
            <span
              className={`px-2.5 py-1 rounded-lg flex items-center gap-1.5 ${
                activeView === 'assessment'
                  ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-200'
                  : 'text-slate-400'
              }`}
            >
              <span>2. Lembar Asesmen (60 Soal)</span>
            </span>
            <span className="text-slate-300">→</span>
            <span className="text-slate-400 px-2 py-1">3. Hasil & PDF</span>
          </div>

          <div>
            <button
              onClick={() => setActiveView('landing')}
              className="text-xs font-medium text-slate-500 hover:text-slate-800 px-3 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-50 transition-colors"
            >
              Keluar ke Beranda
            </button>
          </div>
        </header>
      )}

      {/* Main Page Body with Smooth Fade-in / Fade-out View Transitions */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <AnimatePresence mode="wait">
          {/* VIEW 1: HERO & LANDING */}
          {activeView === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-16"
            >
              {/* HERO SECTION with Motion Graphics Illusion and Dribbble Aesthetic */}
              <section className="relative pt-4 sm:pt-10 pb-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  {/* Left Hero Column: Headline & Value Proposition (7 cols) */}
                  <div className="lg:col-span-7 space-y-6">
                    {/* Subtle editorial kicker badge */}
                    <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-stone-200/90 text-xs sm:text-sm text-slate-600 shadow-xs">
                      <Sparkles className="w-4 h-4 text-indigo-500 shrink-0" />
                      <span>EdTech Direction &amp; Insight (EDTI) · Versi Beta (v0.2)</span>
                      <span className="text-slate-300 hidden sm:inline">|</span>
                      <span className="font-semibold text-indigo-800">Uji Coba Terbuka UPI</span>
                    </div>

                    {/* Main Display Headline */}
                    <div className="relative">
                      <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                        Temukan Arah Kariermu di{' '}
                        <span className="relative inline-block text-indigo-600">
                          Teknologi Pendidikan
                          <span className="absolute -bottom-2 left-0 w-full block">
                            <DoodleScribbleUnderline color="#F59E0B" className="w-full h-4" />
                          </span>
                        </span>
                      </h1>

                      {/* Subtle callout */}
                      <div className="absolute -top-7 -right-2 sm:right-10 hidden sm:flex items-center gap-1.5 text-amber-700 text-sm font-semibold -rotate-3 pointer-events-none">
                        <span>Ukur potensimu instan!</span>
                        <DoodleSparkle size={18} color="#D97706" />
                      </div>
                    </div>

                    {/* Subtitle with high legibility */}
                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                      Platform asesmen diri cerdas untuk memetakan kesiapanmu terhadap{' '}
                      <strong className="text-slate-900 font-semibold">5 Profil Lulusan Resmi</strong>{' '}
                      Teknologi Pendidikan UPI. Dapatkan umpan balik instan, visualisasi diagram radar,
                      rekomendasi karier serta mata kuliah relevan yang langsung dikirimkan ke emailmu dalam format PDF resmi.
                    </p>

                    {/* Clean Consolidated Notice Card: Beta Phase + Email Delivery */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-white/95 border border-stone-200/90 shadow-xs space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded font-bold text-xs bg-indigo-100 text-indigo-900 border border-indigo-300">
                            BETA v0.2
                          </span>
                          <span className="text-xs sm:text-sm text-slate-700 font-medium">
                            Tahap Uji Coba Terbuka &amp; Evaluasi Kelayakan (Model 4D)
                          </span>
                        </div>
                        <button
                          onClick={() => setIsAlphaFeedbackOpen(true)}
                          className="text-xs sm:text-sm font-semibold text-indigo-700 hover:text-indigo-950 flex items-center gap-1 hover:underline underline-offset-2 cursor-pointer"
                        >
                          <span>Beri Masukan / Revisi</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="pt-2.5 border-t border-stone-100 flex items-start sm:items-center gap-3 text-xs sm:text-sm text-slate-600">
                        <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                          <Mail className="w-4 h-4" />
                        </div>
                        <p className="leading-relaxed">
                          <strong className="text-slate-800 font-semibold">Pengiriman Berkas PDF:</strong> Masukkan email aktif pada formulir sebelum asesmen untuk menerima salinan PDF ringkasan nilai dan rekomendasi karier.
                        </p>
                      </div>
                    </div>

                    {/* Primary & Secondary Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        onClick={handleGoToPreAssessment}
                        className="w-full sm:w-auto px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 group cursor-pointer"
                      >
                        <span>Mulai Asesmen Diri</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </button>

                      <button
                        onClick={() => setIsGuideOpen(true)}
                        className="flex-1 sm:flex-initial px-4 py-3 text-sm font-semibold text-indigo-900 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-2xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4 text-indigo-600" />
                        <span>Panduan Pengerjaan</span>
                      </button>

                      <button
                        onClick={() => {
                          if (isAssessmentComplete) {
                            setActiveView('results');
                          } else if (hasUserAnswers) {
                            setActiveView('assessment');
                          } else {
                            handleGoToPreAssessment();
                          }
                        }}
                        className="flex-1 sm:flex-initial px-4 py-3 text-sm font-semibold text-slate-700 bg-white hover:bg-stone-50 border border-stone-200 rounded-2xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <BarChart2 className="w-4 h-4 text-indigo-600" />
                        <span>
                          {isAssessmentComplete
                            ? 'Lihat Hasil Saya'
                            : hasUserAnswers
                            ? `Lanjutkan (${answeredCount}/${totalQuestions})`
                            : 'Lihat Simulasi Radar'}
                        </span>
                      </button>

                      <button
                        onClick={() => setIsSurveyOpen(true)}
                        className="px-4 py-3 text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-white rounded-2xl transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <HelpCircle className="w-4 h-4 text-amber-600" />
                        <span>Uji Kelayakan (SUS)</span>
                      </button>
                    </div>

                    {/* Trust & Quantitative Proof Line */}
                    <div className="pt-4 border-t border-stone-200/80 flex flex-wrap items-center justify-center gap-y-2.5 gap-x-6 text-xs sm:text-sm text-slate-600 text-center w-full">
                      <div className="flex items-center justify-center gap-1.5 shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Data 201 Mahasiswa TP UPI</span>
                      </div>
                      <div className="flex items-center justify-center gap-1.5 shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>5 Profil Standar PermenPANRB</span>
                      </div>
                      <div className="flex items-center justify-center gap-1.5 shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Diagram Radar Interaktif</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Hero Column: Interactive Teaser Card with Live Mini Radar (5 cols) */}
                  <div className="lg:col-span-5 relative mt-8 lg:mt-0">
                    {/* Centered playful callout pill */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 hidden md:flex items-center justify-center gap-1.5 px-3.5 py-1 bg-amber-50 border border-amber-200/90 rounded-full shadow-2xs pointer-events-none z-10 whitespace-nowrap">
                      <span className="text-xs font-semibold text-amber-900">
                        Interaktif &amp; Real-Time!
                      </span>
                      <DoodleSparkle size={14} color="#D97706" />
                    </div>

                    {/* Main Preview Card */}
                    <div className="bg-white rounded-3xl p-5 sm:p-6 border border-stone-200 shadow-md relative overflow-hidden">
                      <div className="flex items-center justify-between gap-2 pb-3 mb-2 border-b border-stone-100">
                        <div>
                          <div className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                            {isAssessmentComplete
                              ? 'HASIL ASESMEN PRIBADI'
                              : hasUserAnswers
                              ? `PROGRES ASESMEN (${answeredCount}/${totalQuestions})`
                              : showSampleRadar
                              ? 'CONTOH SIMULASI SAMPEL'
                              : 'STATUS RADAR: 0% (BERSIH)'}
                          </div>
                          <div className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                            {isAssessmentComplete
                              ? 'Pemetaan 5 Profil Lulusan'
                              : hasUserAnswers
                              ? 'Pengisian Sedang Berlangsung'
                              : showSampleRadar
                              ? 'Contoh Poligon Kesiapan'
                              : 'Diagram Radar 5 Profil Lulusan'}
                          </div>
                        </div>
                        <span className={`px-2.5 py-1 rounded-md text-xs font-bold tabular-nums shrink-0 ${
                          isAssessmentComplete
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : hasUserAnswers
                            ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                            : showSampleRadar
                            ? 'bg-amber-50 text-amber-800 border border-amber-200'
                            : 'bg-stone-100 text-slate-500 border border-stone-200'
                        }`}>
                          {isAssessmentComplete
                            ? '60/60 Lengkap'
                            : hasUserAnswers
                            ? `${answeredCount}/${totalQuestions} Terisi`
                            : showSampleRadar
                            ? 'Simulasi'
                            : '0.0% Bersih'}
                        </span>
                      </div>

                      {/* Compact Interactive Radar */}
                      <div className="py-1">
                        <RadarChart profiles={GRADUATE_PROFILES} scores={teaserScores} />
                      </div>

                      <div className="mt-3 pt-3 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                        <div className="text-xs text-slate-500">
                          {isAssessmentComplete ? (
                            <span className="text-emerald-700 font-medium">✓ Seluruh 60 butir selesai diisi.</span>
                          ) : hasUserAnswers ? (
                            <span className="text-indigo-700 font-medium">Lengkapi sisa {totalQuestions - answeredCount} butir untuk buka hasil.</span>
                          ) : showSampleRadar ? (
                            <button
                              onClick={() => setShowSampleRadar(false)}
                              className="text-amber-700 hover:text-amber-900 font-semibold underline underline-offset-2 flex items-center gap-1"
                            >
                              <span>↺ Kembalikan ke 0% (Status Bersih)</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => setShowSampleRadar(true)}
                              className="text-slate-500 hover:text-slate-900 underline underline-offset-2 flex items-center gap-1"
                            >
                              <span>👁️ Lihat Contoh Poligon Simulasi</span>
                            </button>
                          )}
                        </div>

                        <button
                          onClick={() => {
                            if (isAssessmentComplete) {
                              setActiveView('results');
                            } else if (hasUserAnswers) {
                              setActiveView('assessment');
                            } else {
                              handleGoToPreAssessment();
                            }
                          }}
                          className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer self-end sm:self-auto"
                        >
                          <span>
                            {isAssessmentComplete
                              ? 'Buka Detail Hasil'
                              : hasUserAnswers
                              ? 'Lanjutkan Asesmen'
                              : 'Mulai Asesmen Diri'}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Quick 3-Column KPI Bar */}
              <section className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-stone-100">
                  <div className="pt-2 sm:pt-0">
                    <div className="text-2xl sm:text-3xl font-bold font-mono text-indigo-600">5</div>
                    <div className="text-xs text-slate-500 mt-1">Profil Lulusan Dikaji</div>
                  </div>
                  <div className="pt-4 sm:pt-0">
                    <div className="text-2xl sm:text-3xl font-bold font-mono text-amber-600">4 Dimensi</div>
                    <div className="text-xs text-slate-500 mt-1">Paham, Minat, Skil, Kesiapan</div>
                  </div>
                  <div className="pt-4 sm:pt-0">
                    <div className="text-2xl sm:text-3xl font-bold font-mono text-emerald-600">Model 4D</div>
                    <div className="text-xs text-slate-500 mt-1">Metode R&D Teruji</div>
                  </div>
                </div>
              </section>

              {/* Section 2: Interactive 5 Profiles Explorer */}
              <ProfileExplorer onStartAssessmentForProfile={() => handleGoToPreAssessment()} />

              {/* Section 3: Empirical Research Insights from 201 UPI Students */}
              <ResearchInsights />
            </motion.div>
          )}

          {/* VIEW 2: PRE-ASSESSMENT FORM (Email & Identity Registration) */}
          {activeView === 'pre-assessment' && (
            <motion.div
              key="pre-assessment"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <PreAssessmentForm
                initialData={userData}
                onSubmit={handlePreAssessmentSubmit}
                onBack={() => setActiveView('landing')}
              />
            </motion.div>
          )}

          {/* VIEW 3: DEDICATED ASSESSMENT QUESTIONNAIRE PAGE */}
          {activeView === 'assessment' && (
            <motion.div
              key="assessment"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-slate-500 mb-1">
                    <span className="text-indigo-600 font-bold">
                      Peserta: {userData.name || 'Mahasiswa Asesi'}
                    </span>
                    <span>·</span>
                    <span className="text-slate-500 font-normal">
                      {userData.email || 'Email belum diisi'}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                    Lembar Asesmen Mandiri 5 Profil Lulusan
                  </h2>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    Jawab 60 butir pernyataan (12 per profil) sesuai kondisi Anda saat ini. Berkas laporan PDF resmi akan disiapkan untuk{' '}
                    <strong className="text-slate-900">{userData.email || 'email terdaftar'}</strong>.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsGuideOpen(true)}
                    className="flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold border border-indigo-200 rounded-xl bg-indigo-50 text-indigo-800 hover:bg-indigo-100 transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Panduan</span>
                  </button>

                  {isAssessmentComplete ? (
                    <button
                      onClick={handleCompleteAssessment}
                      className="flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold bg-slate-900 text-white rounded-xl hover:bg-slate-800 shadow-xs cursor-pointer transition-colors"
                    >
                      <span>Lihat Hasil Asesmen</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <div
                      className="flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium border border-stone-200 rounded-xl bg-stone-100/80 text-slate-600"
                      title="Lengkapi semua 60 butir pernyataan untuk melihat hasil"
                    >
                      <Lock className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Tersisa {totalQuestions - answeredCount} butir lagi</span>
                    </div>
                  )}
                </div>
              </div>

              <AssessmentEngine
                userAnswers={userAnswers}
                onAnswerChange={handleAnswerChange}
                onComplete={handleCompleteAssessment}
                onApplyPreset={handleApplyPreset}
                onReset={handleResetAnswers}
              />
            </motion.div>
          )}

          {/* VIEW 4: RESULTS DASHBOARD WITH RADAR CHART, EMAIL STATUS & OFFICIAL PDF */}
          {activeView === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setActiveView('landing')}
                  className="text-xs text-slate-500 hover:text-slate-900 font-medium flex items-center gap-1.5 cursor-pointer"
                >
                  <span>← Kembali ke Beranda</span>
                </button>

                <button
                  onClick={() => setActiveView('assessment')}
                  className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Edit Jawaban Asesmen</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <ResultsDashboard
                scores={scores}
                userData={userData}
                answeredCount={answeredCount}
                totalQuestions={totalQuestions}
                onRetake={handleGoToPreAssessment}
                onContinueAssessment={() => setActiveView('assessment')}
                onOpenSurvey={() => setIsSurveyOpen(true)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Usability & SUS Evaluation Modal */}
      <UsabilitySurveyModal
        isOpen={isSurveyOpen}
        onClose={() => setIsSurveyOpen(false)}
      />

      {/* Alpha/Beta Feedback & Revision Log Modal */}
      <AlphaFeedbackModal
        isOpen={isAlphaFeedbackOpen}
        onClose={() => setIsAlphaFeedbackOpen(false)}
      />

      {/* Panduan Pengerjaan Modal */}
      <AssessmentGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        onStart={activeView === 'landing' ? handleGoToPreAssessment : undefined}
      />

      {/* FOOTER: Minimalist, clean, and institutionally grounded */}
      <footer className="mt-16 bg-white border-t border-stone-200 px-5 sm:px-10 py-10 text-xs sm:text-sm text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <span className="font-bold text-slate-900">
                EDTI — EdTech Direction &amp; Insight
              </span>
              <span className="px-2 py-0.5 rounded text-xs font-bold bg-indigo-100 text-indigo-900 border border-indigo-300">
                v0.2.0-beta
              </span>
            </div>
            <p className="text-slate-600">
              Prototipe Penelitian dan Pengembangan Teknologi Pendidikan (Model 4D) · Tahap Uji Coba Terbuka (Beta)
            </p>
            <p className="text-slate-500 text-xs">
              Prodi Teknologi Pendidikan, FIP Universitas Pendidikan Indonesia, Bandung (2026).
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-medium">
            <button
              onClick={() => setIsGuideOpen(true)}
              className="text-slate-700 font-semibold hover:text-slate-950 transition-colors cursor-pointer"
            >
              Panduan Pengerjaan
            </button>
            <span className="text-slate-300">·</span>
            <button
              onClick={() => setIsAlphaFeedbackOpen(true)}
              className="text-indigo-700 font-semibold hover:text-indigo-950 transition-colors cursor-pointer"
            >
              Log Revisi Beta
            </button>
            <span className="text-slate-300">·</span>
            <button
              onClick={() => setIsSurveyOpen(true)}
              className="text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            >
              Uji Coba SUS
            </button>
            <span className="text-slate-300">·</span>
            <button
              onClick={() => {
                setActiveView('landing');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            >
              Beranda
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
