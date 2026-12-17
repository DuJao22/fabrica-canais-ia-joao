export type Platform = 'Instagram' | 'TikTok' | 'YouTube' | 'Geral';

export type SkillId =
  | 'muse'
  | 'roteiro'
  | 'producao'
  | 'instagram'
  | 'tiktok'
  | 'youtube'
  | 'automacao'
  | 'afiliados';

export interface SkillMeta {
  id: SkillId;
  label: string;
  description: string;
}

export interface LessonStep {
  title: string;
  detail: string;
}

export interface PracticalExample {
  channelName: string;
  scenario: string;
  outputSnippet: string;
}

export interface CommonMistake {
  mistake: string;
  howToAvoid: string;
}

export interface Lesson {
  id: string;
  globalNumber: number;
  moduleId: number;
  lessonNumber: number;
  title: string;
  platform: Platform;
  skills: SkillId[];
  durationMinutes: number;
  objective: string;
  description: string;
  whatYouWillLearn: string[];
  stepByStep: LessonStep[];
  musePrompt: string;
  practicalExample: PracticalExample;
  commonMistakes: CommonMistake[];
  checklist: string[];
  hasReferralBox?: boolean;
}

export interface CourseModule {
  id: number;
  title: string;
  summary: string;
  platformFocus: Platform;
  lessons: Lesson[];
}

export interface CourseProgressState {
  completedLessons: string[];
  favoriteLessons: string[];
  checklistState: Record<string, boolean[]>;
  lastVisitedLessonId: string | null;
}

export interface ToastItem {
  id: string;
  message: string;
}
