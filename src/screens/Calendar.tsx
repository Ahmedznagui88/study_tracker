import type { CalendarDayRecord } from '../types';
import { formatMinutes } from '../utils/format';

interface CalendarProps {
  calendarWeek: CalendarDayRecord[];
}

function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function weekRangeLabel(days: CalendarDayRecord[]): string {
  const first = new Date(`${days[0].date}T00:00:00`);
  const last = new Date(`${days[days.length - 1].date}T00:00:00`);
  const firstMonth = first.toLocaleDateString('en-US', { month: 'short' });
  const lastMonth = last.toLocaleDateString('en-US', { month: 'short' });
  const year = last.getFullYear();
  return firstMonth === lastMonth
    ? `${firstMonth} ${first.getDate()} – ${last.getDate()}, ${year}`
    : `${firstMonth} ${first.getDate()} – ${lastMonth} ${last.getDate()}, ${year}`;
}

export function Calendar({ calendarWeek }: CalendarProps) {
  const today = isoDate(new Date());
  const weekTotalMin = calendarWeek.reduce((sum, d) => sum + d.sessions.reduce((s2, x) => s2 + x.min, 0), 0);
  const weekTotalLabel = `${Math.floor(weekTotalMin / 60)}h ${weekTotalMin % 60}m`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div className="calendar-head">
        <div>
          <h1 className="page-title">This week</h1>
          <p className="page-subtitle">{weekRangeLabel(calendarWeek)}</p>
        </div>
        <p className="calendar-total">
          Total · <strong>{weekTotalLabel}</strong>
        </p>
      </div>
      <div className="calendar-grid">
        {calendarWeek.map((d) => {
          const isToday = d.date === today;
          return (
            <div key={d.date} className={`calendar-day${isToday ? ' today' : ''}`}>
              <div className="calendar-day-head">
                <span className="calendar-day-label">{d.label}</span>
                <span className={`calendar-day-num${isToday ? ' today' : ''}`}>{d.num}</span>
              </div>
              <div className="calendar-day-body">
                {d.sessions.map((sess, i) => (
                  <div className="calendar-session" key={i}>
                    <p className="calendar-session-subject">{sess.subject}</p>
                    <p className="calendar-session-duration">{formatMinutes(sess.min)}</p>
                  </div>
                ))}
                {d.sessions.length === 0 && <span className="calendar-empty">—</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
