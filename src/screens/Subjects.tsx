import { ExamBadge } from '../components/ExamBadge';
import { ProgressBar } from '../components/ProgressBar';
import type { SubjectRecord } from '../types';
import { deriveSubject } from '../utils/subjects';

interface SubjectsProps {
  subjects: SubjectRecord[];
  onStartSubject: (subjectId: number) => void;
}

export function Subjects({ subjects, onStartSubject }: SubjectsProps) {
  const derived = subjects.map((s) => deriveSubject(s));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h1 className="page-title">Subjects</h1>
        <p className="page-subtitle">{subjects.length} courses this semester</p>
      </div>
      <div className="subjects-list">
        {derived.map((s) => (
          <div className="subject-row" key={s.id}>
            <div className="subject-row-main">
              <div className="subject-row-head">
                <p className="subject-row-name">{s.name}</p>
                <span className="pill pill-accent">{s.category}</span>
                <span className="pill pill-neutral">{s.credits} CFU</span>
              </div>
              <div className="subject-row-progress">
                <ProgressBar progress={s.progress} size="lg" />
                <span className="subject-row-progress-label">{s.progress}% ready</span>
              </div>
            </div>
            <div className="subject-row-side">
              <p className="subject-row-exam">Exam · {s.examLabel}</p>
              <ExamBadge tier={s.tier} label={s.badgeLabel} />
            </div>
            <button className="btn-outline-sm" onClick={() => onStartSubject(s.id)}>
              Start
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
