import React from 'react';
import { Award, Compass, Sun, Moon, Orbit, Printer, Lock, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { AppProgressState, Language, MissionId, PageView } from '../types/falak';
import { TRANSLATIONS } from '../data/translations';
import { MISSIONS_DATA } from '../data/missionsData';
import { ACADEMIC_IDENTITY } from '../data/teamAndRefs';

interface AchievementsViewProps {
  language: Language;
  progress: AppProgressState;
  totalScore: number;
  completedCount: number;
  onUpdateCertificateName: (name: string) => void;
  onNavigate: (view: PageView) => void;
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({
  language,
  progress,
  totalScore,
  completedCount,
  onUpdateCertificateName,
  onNavigate,
}) => {
  const t = TRANSLATIONS[language].achievementsPage;
  const allCompleted = completedCount === 4;
  const completionPct = Math.round((completedCount / 4) * 100);

  const badgeIcons: Record<MissionId, React.ComponentType<{ className?: string }>> = {
    1: Compass,
    2: Sun,
    3: Moon,
    4: Orbit,
  };

  const displayName = progress.certificateName.trim() || t.defaultRecipient;
  const displayDate = progress.completionDate
    ? new Date(progress.completionDate).toLocaleDateString(
        language === 'bm' ? 'ms-MY' : language === 'ar' ? 'ar-SA' : 'en-MY',
        { year: 'numeric', month: 'long', day: 'numeric' }
      )
    : new Date().toLocaleDateString(
        language === 'bm' ? 'ms-MY' : language === 'ar' ? 'ar-SA' : 'en-MY',
        { year: 'numeric', month: 'long', day: 'numeric' }
      );

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      {/* Screen Header (hidden when printing) */}
      <div className="no-print space-y-6">
        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F1EA]">
            {t.pageTitle}
          </h1>
          <p className="text-sm sm:text-base text-slate-300">{t.pageSubtitle}</p>
        </div>

        {/* Congratulatory or Locked Banner */}
        {allCompleted ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="rounded-2xl border border-[#D4AF37]/50 bg-gradient-to-br from-[#13213C] to-[#0B1426] p-6 sm:p-8 text-center space-y-4"
          >
            <Award className="mx-auto h-12 w-12 text-[#E6C767]" />
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-[#F8E7A1] leading-snug">
              {t.congratsHeadline}
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-8 pt-2">
              <div>
                <div className="text-xs text-slate-400">{t.totalScore}</div>
                <div className="font-mono-tabular text-3xl font-bold text-[#E6C767]">
                  {totalScore} / 100
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400">{t.completionPct}</div>
                <div className="font-mono-tabular text-3xl font-bold text-emerald-400">
                  {completionPct}%
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="rounded-2xl border border-slate-800 bg-[#0B1426] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#E6C767]">
                <Lock className="h-4 w-4" />
                <span>{t.lockedHeadline}</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{t.lockedBody}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="rounded-lg bg-[#D4AF37] px-5 py-3 text-sm font-bold text-[#070D19] hover:bg-[#E6C767] whitespace-nowrap shrink-0"
            >
              {t.goToMissionsBtn}
            </button>
          </div>
        )}

        {/* Badges Collection Grid */}
        <section className="space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#F4F1EA]">
            {t.badgesHeading}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {([1, 2, 3, 4] as MissionId[]).map((id) => {
              const mission = MISSIONS_DATA[id];
              const mp = progress.missions[id];
              const Icon = badgeIcons[id];
              return (
                <div
                  key={id}
                  className={`rounded-xl border p-5 space-y-3 ${
                    mp.badgeEarned
                      ? 'border-[#D4AF37]/45 bg-[#0F1B33]'
                      : 'border-slate-800 bg-[#091120] opacity-70'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className={`h-7 w-7 ${
                        mp.badgeEarned ? 'text-[#E6C767]' : 'text-slate-600'
                      }`}
                    />
                    <span
                      className={`text-xs font-medium flex items-center gap-1 ${
                        mp.badgeEarned ? 'text-emerald-400' : 'text-slate-500'
                      }`}
                    >
                      {mp.badgeEarned ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>{t.badgeEarned}</span>
                        </>
                      ) : (
                        <span>{t.badgeLocked}</span>
                      )}
                    </span>
                  </div>
                  <div>
                    <div className="text-base font-semibold text-[#F4F1EA]">
                      {mission.badgeTitle[language]}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">{mission.title[language]}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Personalized Certificate Section */}
      {allCompleted && (
        <section className="space-y-6">
          <div className="no-print flex flex-col sm:flex-row sm:items-end justify-between gap-4 rounded-xl border border-slate-800 bg-[#0B1426] p-5">
            <div className="flex-1 max-w-md space-y-1.5">
              <label htmlFor="cert-name-input" className="block text-xs font-medium text-slate-300">
                {t.nameInputLabel}
              </label>
              <input
                id="cert-name-input"
                type="text"
                maxLength={70}
                value={progress.certificateName}
                onChange={(e) => onUpdateCertificateName(e.target.value)}
                placeholder={t.nameInputPlaceholder}
                className="w-full rounded-lg border border-slate-700 bg-[#070D19] px-3.5 py-2.5 text-sm text-[#F4F1EA] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#070D19] hover:bg-[#E6C767] whitespace-nowrap shrink-0"
            >
              <Printer className="h-4 w-4" />
              <span>{t.printPdfBtn}</span>
            </button>
          </div>

          {/* Printable Navy & Gold Formal Certificate */}
          <div className="print-only-certificate relative overflow-hidden rounded-2xl border-2 border-[#D4AF37]/70 bg-[#070D19] p-6 sm:p-12 shadow-2xl">
            <div className="islamic-lattice-bg pointer-events-none absolute inset-0 opacity-40" />
            <div className="relative rounded-xl border border-[#D4AF37]/35 bg-[#0A1324]/92 p-6 sm:p-10 text-center space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-semibold tracking-widest text-[#D4AF37]">
                  {t.certHeader}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F4F1EA]">
                  {t.certTitle}
                </h2>
              </div>

              <div className="mx-auto h-px w-36 bg-[#D4AF37]/50" />

              <div className="space-y-2">
                <p className="text-sm text-slate-300">{t.certAwardedTo}</p>
                <div className="font-display text-2xl sm:text-4xl font-bold text-[#E6C767] py-1">
                  {displayName}
                </div>
                <p className="mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-slate-200">
                  {t.certBody}
                </p>
              </div>

              {/* Four Earned Badges Row on Certificate */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {([1, 2, 3, 4] as MissionId[]).map((id) => {
                  const Icon = badgeIcons[id];
                  return (
                    <div
                      key={id}
                      className="rounded-lg border border-[#D4AF37]/25 bg-[#070D19]/75 px-3 py-2.5 flex flex-col items-center gap-1.5"
                    >
                      <Icon className="h-5 w-5 text-[#E6C767]" />
                      <span className="text-xs font-medium text-[#F4F1EA]">
                        {MISSIONS_DATA[id].badgeTitle[language]}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="grid gap-4 sm:grid-cols-3 border-t border-slate-800 pt-6 text-xs sm:text-sm">
                <div>
                  <div className="text-slate-400">{t.certScoreLabel}</div>
                  <div className="mt-1 font-mono-tabular font-bold text-[#E6C767]">
                    {totalScore} / 100
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">{t.certDateLabel}</div>
                  <div className="mt-1 font-semibold text-[#F4F1EA]">{displayDate}</div>
                </div>
                <div>
                  <div className="text-slate-400">{t.certCourseLabel}</div>
                  <div className="mt-1 font-semibold text-[#F4F1EA]">
                    {ACADEMIC_IDENTITY.subject} · UniSZA
                  </div>
                </div>
              </div>

              <p className="border-t border-slate-800/80 pt-4 text-[11px] sm:text-xs leading-relaxed text-slate-400">
                {t.certDisclaimer}
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
