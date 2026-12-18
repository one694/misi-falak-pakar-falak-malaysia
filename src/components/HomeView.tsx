import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Compass, Sun, Moon, Orbit, GraduationCap, Users, MessageSquareHeart } from 'lucide-react';
import { Language, MissionId, PageView } from '../types/falak';
import { TRANSLATIONS } from '../data/translations';
import { ACADEMIC_IDENTITY, TEAM_MEMBERS } from '../data/teamAndRefs';

interface HomeViewProps {
  language: Language;
  completedMissionsCount: number;
  totalScore: number;
  onNavigate: (view: PageView) => void;
  onOpenMission: (missionId: MissionId) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  language,
  completedMissionsCount,
  totalScore,
  onNavigate,
  onOpenMission,
}) => {
  const t = TRANSLATIONS[language];
  const [heroImgError, setHeroImgError] = useState(false);
  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  const pillarIcons = [Compass, Sun, Moon, Orbit];

  return (
    <div className="space-y-16 pb-16">
      {/* Immersive Celestial Hero Section */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/20">
        {/* Background generated observatory artwork with seamless edge blend and measured scrim */}
        <div className="absolute inset-0">
          {!heroImgError ? (
            <img
              src="/src/assets/images/hero_celestial_observatory_1797254335512.jpg"
              alt="Malaysian Coastal Observatory Under Celestial Night Sky"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="h-full w-full scale-[1.07] object-cover object-center opacity-55"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-[#0A162E] via-[#070D19] to-[#111E3A]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#070D19]/75 via-[#070D19]/70 to-[#070D19]" />
          <div className="islamic-lattice-bg absolute inset-0 opacity-60" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-6">
              <div className="text-xs sm:text-sm font-medium tracking-wide text-[#E6C767]">
                {t.hero.kicker}
              </div>

              <div className="space-y-2">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F4F1EA]">
                  {t.appTitle}
                </h1>
                <p className="text-lg sm:text-xl font-semibold tracking-wide text-[#D4AF37]">
                  {t.appSubtitle}
                </p>
                <p className="text-base sm:text-lg italic text-slate-300">
                  “{t.appTagline}”
                </p>
              </div>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200">
                {t.hero.narrative}
              </p>

              {/* Target Audience clean inline list */}
              <div className="border-t border-[#D4AF37]/20 pt-4">
                <div className="text-xs font-semibold tracking-wide text-[#E6C767] mb-2">
                  {t.hero.audienceHeading}
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-slate-300">
                  {t.hero.audiences.map((aud, i) => (
                    <React.Fragment key={aud}>
                      <span>{aud}</span>
                      {i < t.hero.audiences.length - 1 && (
                        <span aria-hidden="true" className="text-[#D4AF37]">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="inline-flex items-center gap-2.5 rounded-lg bg-[#D4AF37] px-6 py-3.5 text-sm sm:text-base font-bold text-[#070D19] shadow-lg transition-all hover:bg-[#E6C767] whitespace-nowrap"
                >
                  <span>{t.hero.startAdventureBtn}</span>
                  <ArrowIcon className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('intro')}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#0D172A]/80 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#F4F1EA] transition-colors hover:border-[#D4AF37] hover:bg-[#13213C] whitespace-nowrap"
                >
                  <span>{t.hero.learnFalakBtn}</span>
                </button>
              </div>
            </div>

            {/* Right Column: Live Progress Summary Card */}
            <div className="lg:col-span-4">
              <div className="rounded-xl border border-[#D4AF37]/30 bg-[#0B1426]/90 p-6 backdrop-blur-md space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-sm font-semibold text-[#E6C767]">
                    {t.hero.progressLabel}
                  </span>
                  <span className="text-xs text-slate-400">{t.hero.officerBadge}</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-slate-400">{t.hero.missionsCompletedOf}</div>
                    <div className="mt-1 font-mono-tabular text-3xl font-bold text-[#F4F1EA]">
                      {completedMissionsCount} / 4
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">{t.hero.scoreLabel}</div>
                    <div className="mt-1 font-mono-tabular text-3xl font-bold text-[#E6C767]">
                      {totalScore} <span className="text-sm font-normal text-slate-400">/ 100</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-[#B89225] to-[#E6C767] transition-all duration-300"
                      style={{ width: `${(completedMissionsCount / 4) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs font-mono-tabular text-slate-400">
                    <span>0%</span>
                    <span>{Math.round((completedMissionsCount / 4) * 100)}%</span>
                    <span>100%</span>
                  </div>
                </div>

                <div className="border-t border-slate-800 pt-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('feedback')}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-700 bg-[#070D19]/75 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#E6C767] transition-colors hover:border-[#D4AF37] hover:bg-[#13213C]"
                  >
                    <MessageSquareHeart className="h-4 w-4" />
                    <span>{t.feedbackPage.homeCardCta}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Missions Preview Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-3xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F1EA]">
            {t.homeSections.overviewHeading}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {t.homeSections.overviewDesc}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.homeSections.fourPillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx];
            const missionId = (idx + 1) as MissionId;
            return (
              <button
                key={pillar.missionNum}
                type="button"
                onClick={() => onOpenMission(missionId)}
                className="group text-start rounded-xl border border-slate-800 bg-[#0D172A] p-6 transition-all hover:border-[#D4AF37]/50 hover:bg-[#111E36] flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tabular text-xs font-semibold text-[#D4AF37]">
                      {pillar.missionNum}
                    </span>
                    <Icon className="h-5 w-5 text-[#E6C767] opacity-80 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#F4F1EA] group-hover:text-[#E6C767] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">{pillar.desc}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center gap-1.5 text-xs font-semibold text-[#E6C767]">
                  <span>{t.dashboard.startMission}</span>
                  <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Academic Group Information Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#0B1426] p-6 sm:p-10 space-y-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center border-b border-slate-800 pb-6">
            <div className="lg:col-span-7 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#E6C767]">
                <GraduationCap className="h-4 w-4" />
                <span>{t.homeSections.groupHeading}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F1EA]">
                {ACADEMIC_IDENTITY.university}
              </h2>
              <p className="text-sm sm:text-base font-medium text-[#D4AF37]">
                {ACADEMIC_IDENTITY.subject}
              </p>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-slate-300">
                {t.homeSections.groupSubtitle}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
              <Users className="h-4 w-4 text-[#E6C767]" />
              <span>{t.homeSections.membersHeading}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TEAM_MEMBERS.map((member, index) => (
                <div
                  key={member.matricNo}
                  className="rounded-xl border border-slate-800 bg-[#070D19]/85 p-5 space-y-2"
                >
                  <div className="text-xs font-mono-tabular text-[#D4AF37]">
                    0{index + 1}
                  </div>
                  <div className="text-sm font-semibold leading-snug text-[#F4F1EA]">
                    {member.name}
                  </div>
                  <div className="text-xs font-mono-tabular text-slate-400">
                    {t.homeSections.matricLabel}: {member.matricNo}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
