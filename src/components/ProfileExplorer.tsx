import React, { useState } from 'react';
import { GRADUATE_PROFILES, ProfileInfo } from '../data/proposalData';
import {
  DoodleLightbulb,
  DoodleRocket,
  DoodleMortarboard,
  DoodlePencil,
  DoodleCompass,
  DoodleSparkle,
} from './doodles/DoodleAssets';
import { ArrowRight, BookCheck, CheckCircle2, ExternalLink, GraduationCap, ShieldCheck, Sparkles } from 'lucide-react';

interface ProfileExplorerProps {
  onStartAssessmentForProfile?: (profileId: string) => void;
}

export const ProfileExplorer: React.FC<ProfileExplorerProps> = ({
  onStartAssessmentForProfile,
}) => {
  const [selectedId, setSelectedId] = useState<string>(GRADUATE_PROFILES[0].id);

  const activeProfile: ProfileInfo =
    GRADUATE_PROFILES.find((p) => p.id === selectedId) || GRADUATE_PROFILES[0];

  const getDoodleForProfile = (id: string) => {
    switch (id) {
      case 'praktisi':
        return <DoodlePencil size={42} />;
      case 'pengajar':
        return <DoodleMortarboard size={42} />;
      case 'peneliti':
        return <DoodleLightbulb size={42} />;
      case 'entrepreneur':
        return <DoodleRocket size={42} />;
      case 'kurikulum':
        return <DoodleCompass size={42} />;
      default:
        return <DoodleSparkle size={32} />;
    }
  };

  return (
    <section id="profil-lulusan" className="w-full max-w-6xl mx-auto py-8">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-500 mb-2">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>5 Pilar Kurikulum Teknologi Pendidikan</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
          Eksplorasi Profil Lulusan Resmi
        </h2>
        <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
          Dirumuskan berdasarkan Capaian Pembelajaran Lulusan (CPL) Standar Nasional Pendidikan
          Tinggi (Permendikbud No. 3/2020) &amp; PermenPANRB terkait.
        </p>
      </div>

      {/* Profile Selector Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
        {GRADUATE_PROFILES.map((profile) => {
          const isSelected = profile.id === selectedId;
          return (
            <button
              key={profile.id}
              onClick={() => setSelectedId(profile.id)}
              className={`p-3.5 sm:p-4 rounded-2xl text-left transition-all duration-200 border flex flex-col justify-between cursor-pointer ${
                isSelected
                  ? 'bg-white border-indigo-500 ring-2 ring-indigo-500/20 shadow-xs'
                  : 'bg-white/75 hover:bg-white border-stone-200 hover:border-stone-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className="w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center tabular-nums"
                  style={{ backgroundColor: profile.color.pillBg, color: profile.color.text }}
                >
                  {profile.number}
                </span>
                <span className="text-xs text-slate-500 tabular-nums">{profile.code}</span>
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900 leading-snug line-clamp-2">
                  {profile.name}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Profile Full Presentation Card */}
      <div className="bg-white rounded-3xl p-5 sm:p-10 border border-stone-200 shadow-sm relative overflow-hidden">
        {/* Floating background doodle */}
        <div className="absolute top-6 right-8 opacity-75 pointer-events-none hidden md:block">
          {getDoodleForProfile(activeProfile.id)}
        </div>

        {/* Card Header */}
        <div className="max-w-3xl pb-6 border-b border-stone-100">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 mb-2">
            <span
              className="px-2.5 py-0.5 rounded-md font-bold"
              style={{ backgroundColor: activeProfile.color.pillBg, color: activeProfile.color.text }}
            >
              {activeProfile.number}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums font-medium">{activeProfile.code}</span>
            <span aria-hidden="true">·</span>
            <span className="text-slate-600 flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{activeProfile.legalBasis}</span>
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {activeProfile.name}
          </h3>
          <p className="text-sm sm:text-base font-semibold text-indigo-700 mt-1.5">
            {activeProfile.tagline}
          </p>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            {activeProfile.description}
          </p>
        </div>

        {/* Two-Column Details: Core Competencies vs Roles & Courses */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8">
          {/* Left: 6 Core Competencies + Mata Kuliah Kurtek UPI */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-700 mb-4">
                <BookCheck className="w-4 h-4 text-indigo-600" />
                <span>Standar Kompetensi Inti yang Dibangun</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeProfile.competencies.map((comp, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 flex flex-col justify-start"
                  >
                    <div className="flex items-start gap-2 mb-1">
                      <span className="text-amber-600 font-bold text-sm">•</span>
                      <h4 className="text-sm font-bold text-slate-900 leading-snug">
                        {comp.name}
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {comp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Mata Kuliah Relevan Kurtek UPI */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF8F5] border border-stone-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800">
                  <GraduationCap className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span>Mata Kuliah Relevan Kurikulum TP UPI</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                  <a
                    href="https://kurtek.upi.edu/learning-enrichment-center/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-amber-800 hover:underline"
                  >
                    <span>LEC Kurtek</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://kurtek.upi.edu/mbkm/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-indigo-700 hover:underline"
                  >
                    <span>MBKM Kurtek</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeProfile.recommendedCourses.map((course, idx) => (
                  <span
                    key={`${course.code}-${idx}`}
                    className="px-3 py-1.5 rounded-xl bg-white border border-stone-200 text-xs sm:text-sm text-slate-800 font-medium"
                    title={course.relevance}
                  >
                    <strong className="text-indigo-700 tabular-nums">{course.code}</strong> · {course.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Career Roles & Daily Skills */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Peluang Karier &amp; Jabatan di Dunia Nyata</span>
              </div>

              <div className="space-y-2.5">
                {activeProfile.careerRoles.map((role) => (
                  <div
                    key={role.code}
                    className="p-3.5 rounded-xl bg-[#FAF8F5] border border-stone-200 flex items-start justify-between gap-3"
                  >
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{role.title}</div>
                      <div className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">{role.scope}</div>
                    </div>
                    <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded border border-indigo-200/50 shrink-0 tabular-nums">
                      {role.code}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Action to Check Readiness */}
            {onStartAssessmentForProfile && (
              <button
                onClick={() => onStartAssessmentForProfile(activeProfile.id)}
                className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Uji Kesiapan Diri pada Profil Ini</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
