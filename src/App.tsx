import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { useAppData } from './hooks/useAppData';
import { useStudyTimer } from './hooks/useStudyTimer';
import { Calendar } from './screens/Calendar';
import { Dashboard } from './screens/Dashboard';
import { Subjects } from './screens/Subjects';
import { Timer } from './screens/Timer';
import { computeThemeVars, themeVarsToStyle } from './theme';
import type { Screen } from './types';
import { deriveSubject, sortByExamProximity } from './utils/subjects';
import './styles.css';

export default function App() {
  const data = useAppData();
  const [dark, setDark] = useState(false);
  const [screen, setScreen] = useState<Screen>('dashboard');
  const [quickTask, setQuickTask] = useState('');

  const defaultTimerSubjectId = data
    ? sortByExamProximity(data.subjects.map((s) => deriveSubject(s)))[0].id
    : 0;
  const timer = useStudyTimer(data?.settings.defaultSessionMinutes ?? 50, defaultTimerSubjectId);

  if (!data) return null;

  const vars = computeThemeVars(dark, data.settings.accentColor);
  const rootStyle = { ...themeVarsToStyle(vars) };

  const goToTimerWithSubject = (subjectId: number) => {
    timer.quickStart(subjectId);
    setScreen('timer');
  };

  const topSubjectId = sortByExamProximity(data.subjects.map((s) => deriveSubject(s)))[0].id;

  return (
    <div className="app-root" style={rootStyle}>
      <Sidebar screen={screen} onNavigate={setScreen} dark={dark} onToggleTheme={() => setDark((d) => !d)} />
      <main className="main">
        <div className="main-inner">
          {screen === 'dashboard' && (
            <Dashboard
              subjects={data.subjects}
              calendarWeek={data.calendarWeek}
              recentSessions={data.recentSessions}
              settings={data.settings}
              weekHours={data.summary.weekHours}
              sparkline={data.summary.sparkline}
              currentStreakDays={data.summary.currentStreakDays}
              quickTask={quickTask}
              onQuickTaskChange={setQuickTask}
              onQuickStart={() => goToTimerWithSubject(topSubjectId)}
              onStartSubject={goToTimerWithSubject}
            />
          )}
          {screen === 'subjects' && <Subjects subjects={data.subjects} onStartSubject={goToTimerWithSubject} />}
          {screen === 'calendar' && <Calendar calendarWeek={data.calendarWeek} />}
          {screen === 'timer' && (
            <Timer
              subjects={data.subjects}
              defaultSessionMinutes={data.settings.defaultSessionMinutes}
              currentStreakDays={data.summary.currentStreakDays}
              timer={timer}
            />
          )}
        </div>
      </main>
    </div>
  );
}
