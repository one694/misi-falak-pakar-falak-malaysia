export type Language = 'bm' | 'en' | 'ar';

export type LocalizedText = Record<Language, string>;

export type PageView =
  | 'home'
  | 'intro'
  | 'dashboard'
  | 'mission'
  | 'achievements'
  | 'references'
  | 'about'
  | 'feedback';

export type MissionId = 1 | 2 | 3 | 4;

export interface QuizQuestion {
  id: string;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
  citation: LocalizedText;
}

export interface MissionNoteSection {
  title: LocalizedText;
  body: LocalizedText;
  keyFact?: LocalizedText;
}

export interface MissionContent {
  id: MissionId;
  badgeTitle: LocalizedText;
  title: LocalizedText;
  shortDesc: LocalizedText;
  narrative: LocalizedText;
  objectives: LocalizedText[];
  notes: MissionNoteSection[];
  simulationGuide: LocalizedText;
  quiz: QuizQuestion[];
  summary: LocalizedText;
  referenceIds: string[];
}

export interface MissionProgress {
  simulationCompleted: boolean;
  simulationScore: number; // max 10
  quizAnswers: Record<string, number>; // questionId -> selected option index
  quizBestScore: number; // max 15
  completed: boolean;
  badgeEarned: boolean;
}

export interface AppProgressState {
  language: Language;
  freeExplorationMode: boolean;
  certificateName: string;
  completionDate: string | null;
  missions: Record<MissionId, MissionProgress>;
}

export interface ReferenceItem {
  id: string;
  institution: string;
  title: string;
  year: string;
  url: string;
  topics: LocalizedText;
  missionTags: MissionId[];
  verificationNote?: LocalizedText;
}

export interface TeamMember {
  name: string;
  matricNo: string;
}

export type FeedbackLikertKey =
  | 'strongly_agree'
  | 'agree'
  | 'neutral'
  | 'disagree'
  | 'strongly_disagree';

export interface FeedbackFormState {
  overallRating: number | null;
  designRating: FeedbackLikertKey | null;
  contentRating: FeedbackLikertKey | null;
  interactiveRating: FeedbackLikertKey | null;
  learningRating: FeedbackLikertKey | null;
  favoriteMission: MissionId | null;
  comments: string;
}

