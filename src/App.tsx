import React, { useEffect, useMemo, useState } from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import {
  AppProgressState,
  FeedbackFormState,
  Language,
  MissionId,
  MissionProgress,
  PageView,
} from './types/falak';
import { MISSIONS_DATA } from './data/missionsData';
import { TRANSLATIONS } from './data/translations';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { IntroFalakView } from './components/IntroFalakView';
import { MissionDashboardView } from './components/MissionDashboardView';
import { MissionWorkspace } from './components/MissionWorkspace';
import { AchievementsView } from './components/AchievementsView';
import { ReferencesView } from './components/ReferencesView';
import { AboutView } from './components/AboutView';
import { FeedbackView, FeedbackSubmitPhase } from './components/FeedbackView';
import { ResetModal } from './components/ResetModal';

const createEmptyFeedbackForm = (): FeedbackFormState => ({
  overallRating: null,
  designRating: null,
  contentRating: null,
  interactiveRating: null,
  learningRating: null,
  favoriteMission: null,
  comments: '',
});

const STORAGE_KEY = 'misi_falak_progress_v1';

const createEmptyMissionProgress = (): MissionProgress => ({
  simulationCompleted: false,
  simulationScore: 0,
  quizAnswers: {},
  quizBestScore: 0,
  completed: false,
  badgeEarned: false,
});

const createInitialState = (): AppProgressState => ({
  language: 'bm',
  freeExplorationMode: false,
  certificateName: '',
  completionDate: null,
  missions: {
    1: createEmptyMissionProgress(),
    2: createEmptyMissionProgress(),
    3: createEmptyMissionProgress(),
    4: createEmptyMissionProgress(),
  },
});

function loadInitialState(): AppProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<AppProgressState>;
    const base = createInitialState();
    return {
      language:
        parsed.language === 'bm' || parsed.language === 'en' || parsed.language === 'ar'
          ? parsed.language
          : 'bm',
      freeExplorationMode: Boolean(parsed.freeExplorationMode),
      certificateName: typeof parsed.certificateName === 'string' ? parsed.certificateName : '',
      completionDate: typeof parsed.completionDate === 'string' ? parsed.completionDate : null,
      missions: {
        1: { ...base.missions[1], ...(parsed.missions?.[1] ?? {}) },
        2: { ...base.missions[2], ...(parsed.missions?.[2] ?? {}) },
        3: { ...base.missions[3], ...(parsed.missions?.[3] ?? {}) },
        4: { ...base.missions[4], ...(parsed.missions?.[4] ?? {}) },
      },
    };
  } catch {
    return createInitialState();
  }
}

