import React from 'react';
import { GraduationCap, Users, CheckCircle2, Info } from 'lucide-react';
import { Language } from '../types/falak';
import { TRANSLATIONS } from '../data/translations';
import { ACADEMIC_IDENTITY, TEAM_MEMBERS } from '../data/teamAndRefs';

interface AboutViewProps {
  language: Language;
}

export const AboutView: React.FC<AboutViewProps> = ({ language }) => {
  const t = TRANSLATIONS[language].aboutPage;
  const matricLabel = TRANSLATIONS[language].homeSections.matricLabel;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="space-y-2 max-w-3xl">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F1EA]">
          {t.pageTitle}
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{t.pageSubtitle}</p>
      </div>

      {/* University & Course Identity */}
      <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#0D172A] p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#E6C767]">
          <GraduationCap className="h-4 w-4" />
          <span>{t.courseContextTitle}</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
          {ACADEMIC_IDENTITY.university}
        </h2>
        <p className="text-base font-semibold text-[#D4AF37]">{ACADEMIC_IDENTITY.subject}</p>
        <p className="text-sm sm:text-base leading-relaxed text-slate-300">{t.courseContextBody}</p>
      </div>

      {/* Exact Team Members */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-lg font-semibold text-[#E6C767]">
          <Users className="h-5 w-5" />
          <h2>{t.teamListTitle}</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {TEAM_MEMBERS.map((member, index) => (
            <div
              key={member.matricNo}
              className="rounded-xl border border-slate-800 bg-[#0B1426] p-6 flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="font-mono-tabular text-xs font-semibold text-[#D4AF37]">
                  0{index + 1}
                </div>
                <div className="text-base font-semibold text-[#F4F1EA]">{member.name}</div>
                <div className="font-mono-tabular text-sm text-slate-400">
                  {matricLabel}: {member.matricNo}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Goals & Disclaimer */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-[#0D172A] p-6 space-y-4">
          <h3 className="text-lg font-semibold text-[#E6C767]">{t.projectGoalsTitle}</h3>
          <ul className="space-y-3 text-sm text-slate-300">
            {t.projectGoals.map((goal) => (
              <li key={goal} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-1" />
                <span className="leading-relaxed">{goal}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0D172A] p-6 space-y-3">
          <div className="flex items-center gap-2 text-lg font-semibold text-[#E6C767]">
            <Info className="h-5 w-5" />
            <h3>{t.disclaimerTitle}</h3>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">{t.disclaimerBody}</p>
        </div>
      </div>
    </div>
  );
};
