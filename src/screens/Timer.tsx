import type { StudyTimer } from '../hooks/useStudyTimer';
import type { SessionLength, SubjectRecord } from '../types';
import { formatElapsed } from '../utils/format';

const RING_CIRCUMFERENCE = 590.6;
const DURATIONS: SessionLength[] = [25, 50, 90];

interface TimerProps {
  subjects: SubjectRecord[];
  defaultSessionMinutes: number;
  currentStreakDays: number;
  timer: StudyTimer;
}

export function Timer({ subjects, defaultSessionMinutes, currentStreakDays, timer }: TimerProps) {
  const activeSubject = subjects.find((s) => s.id === timer.subjectId) ?? subjects[0];

  return (
    <div className="timer-page">
      <div className="timer-head">
        <h1 className="page-title">Focus session</h1>
        <p className="page-subtitle">Deep work, tracked automatically.</p>
      </div>

      <div className="glass-panel timer-card">
        {timer.phase === 'setup' && (
          <SetupPhase
            subjects={subjects}
            defaultSessionMinutes={defaultSessionMinutes}
            timer={timer}
          />
        )}
        {timer.phase === 'active' && <ActivePhase activeSubjectName={activeSubject.name} timer={timer} />}
        {timer.phase === 'revealing' && <RevealingPhase />}
        {timer.phase === 'done' && (
          <DonePhase activeSubjectName={activeSubject.name} currentStreakDays={currentStreakDays} timer={timer} />
        )}
      </div>
    </div>
  );
}

function SetupPhase({
  subjects,
  defaultSessionMinutes,
  timer,
}: {
  subjects: SubjectRecord[];
  defaultSessionMinutes: number;
  timer: StudyTimer;
}) {
  return (
    <div className="timer-setup">
      <p className="timer-eyebrow">Choose a subject</p>
      <div className="chip-row">
        {subjects.map((s) => (
          <button
            key={s.id}
            className={`chip${s.id === timer.subjectId ? ' selected' : ''}`}
            onClick={() => timer.selectSubject(s.id)}
          >
            {s.name}
          </button>
        ))}
      </div>
      <p className="timer-eyebrow">Session length</p>
      <div className="chip-row">
        {DURATIONS.map((min) => {
          const selected = timer.rawPlannedMin === min || (!timer.rawPlannedMin && defaultSessionMinutes === min);
          return (
            <button
              key={min}
              className={`chip${selected ? ' selected' : ''}`}
              onClick={() => timer.selectDuration(min)}
            >
              {min} min
            </button>
          );
        })}
      </div>
      <button className="btn-primary-lg" onClick={timer.startSession}>
        Start session
      </button>
    </div>
  );
}

function ActivePhase({ activeSubjectName, timer }: { activeSubjectName: string; timer: StudyTimer }) {
  const livePct = Math.min(100, (timer.elapsed / (timer.plannedMin * 60)) * 100);
  const ringOffset = RING_CIRCUMFERENCE * (1 - livePct / 100);

  return (
    <div className="timer-phase-col">
      <svg width="220" height="220" viewBox="0 0 220 220">
        <circle cx="110" cy="110" r="94" fill="none" stroke="var(--border)" strokeWidth="10" />
        <circle
          className="ring-progress"
          cx="110"
          cy="110"
          r="94"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={ringOffset}
          transform="rotate(-90 110 110)"
        />
        <text x="110" y="104" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="34" fontWeight="600" fill="var(--text)">
          {formatElapsed(timer.elapsed)}
        </text>
        <text x="110" y="128" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="13" fill="var(--text-3)">
          {activeSubjectName}
        </text>
      </svg>
      <div className="timer-actions">
        <button className="btn-outline" onClick={timer.togglePause}>
          {timer.running ? 'Pause' : 'Resume'}
        </button>
        <button className="btn-primary" onClick={timer.finishSession}>
          Finish session
        </button>
      </div>
    </div>
  );
}

function RevealingPhase() {
  return (
    <div className="timer-phase-col">
      <svg width="220" height="220" viewBox="0 0 220 220">
        <circle cx="110" cy="110" r="94" fill="none" stroke="var(--border)" strokeWidth="10" />
        <circle
          className="ring-progress"
          cx="110"
          cy="110"
          r="94"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={0}
          transform="rotate(-90 110 110)"
        />
      </svg>
      <div className="timer-skeleton-wrap">
        <div className="shimmer-bar" style={{ height: 14, width: '70%' }} />
        <div className="shimmer-bar" style={{ height: 14, width: '45%' }} />
      </div>
    </div>
  );
}

function DonePhase({
  activeSubjectName,
  currentStreakDays,
  timer,
}: {
  activeSubjectName: string;
  currentStreakDays: number;
  timer: StudyTimer;
}) {
  const xp = Math.max(10, Math.round(timer.elapsed / 60) * 2);

  return (
    <div className="timer-done-wrap">
      <svg width="220" height="220" viewBox="0 0 220 220">
        <circle cx="110" cy="110" r="94" fill="none" stroke="var(--border)" strokeWidth="10" />
        <circle
          cx="110"
          cy="110"
          r="94"
          fill="none"
          stroke="var(--success)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={0}
          transform="rotate(-90 110 110)"
        />
        <text x="110" y="104" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="30" fontWeight="600" fill="var(--text)">
          {formatElapsed(timer.elapsed)}
        </text>
        <text x="110" y="128" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="13" fill="var(--text-3)">
          session complete
        </text>
      </svg>
      <p className="timer-done-text">
        <strong>{activeSubjectName}</strong> — nice focus.
      </p>
      <p className="timer-done-meta">
        {currentStreakDays + 1} day streak · +{xp} xp
      </p>
      <button className="btn-outline" onClick={timer.startAnother}>
        Start another session
      </button>
    </div>
  );
}
