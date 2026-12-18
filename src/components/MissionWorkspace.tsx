import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Award,
  BookOpen,
  Target,
  FlaskConical,
  HelpCircle,
  FileCheck,
} from 'lucide-react';
import { Language, MissionId, MissionProgress, PageView } from '../types/falak';
import { TRANSLATIONS } from '../data/translations';
import { MISSIONS_DATA } from '../data/missionsData';
import { REFERENCES_LIST } from '../data/teamAndRefs';
import { QiblaCompassSim } from './simulations/QiblaCompassSim';
import { PrayerTimesSim } from './simulations/PrayerTimesSim';
import { HilalObservationSim } from './simulations/HilalObservationSim';
import { EclipseSim } from './simulations/EclipseSim';

interface MissionWorkspaceProps {
  language: Language;
  missionId: MissionId;
  missionProgress: MissionProgress;
  onCompleteSimulation: (missionId: MissionId) => void;
  onSubmitQuizAnswer: (missionId: MissionId, questionId: string, selectedIndex: number) => void;
  onOpenMission: (id: MissionId) => void;
  onNavigate: (view: PageView) => void;
}

export const MissionWorkspace: React.FC<MissionWorkspaceProps> = ({
  language,
  missionId,
  missionProgress,
  onCompleteSimulation,
  onSubmitQuizAnswer,
  onOpenMission,
  onNavigate,
}) => {
  const t = TRANSLATIONS[language].missionWorkspace;
  const mission = MISSIONS_DATA[missionId];
  const BackIcon = language === 'ar' ? ArrowRight : ArrowLeft;
  const ForwardIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  // Draft selected options for quiz questions before clicking "Check Answer"
  const [draftSelections, setDraftSelections] = useState<Record<string, number>>(() => ({
    ...missionProgress.quizAnswers,
  }));

  React.useEffect(() => {
    setDraftSelections({ ...missionProgress.quizAnswers });
  }, [missionId, missionProgress.quizAnswers]);

  const missionScore = missionProgress.simulationScore + missionProgress.quizBestScore;
  const missionRefs = REFERENCES_LIST.filter((r) => mission.referenceIds.includes(r.id));

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Top Return & Score Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#E6C767] hover:underline"
        >
          <BackIcon className="h-4 w-4" />
          <span>{t.backToDashboard}</span>
        </button>

        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-mono-tabular">
          <span className={missionProgress.simulationCompleted ? 'text-emerald-400' : 'text-slate-400'}>
            {missionProgress.simulationCompleted ? t.simDoneTag : t.simPendingTag}
          </span>
          <span aria-hidden="true" className="text-slate-600">
            ·
          </span>
          <span className="font-semibold text-[#E6C767]">
            {t.pointsEarnedLabel}: {missionScore} / 25
          </span>
        </div>
      </div>

      {/* Mission Title & 1. Mission Briefing */}
      <section className="space-y-4">
        <div className="text-xs font-mono-tabular font-semibold text-[#D4AF37]">
          {t.missionLabel} 0{missionId} · {mission.badgeTitle[language]}
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F1EA]">
          {mission.title[language]}
        </h1>

        {missionProgress.completed && (
          <div className="flex items-center gap-2.5 rounded-lg border border-emerald-500/40 bg-emerald-950/35 px-4 py-3 text-sm text-emerald-100">
            <Award className="h-5 w-5 shrink-0 text-[#E6C767]" />
            <span>{t.missionCompleteBanner}</span>
          </div>
        )}

        <div className="rounded-xl border border-slate-800 bg-[#0D172A] p-6 space-y-2">
          <h2 className="text-sm font-semibold text-[#E6C767]">{t.steps.narrative}</h2>
          <p className="text-sm sm:text-base leading-relaxed text-slate-200">
            {mission.narrative[language]}
          </p>
        </div>
      </section>

      {/* 2. Learning Objectives */}
      <section className="rounded-xl border border-slate-800 bg-[#0B1426] p-6 space-y-4">
        <div className="flex items-center gap-2 text-base font-semibold text-[#E6C767]">
          <Target className="h-5 w-5" />
          <h2>{t.steps.objectives}</h2>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {mission.objectives.map((obj, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
              <span className="font-mono-tabular text-xs font-semibold text-[#D4AF37] mt-1">
                0{idx + 1}.
              </span>
              <span className="leading-relaxed">{obj[language]}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Concise Notes */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-lg font-semibold text-[#E6C767]">
          <BookOpen className="h-5 w-5" />
          <h2>{t.steps.notes}</h2>
        </div>
        <div className="grid gap-5">
          {mission.notes.map((note, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-800 bg-[#0D172A] p-6 space-y-3"
            >
              <h3 className="text-base sm:text-lg font-semibold text-[#F4F1EA]">
                {note.title[language]}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                {note.body[language]}
              </p>
              {note.keyFact && (
                <div className="rounded-lg border border-[#D4AF37]/30 bg-[#070D19] px-4 py-3 text-xs sm:text-sm font-medium text-[#F8E7A1]">
                  {note.keyFact[language]}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 4. Interactive Simulation */}
      <section className="space-y-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-lg font-semibold text-[#E6C767]">
            <FlaskConical className="h-5 w-5" />
            <h2>{t.steps.simulation}</h2>
          </div>
          <p className="text-sm text-slate-300">{t.stepInstructionSim}</p>
          <p className="text-xs text-slate-400">{mission.simulationGuide[language]}</p>
        </div>

        {missionId === 1 && (
          <QiblaCompassSim
            language={language}
            completed={missionProgress.simulationCompleted}
            onComplete={() => onCompleteSimulation(1)}
          />
        )}
        {missionId === 2 && (
          <PrayerTimesSim
            language={language}
            completed={missionProgress.simulationCompleted}
            onComplete={() => onCompleteSimulation(2)}
          />
        )}
        {missionId === 3 && (
          <HilalObservationSim
            language={language}
            completed={missionProgress.simulationCompleted}
            onComplete={() => onCompleteSimulation(3)}
          />
        )}
        {missionId === 4 && (
          <EclipseSim
            language={language}
            completed={missionProgress.simulationCompleted}
            onComplete={() => onCompleteSimulation(4)}
          />
        )}

        <p className="text-xs text-slate-400">{t.educationalDisclaimer}</p>
      </section>

      {/* 5 & 6. Quiz Challenge & Explanations */}
      <section className="space-y-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-lg font-semibold text-[#E6C767]">
            <HelpCircle className="h-5 w-5" />
            <h2>{t.steps.quiz}</h2>
          </div>
          <p className="text-sm text-slate-300">{t.stepInstructionQuiz}</p>
        </div>

        <div className="space-y-5">
          {mission.quiz.map((q, qIdx) => {
            const submittedAns = missionProgress.quizAnswers[q.id];
            const hasSubmitted = submittedAns !== undefined;
            const isCorrect = hasSubmitted && submittedAns === q.correctIndex;
            const currentDraft = draftSelections[q.id] ?? submittedAns;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-800 bg-[#0D172A] p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular text-slate-400">
                  <span>
                    {t.quizQuestionOf} {qIdx + 1} / {mission.quiz.length}
                  </span>
                  {hasSubmitted && (
                    <span className={isCorrect ? 'text-emerald-400 font-semibold' : 'text-amber-400 font-semibold'}>
                      {isCorrect ? '+3 pts' : '0 pts'}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-semibold text-[#F4F1EA] leading-snug">
                  {q.question[language]}
                </h3>

                <div className="space-y-2.5">
                  {q.options.map((opt, oIdx) => {
                    const isPicked = currentDraft === oIdx;
                    const showCorrectState = hasSubmitted && isCorrect && submittedAns === oIdx;
                    const showWrongState = hasSubmitted && !isCorrect && submittedAns === oIdx;

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={isCorrect}
                        onClick={() =>
                          setDraftSelections((prev) => ({
                            ...prev,
                            [q.id]: oIdx,
                          }))
                        }
                        className={`w-full text-start rounded-lg border px-4 py-3 text-sm transition-colors flex items-start gap-3 ${
                          showCorrectState
                            ? 'border-emerald-500/60 bg-emerald-950/40 text-emerald-100'
                            : showWrongState
                            ? 'border-amber-500/60 bg-amber-950/35 text-amber-100'
                            : isPicked
                            ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F8E7A1]'
                            : 'border-slate-800 bg-[#070D19]/80 text-slate-200 hover:border-slate-600'
                        }`}
                      >
                        <span className="font-mono-tabular text-xs font-semibold text-[#D4AF37] mt-0.5">
                          {String.fromCharCode(65 + oIdx)}.
                        </span>
                        <span className="leading-relaxed">{opt[language]}</span>
                      </button>
                    );
                  })}
                </div>

                {!isCorrect && (
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      disabled={currentDraft === undefined}
                      onClick={() => {
                        if (currentDraft !== undefined) {
                          onSubmitQuizAnswer(missionId, q.id, currentDraft);
                        }
                      }}
                      className="rounded-lg bg-[#D4AF37] px-4 py-2 text-xs sm:text-sm font-semibold text-[#070D19] hover:bg-[#E6C767] disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {hasSubmitted ? t.retryQuestion : t.submitAnswer}
                    </button>
                  </div>
                )}

                {/* Immediate dual-coded feedback */}
                {hasSubmitted && (
                  <div
                    role="status"
                    className={`rounded-lg border p-4 text-sm ${
                      isCorrect
                        ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-100'
                        : 'border-amber-500/40 bg-amber-950/30 text-amber-100'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {isCorrect ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" />
                      ) : (
                        <AlertCircle className="h-5 w-5 shrink-0 text-amber-400 mt-0.5" />
                      )}
                      <div className="space-y-1.5">
                        <div className="font-semibold">
                          {isCorrect ? t.correctLabel : t.incorrectLabel}
                        </div>
                        {isCorrect && (
                          <>
                            <p className="leading-relaxed text-slate-200">
                              {q.explanation[language]}
                            </p>
                            <div className="text-xs text-slate-400 pt-1">
                              {q.citation[language]}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Learning Summary */}
      <section className="rounded-xl border border-[#D4AF37]/30 bg-[#0B1426] p-6 space-y-3">
        <div className="flex items-center gap-2 text-base font-semibold text-[#E6C767]">
          <FileCheck className="h-5 w-5" />
          <h2>{t.steps.summary}</h2>
        </div>
        <p className="text-sm sm:text-base leading-relaxed text-slate-200">
          {mission.summary[language]}
        </p>
      </section>

      {/* 8. Mission References */}
      <section className="rounded-xl border border-slate-800 bg-[#0D172A] p-6 space-y-4">
        <h2 className="text-base font-semibold text-[#E6C767]">{t.steps.references}</h2>
        <ul className="space-y-3 text-sm">
          {missionRefs.map((ref) => (
            <li
              key={ref.id}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-800/80 pb-3 last:border-0 last:pb-0"
            >
              <div>
                <div className="font-medium text-[#F4F1EA]">{ref.title}</div>
                <div className="text-xs text-slate-400">
                  {ref.institution} · {ref.year}
                </div>
              </div>
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E6C767] hover:underline shrink-0"
              >
                <span>{ref.url}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Bottom Navigation Between Missions */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-6">
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-[#D4AF37]"
        >
          <BackIcon className="h-4 w-4" />
          <span>{t.backToDashboard}</span>
        </button>

        {missionId < 4 ? (
          <button
            type="button"
            onClick={() => onOpenMission((missionId + 1) as MissionId)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#070D19] hover:bg-[#E6C767]"
          >
            <span>{t.nextMissionBtn}</span>
            <ForwardIcon className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('achievements')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#070D19] hover:bg-[#E6C767]"
          >
            <span>{t.finishToCertificateBtn}</span>
            <ForwardIcon className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};
