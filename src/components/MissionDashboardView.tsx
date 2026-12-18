import React from 'react';
import {
  Compass,
  Sun,
  Moon,
  Orbit,
  Lock,
  Unlock,
  CheckCircle2,
  Award,
  RotateCcw,
  ArrowRight,
  ArrowLeft,
  MessageSquareHeart,
} from 'lucide-react';
import { AppProgressState, Language, MissionId, PageView } from '../types/falak';
import { TRANSLATIONS } from '../data/translations';
import { MISSIONS_DATA } from '../data/missionsData';

interface MissionDashboardViewProps {
  language: Language;
  progress: AppProgressState;
  totalScore: number;
  completedCount: number;
  isMissionUnlocked: (id: MissionId) => boolean;
  onOpenMission: (id: MissionId) => void;
  onToggleFreeExplore: () => void;
  onRequestReset: () => void;
  onNavigate: (view: PageView) => void;
}

export const MissionDashboardView: React.FC<MissionDashboardViewProps> = ({
  language,
  progress,
  totalScore,
  completedCount,
  isMissionUnlocked,
  onOpenMission,
  onToggleFreeExplore,
  onRequestReset,
  onNavigate,
}) => {
  const t = TRANSLATIONS[language].dashboard;
  const tFeedback = TRANSLATIONS[language].feedbackPage;
  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;
  const missionIcons: Record<MissionId, React.ComponentType<{ className?: string }>> = {
    1: Compass,
    2: Sun,
    3: Moon,
    4: Orbit,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10">
      {/* Header & Overall Score Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 border-b border-slate-800 pb-8">
        <div className="space-y-2 max-w-2xl">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F1EA]">
            {t.pageTitle}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{t.pageSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="rounded-xl border border-[#D4AF37]/30 bg-[#0D172A] px-5 py-3.5">
            <div className="text-xs text-slate-400">{t.totalScoreLabel}</div>
            <div className="font-mono-tabular text-2xl font-bold text-[#E6C767]">
              {totalScore} <span className="text-xs font-normal text-slate-400">/ 100</span>
            </div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#0D172A] px-5 py-3.5">
            <div className="text-xs text-slate-400">{t.overallProgress}</div>
            <div className="font-mono-tabular text-2xl font-bold text-[#F4F1EA]">
              {Math.round((completedCount / 4) * 100)}%
            </div>
          </div>
        </div>
      </div>

      {/* All 4 Missions Complete Certificate Banner */}
      {completedCount === 4 && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <Award className="h-6 w-6 shrink-0 text-[#E6C767] mt-0.5" />
            <p className="text-sm font-medium text-emerald-100">{t.viewCertificateBanner}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('achievements')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#070D19] hover:bg-[#E6C767] whitespace-nowrap shrink-0"
          >
            <span>{t.viewCertificateBtn}</span>
            <ArrowIcon className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Controls Strip: Free Exploration Mode & Reset */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#0B1426] p-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#E6C767]">
            {progress.freeExplorationMode ? (
              <Unlock className="h-4 w-4" />
            ) : (
              <Lock className="h-4 w-4" />
            )}
            <span>{t.freeExploreLabel}</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300">{t.freeExploreDesc}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleFreeExplore}
            aria-pressed={progress.freeExplorationMode}
            className={`rounded-lg border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
              progress.freeExplorationMode
                ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F8E7A1]'
                : 'border-slate-700 bg-[#0F1B33] text-slate-200 hover:border-[#D4AF37]/50'
            }`}
          >
            {progress.freeExplorationMode ? t.freeExploreOn : t.freeExploreOff}
          </button>

          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-300 hover:border-rose-500/50 hover:text-rose-200 whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t.resetProgressBtn}</span>
          </button>
        </div>
      </div>

      {/* Four Mission Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {([1, 2, 3, 4] as MissionId[]).map((id) => {
          const mission = MISSIONS_DATA[id];
          const mp = progress.missions[id];
          const unlocked = isMissionUnlocked(id);
          const Icon = missionIcons[id];
          const missionScore = mp.simulationScore + mp.quizBestScore;
          const answeredCount = Object.keys(mp.quizAnswers).length;
          const isStarted = mp.simulationCompleted || answeredCount > 0;
          const missionPct = Math.round(
            (((mp.simulationCompleted ? 1 : 0) + answeredCount / mission.quiz.length) / 2) * 100
          );

          const statusText = mp.completed
            ? t.statusCompleted
            : !unlocked
            ? t.statusLocked
            : isStarted
            ? t.statusInProgress
            : t.statusUnlocked;

          const ctaLabel = mp.completed
            ? t.revisitMission
            : isStarted
            ? t.continueMission
            : t.startMission;

          return (
            <div
              key={id}
              className={`rounded-2xl border p-6 sm:p-7 transition-colors flex flex-col justify-between space-y-6 ${
                unlocked
                  ? 'border-[#D4AF37]/25 bg-[#0D172A]'
                  : 'border-slate-800/80 bg-[#091120] opacity-80'
              }`}
            >
              <div className="space-y-4">
                {/* Clean zero-pill unboxed metadata header */}
                <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2 text-xs font-mono-tabular text-slate-300">
                    <span className="font-semibold text-[#D4AF37]">
                      {t.missionPrefix} 0{id}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        mp.completed
                          ? 'text-emerald-400 font-medium'
                          : unlocked
                          ? 'text-sky-300'
                          : 'text-slate-500'
                      }
                    >
                      {statusText}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-300">
                      {missionScore} / 25 {t.pointsUnit}
                    </span>
                  </div>
                  <Icon className="h-5 w-5 shrink-0 text-[#E6C767]" />
                </div>

                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#F4F1EA]">
                    {mission.title[language]}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {mission.shortDesc[language]}
                  </p>
                </div>

                {/* Progress bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>
                      {t.badgeLabel}:{' '}
                      <strong className={mp.badgeEarned ? 'text-[#E6C767]' : 'text-slate-300'}>
                        {mission.badgeTitle[language]}
                      </strong>
                    </span>
                    <span className="font-mono-tabular">{mp.completed ? '100%' : `${missionPct}%`}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full transition-all duration-300 ${
                        mp.completed ? 'bg-emerald-500' : 'bg-[#D4AF37]'
                      }`}
                      style={{ width: `${mp.completed ? 100 : missionPct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                {unlocked ? (
                  <button
                    type="button"
                    onClick={() => onOpenMission(id)}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${
                      mp.completed
                        ? 'border border-[#D4AF37]/45 bg-[#13213C] text-[#F8E7A1] hover:bg-[#192A4C]'
                        : 'bg-[#D4AF37] text-[#070D19] hover:bg-[#E6C767]'
                    }`}
                  >
                    {mp.completed && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                    <span>{ctaLabel}</span>
                    <ArrowIcon className="h-4 w-4" />
                  </button>
                ) : (
                  <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-[#070D19] px-4 py-3 text-xs text-slate-400">
                    <Lock className="h-4 w-4 shrink-0 text-slate-500" />
                    <span>{t.unlockRequirement}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Transparent Scoring Rules Panel */}
      <div className="rounded-xl border border-slate-800 bg-[#0B1426] p-6 space-y-3">
        <h3 className="text-base font-semibold text-[#E6C767]">{t.scoringTitle}</h3>
        <ul className="grid gap-2 sm:grid-cols-2 text-xs sm:text-sm text-slate-300">
          {t.scoringRules.map((rule) => (
            <li key={rule} className="flex items-start gap-2">
              <span className="text-[#D4AF37] mt-0.5">•</span>
              <span className="leading-relaxed">{rule}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Feedback Access Banner */}
      <div className="rounded-xl border border-[#D4AF37]/25 bg-[#0D172A] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <MessageSquareHeart className="h-5 w-5 shrink-0 text-[#E6C767] mt-0.5" />
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-[#F4F1EA]">
              {tFeedback.dashboardBannerTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">{tFeedback.dashboardBannerDesc}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('feedback')}
          className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#13213C] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#F8E7A1] hover:border-[#D4AF37] hover:bg-[#192A4C] whitespace-nowrap shrink-0"
        >
          <span>{tFeedback.dashboardBannerBtn}</span>
          <ArrowIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
