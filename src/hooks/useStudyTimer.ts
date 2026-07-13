import { useCallback, useEffect, useRef, useState } from 'react';
import type { SessionLength, TimerPhase } from '../types';

export function useStudyTimer(defaultSessionMinutes: number, initialSubjectId: number) {
  const [subjectId, setSubjectId] = useState(initialSubjectId);
  const [plannedMin, setPlannedMin] = useState<SessionLength | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<TimerPhase>('setup');
  const revealTimeout = useRef<number | null>(null);

  // Interval lives at this hook's level (not inside the Timer screen) so a
  // session keeps counting in the background while the user browses other
  // screens, and picks back up when they return to Timer.
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(
    () => () => {
      if (revealTimeout.current) window.clearTimeout(revealTimeout.current);
    },
    [],
  );

  const selectSubject = useCallback((id: number) => setSubjectId(id), []);
  const selectDuration = useCallback((min: SessionLength) => setPlannedMin(min), []);

  const startSession = useCallback(() => {
    setElapsed(0);
    setPhase('active');
    setRunning(true);
  }, []);

  const togglePause = useCallback(() => setRunning((r) => !r), []);

  const finishSession = useCallback(() => {
    setRunning(false);
    setPhase('revealing');
    revealTimeout.current = window.setTimeout(() => setPhase('done'), 900);
  }, []);

  const startAnother = useCallback(() => {
    setPhase('setup');
    setElapsed(0);
    setRunning(false);
  }, []);

  const quickStart = useCallback((id: number) => {
    setRunning(false);
    setElapsed(0);
    setPhase('setup');
    setSubjectId(id);
  }, []);

  return {
    phase,
    subjectId,
    plannedMin: plannedMin ?? (defaultSessionMinutes as SessionLength),
    rawPlannedMin: plannedMin,
    elapsed,
    running,
    selectSubject,
    selectDuration,
    startSession,
    togglePause,
    finishSession,
    startAnother,
    quickStart,
  };
}

export type StudyTimer = ReturnType<typeof useStudyTimer>;
