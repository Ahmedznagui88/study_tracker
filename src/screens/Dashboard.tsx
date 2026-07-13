import type { ChangeEvent } from 'react';
import { ExamBadge } from '../components/ExamBadge';
import { PlayIcon } from '../components/icons';
import { ProgressBar } from '../components/ProgressBar';
import type { AppSettings, CalendarDayRecord, RecentSession, SubjectRecord } from '../types';
import { deriveSubject, sortByExamProximity } from '../utils/subjects';

const GOAL_RING_CIRCUMFERENCE = 364.4;

interface DashboardProps {
  subjects: SubjectRecord[];
  calendarWeek: CalendarDayRecord[];
  recentSessions: RecentSession[];
  settings: AppSettings;
  weekHours: number;
  sparkline: number[];
  currentStreakDays: number;
  quickTask: string;
  onQuickTaskChange: (value: string) => void;
  onQuickStart: () => void;
  onStartSubject: (subjectId: number) => void;
}

export function Dashboard({
  subjects,
  calendarWeek,
  recentSessions,
  settings,
  weekHours,
  sparkline,
  currentStreakDays,
  quickTask,
  onQuickTaskChange,
  onQuickStart,
  onStartSubject,
}: DashboardProps) {
  const derived = sortByExamProximity(subjects.map((s) => deriveSubject(s)));
  const topSubjects = derived.slice(0, 3);
  const nextExam = derived[0];

  const weekTotalMin = calendarWeek.reduce(
    (sum, d) => sum + d.sessions.reduce((s2, x) => s2 + x.min, 0),
    0,
  );
  const goalPct = Math.min(100, Math.round((weekTotalMin / 60 / settings.weeklyGoalHours) * 100));
  const goalRingOffset = GOAL_RING_CIRCUMFERENCE * (1 - goalPct / 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div>
        <h1 className="page-title-lg">Good to see you back</h1>
        <p className="page-subtitle">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </div>

      <div className="glass-panel quick-bar">
        <input
          type="text"
          placeholder="What are you working on?"
          value={quickTask}
          onChange={(e: ChangeEvent<HTMLInputElement>) => onQuickTaskChange(e.target.value)}
          className="quick-bar-input"
        />
        <span className="quick-bar-timer">00:00:00</span>
        <button className="btn-primary" onClick={onQuickStart}>
          Start
        </button>
      </div>

      <div className="stat-grid">
        <div className="card">
          <p className="stat-eyebrow">This week</p>
          <p className="stat-value">{weekHours}h</p>
          <div className="sparkline">
            {sparkline.map((v, i) => (
              <div key={i} className="sparkline-bar" style={{ height: `${Math.round(v * 100)}%` }} />
            ))}
          </div>
        </div>
        <div className="card">
          <p className="stat-eyebrow">Current streak</p>
          <p className="stat-value">{currentStreakDays} days</p>
          <p className="stat-caption">Keep it going — one session today.</p>
        </div>
        <div className="card">
          <p className="stat-eyebrow">Next exam</p>
          <p className="next-exam-name">{nextExam.name}</p>
          <ExamBadge tier={nextExam.tier} label={nextExam.badgeLabel} />
        </div>
      </div>

      <div className="dash-grid">
        <div className="card-lg panel-col">
          <p className="panel-title">Subjects at a glance</p>
          <div className="subject-glance-list">
            {topSubjects.map((s) => (
              <div className="subject-glance-row" key={s.id}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p className="subject-name">{s.name}</p>
                  <p className="subject-meta">
                    {s.credits} CFU · exam {s.examLabel}
                  </p>
                </div>
                <ProgressBar progress={s.progress} size="sm" />
                <span className="progress-pct">{s.progress}%</span>
                <button className="play-btn" onClick={() => onStartSubject(s.id)} aria-label={`Start ${s.name}`}>
                  <PlayIcon />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="goal-card">
          <p className="goal-card-title">Weekly goal</p>
          <svg width="140" height="140" viewBox="0 0 140 140">
            <circle cx="70" cy="70" r="58" fill="none" stroke="var(--border)" strokeWidth="10" />
            <circle
              className="ring-progress"
              cx="70"
              cy="70"
              r="58"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={GOAL_RING_CIRCUMFERENCE}
              strokeDashoffset={goalRingOffset}
              transform="rotate(-90 70 70)"
            />
            <text x="70" y="66" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="22" fontWeight="600" fill="var(--text)">
              {goalPct}%
            </text>
            <text x="70" y="84" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fill="var(--text-3)">
              of {settings.weeklyGoalHours}h
            </text>
          </svg>
        </div>
      </div>

      <div className="card-lg" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <p className="panel-title">Recent sessions</p>
        {recentSessions.map((r, i) => (
          <div className="recent-row" key={i}>
            <span className="recent-when">{r.when}</span>
            <span className="recent-subject">{r.subject}</span>
            <span className="recent-duration">{r.duration}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

