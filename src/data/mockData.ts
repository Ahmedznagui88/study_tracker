import type { CalendarDayRecord, RecentSession, SubjectRecord } from '../types';

export const SUBJECTS: SubjectRecord[] = [
  { id: 1, name: 'Analysis I', category: 'Mathematics', credits: 9, exam: '2026-08-03', progress: 72 },
  { id: 2, name: 'Programming Fundamentals', category: 'Computer Science', credits: 6, exam: '2026-07-28', progress: 45 },
  { id: 3, name: 'Geometry', category: 'Mathematics', credits: 6, exam: '2026-08-10', progress: 30 },
  { id: 4, name: 'General Physics', category: 'Physics', credits: 9, exam: '2026-09-02', progress: 15 },
  { id: 5, name: 'Linear Algebra', category: 'Mathematics', credits: 6, exam: '2026-08-17', progress: 58 },
];

// Week of Mon Jul 13 – Sun Jul 19, 2026.
export const CALENDAR_WEEK: CalendarDayRecord[] = [
  { date: '2026-07-13', label: 'Mon', num: 13, sessions: [{ subject: 'Analysis I', min: 45 }] },
  {
    date: '2026-07-14',
    label: 'Tue',
    num: 14,
    sessions: [
      { subject: 'Programming Fundamentals', min: 90 },
      { subject: 'General Physics', min: 40 },
    ],
  },
  { date: '2026-07-15', label: 'Wed', num: 15, sessions: [{ subject: 'Geometry', min: 60 }] },
  { date: '2026-07-16', label: 'Thu', num: 16, sessions: [] },
  { date: '2026-07-17', label: 'Fri', num: 17, sessions: [{ subject: 'Analysis I', min: 120 }] },
  { date: '2026-07-18', label: 'Sat', num: 18, sessions: [{ subject: 'Linear Algebra', min: 80 }] },
  { date: '2026-07-19', label: 'Sun', num: 19, sessions: [] },
];

export const RECENT_SESSIONS: RecentSession[] = [
  { when: 'Yesterday', subject: 'Analysis I', duration: '1h 45m' },
  { when: 'Yesterday', subject: 'Linear Algebra', duration: '50m' },
  { when: '2 days ago', subject: 'Programming Fundamentals', duration: '2h 10m' },
  { when: '3 days ago', subject: 'Geometry', duration: '1h 05m' },
];

export const WEEK_SPARKLINE = [0.4, 0.65, 0.3, 0.8, 0.55, 0.9, 0.2];
export const WEEK_HOURS = 14.5;
export const CURRENT_STREAK_DAYS = 6;
