export interface SubjectRecord {
  id: number;
  name: string;
  category: string;
  credits: number;
  exam: string; // ISO date, e.g. '2026-08-03'
  progress: number; // 0-100
}

export type ExamTier = 'danger' | 'accent' | 'neutral';

export interface SubjectDerived extends SubjectRecord {
  daysLeft: number;
  examLabel: string;
  tier: ExamTier;
  badgeLabel: string;
}

export interface RecentSession {
  when: string;
  subject: string;
  duration: string;
}

export interface CalendarSession {
  subject: string;
  min: number;
}

export interface CalendarDayRecord {
  date: string; // ISO date for the day this column represents
  label: string;
  num: number;
  sessions: CalendarSession[];
}

export interface AppSettings {
  accentColor: string;
  weeklyGoalHours: number;
  defaultSessionMinutes: number;
}

export type SessionLength = 25 | 50 | 90;

export type TimerPhase = 'setup' | 'active' | 'revealing' | 'done';

export type Screen = 'dashboard' | 'subjects' | 'calendar' | 'timer';
