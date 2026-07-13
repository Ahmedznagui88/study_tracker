import type { Screen } from '../types';
import { CalendarIcon, DashboardIcon, SubjectsIcon, TimerIcon } from './icons';

interface NavItem {
  screen: Screen;
  label: string;
  Icon: typeof DashboardIcon;
}

const NAV_ITEMS: NavItem[] = [
  { screen: 'dashboard', label: 'Dashboard', Icon: DashboardIcon },
  { screen: 'subjects', label: 'Subjects', Icon: SubjectsIcon },
  { screen: 'calendar', label: 'Calendar', Icon: CalendarIcon },
  { screen: 'timer', label: 'Timer', Icon: TimerIcon },
];

interface SidebarProps {
  screen: Screen;
  onNavigate: (screen: Screen) => void;
  dark: boolean;
  onToggleTheme: () => void;
}

export function Sidebar({ screen, onNavigate, dark, onToggleTheme }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo" />
        <div className="sidebar-brand-text">
          <span className="sidebar-brand-name">Cadence</span>
          <span className="sidebar-brand-sub">study tracker</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map(({ screen: itemScreen, label, Icon }) => (
          <button
            key={itemScreen}
            className={`nav-btn${screen === itemScreen ? ' active' : ''}`}
            onClick={() => onNavigate(itemScreen)}
          >
            <Icon />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-spacer" />

      <div className="sidebar-footer">
        <span className="theme-label">{dark ? 'Dark' : 'Light'}</span>
        <button className="toggle-track" onClick={onToggleTheme} aria-label="Toggle theme">
          <div className="toggle-knob" style={{ left: dark ? 23 : 3 }} />
        </button>
      </div>
    </aside>
  );
}
