import { DEFAULT_ACCENT } from '../theme';
import type { AppSettings, CalendarDayRecord, RecentSession, SubjectRecord } from '../types';
import {
  CALENDAR_WEEK,
  CURRENT_STREAK_DAYS,
  RECENT_SESSIONS,
  SUBJECTS,
  WEEK_HOURS,
  WEEK_SPARKLINE,
} from './mockData';

/**
 * Thin async wrappers around the mock data set. Every real fetch in the app
 * goes through this module, so swapping the mock data for a real API later
 * only means changing the bodies below.
 */

export async function fetchSubjects(): Promise<SubjectRecord[]> {
  return SUBJECTS;
}

export async function fetchCalendarWeek(): Promise<CalendarDayRecord[]> {
  return CALENDAR_WEEK;
}

export async function fetchRecentSessions(): Promise<RecentSession[]> {
  return RECENT_SESSIONS;
}

export interface DashboardSummary {
  weekHours: number;
  sparkline: number[];
  currentStreakDays: number;
}

export async function fetchDashboardSummary(): Promise<DashboardSummary> {
  return {
    weekHours: WEEK_HOURS,
    sparkline: WEEK_SPARKLINE,
    currentStreakDays: CURRENT_STREAK_DAYS,
  };
}

export async function fetchSettings(): Promise<AppSettings> {
  return {
    accentColor: DEFAULT_ACCENT,
    weeklyGoalHours: 20,
    defaultSessionMinutes: 50,
  };
}