export default function App() {
  const [progress, setProgress] = useState<AppProgressState>(loadInitialState);
  const [currentView, setCurrentView] = useState<PageView>('home');
  const [activeMissionId, setActiveMissionId] = useState<MissionId>(1);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [feedbackForm, setFeedbackForm] = useState<FeedbackFormState>(createEmptyFeedbackForm);
  const [feedbackPhase, setFeedbackPhase] = useState<FeedbackSubmitPhase>('idle');

  const language = progress.language;
  const t = TRANSLATIONS[language];

  // Persist state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota issues safely
    }
  }, [progress]);

  // Synchronize document direction (RTL for Arabic, LTR for BM & EN) and lang attribute
  useEffect(() => {
    const html = document.documentElement;
    html.dir = language === 'ar' ? 'rtl' : 'ltr';
    html.lang = language === 'bm' ? 'ms' : language === 'ar' ? 'ar' : 'en';
  }, [language]);

  // Auto-dismiss notification toast
  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 4200);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  const totalScore = useMemo(() => {
    return ([1, 2, 3, 4] as MissionId[]).reduce((sum, id) => {
      const m = progress.missions[id];
      return sum + Math.min(25, m.simulationScore + m.quizBestScore);
    }, 0);
  }, [progress.missions]);

  const completedCount = useMemo(() => {
    return ([1, 2, 3, 4] as MissionId[]).filter((id) => progress.missions[id].completed).length;
  }, [progress.missions]);

  const isMissionUnlocked = (id: MissionId): boolean => {
    if (progress.freeExplorationMode || id === 1) return true;
    const prevId = (id - 1) as MissionId;
    return progress.missions[prevId].completed;
  };

  const prevBadgesRef = React.useRef<Record<MissionId, boolean>>({
    1: progress.missions[1].badgeEarned,
    2: progress.missions[2].badgeEarned,
    3: progress.missions[3].badgeEarned,
    4: progress.missions[4].badgeEarned,
  });

  useEffect(() => {
    ([1, 2, 3, 4] as MissionId[]).forEach((id) => {
      const wasEarned = prevBadgesRef.current[id];
      const isEarned = progress.missions[id].badgeEarned;
      if (isEarned && !wasEarned) {
        const badgeTitle = MISSIONS_DATA[id].badgeTitle[progress.language];
        setToastMsg(`${TRANSLATIONS[progress.language].toast.badgeUnlocked}: ${badgeTitle}`);
      }
      prevBadgesRef.current[id] = isEarned;
    });
  }, [progress.missions, progress.language]);

  const evaluateMissionCompletion = (
    id: MissionId,
    mp: MissionProgress
  ): MissionProgress => {
    const totalQ = MISSIONS_DATA[id].quiz.length;
    const allAnswered = Object.keys(mp.quizAnswers).length >= totalQ;
    const nowCompleted = mp.simulationCompleted && allAnswered;

    return {
      ...mp,
      completed: nowCompleted,
      badgeEarned: mp.badgeEarned || nowCompleted,
    };
  };

  const handleCompleteSimulation = (missionId: MissionId) => {
    setProgress((prev) => {
      const current = prev.missions[missionId];
      if (current.simulationCompleted) return prev;

      const updatedBase: MissionProgress = {
        ...current,
        simulationCompleted: true,
        simulationScore: 10,
      };
      const evaluated = evaluateMissionCompletion(missionId, updatedBase);
      const nextMissions = { ...prev.missions, [missionId]: evaluated };
      const all4Done = ([1, 2, 3, 4] as MissionId[]).every((id) => nextMissions[id].completed);

      return {
        ...prev,
        completionDate: all4Done && !prev.completionDate ? new Date().toISOString() : prev.completionDate,
        missions: nextMissions,
      };
    });
  };

  const handleSubmitQuizAnswer = (
    missionId: MissionId,
    questionId: string,
    selectedIndex: number
  ) => {
    setProgress((prev) => {
      const current = prev.missions[missionId];
      const nextAnswers = { ...current.quizAnswers, [questionId]: selectedIndex };

      // Deterministic score: count correctly answered questions * 3 pts (max 15)
      const correctCount = MISSIONS_DATA[missionId].quiz.reduce((acc, q) => {
        return acc + (nextAnswers[q.id] === q.correctIndex ? 1 : 0);
      }, 0);
      const newQuizScore = Math.min(15, correctCount * 3);

      const updatedBase: MissionProgress = {
        ...current,
        quizAnswers: nextAnswers,
        quizBestScore: Math.max(current.quizBestScore, newQuizScore),
      };

      const evaluated = evaluateMissionCompletion(missionId, updatedBase);
      const nextMissions = { ...prev.missions, [missionId]: evaluated };
      const all4Done = ([1, 2, 3, 4] as MissionId[]).every((id) => nextMissions[id].completed);

      return {
        ...prev,
        completionDate: all4Done && !prev.completionDate ? new Date().toISOString() : prev.completionDate,
        missions: nextMissions,
      };
    });
  };

  const handleNavigate = (view: PageView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenMission = (id: MissionId) => {
    if (!isMissionUnlocked(id)) {
      handleNavigate('dashboard');
      return;
    }
    setActiveMissionId(id);
    setCurrentView('mission');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeLanguage = (lang: Language) => {
    setProgress((prev) => ({ ...prev, language: lang }));
  };

  const handleToggleFreeExplore = () => {
    setProgress((prev) => ({ ...prev, freeExplorationMode: !prev.freeExplorationMode }));
  };

  const handleConfirmReset = () => {
    const keepLang = progress.language;
    const fresh = createInitialState();
    fresh.language = keepLang;
    setProgress(fresh);
    setResetModalOpen(false);
    setToastMsg(TRANSLATIONS[keepLang].toast.progressReset);
    if (currentView === 'mission') {
      setCurrentView('dashboard');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070D19] text-[#F4F1EA]">
      <Navbar
        language={language}
        currentView={currentView}
        onNavigate={handleNavigate}
        onChangeLanguage={handleChangeLanguage}
      />

      {/* Achievement / Action Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          className="no-print fixed bottom-5 end-5 z-50 flex items-center gap-2.5 rounded-xl border border-[#D4AF37]/60 bg-[#0F1B33] px-4 py-3 text-sm font-medium text-[#F8E7A1] shadow-2xl"
        >
          {toastMsg.includes(':') ? (
            <Award className="h-5 w-5 shrink-0 text-[#E6C767]" />
          ) : (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
          )}
          <span>{toastMsg}</span>
        </div>
      )}

      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            language={language}
            completedMissionsCount={completedCount}
            totalScore={totalScore}
            onNavigate={handleNavigate}
            onOpenMission={handleOpenMission}
          />
        )}

        {currentView === 'intro' && (
          <IntroFalakView language={language} onNavigate={handleNavigate} />
        )}

        {currentView === 'dashboard' && (
          <MissionDashboardView
            language={language}
            progress={progress}
            totalScore={totalScore}
            completedCount={completedCount}
            isMissionUnlocked={isMissionUnlocked}
            onOpenMission={handleOpenMission}
            onToggleFreeExplore={handleToggleFreeExplore}
            onRequestReset={() => setResetModalOpen(true)}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'mission' && (
          <MissionWorkspace
            language={language}
            missionId={activeMissionId}
            missionProgress={progress.missions[activeMissionId]}
            onCompleteSimulation={handleCompleteSimulation}
            onSubmitQuizAnswer={handleSubmitQuizAnswer}
            onOpenMission={handleOpenMission}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'achievements' && (
          <AchievementsView
            language={language}
            progress={progress}
            totalScore={totalScore}
            completedCount={completedCount}
            onUpdateCertificateName={(name) =>
              setProgress((prev) => ({ ...prev, certificateName: name }))
            }
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'references' && <ReferencesView language={language} />}

        {currentView === 'about' && <AboutView language={language} />}

        {currentView === 'feedback' && (
          <FeedbackView
            language={language}
            formState={feedbackForm}
            submitPhase={feedbackPhase}
            onChangeForm={setFeedbackForm}
            onChangePhase={setFeedbackPhase}
            onResetForm={() => {
              setFeedbackForm(createEmptyFeedbackForm());
              setFeedbackPhase('idle');
            }}
          />
        )}
      </main>

      <footer className="no-print border-t border-slate-800/80 bg-[#050A14] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 text-center sm:text-start">
          <span>{t.footer.copyright}</span>
          <span>{t.footer.disclaimerShort}</span>
        </div>
      </footer>

      <ResetModal
        language={language}
        isOpen={resetModalOpen}
        onConfirm={handleConfirmReset}
        onCancel={() => setResetModalOpen(false)}
      />
    </div>
  );
}
