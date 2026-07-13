import { useEffect, useState } from 'react';
import {
  fetchCalendarWeek,
  fetchDashboardSummary,
  fetchRecentSessions,
  fetchSettings,
  fetchSubjects,
  type DashboardSummary,
} from '../data/api';
import type { AppSettings, CalendarDayRecord, RecentSession, SubjectRecord } from '../types';

export interface AppData {
  subjects: SubjectRecord[];
  calendarWeek: CalendarDayRecord[];
  recentSessions: RecentSession[];
  settings: AppSettings;
  summary: DashboardSummary;
}

export function useAppData(): AppData | null {
  const [data, setData] = useState<AppData | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchSubjects(), fetchCalendarWeek(), fetchRecentSessions(), fetchSettings(), fetchDashboardSummary()]).then(
      ([subjects, calendarWeek, recentSessions, settings, summary]) => {
        if (cancelled) return;
        setData({ subjects, calendarWeek, recentSessions, settings, summary });
      },
    );
    return () => {
      cancelled = true;
    };
  }, []);

  return data;
}
