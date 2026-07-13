import type { ExamTier, SubjectDerived, SubjectRecord } from '../types';

export function deriveSubject(s: SubjectRecord, now: Date = new Date()): SubjectDerived {
  const examDate = new Date(`${s.exam}T00:00:00`);
  const daysLeft = Math.max(0, Math.round((examDate.getTime() - now.getTime()) / 86_400_000));
  const tier: ExamTier = daysLeft <= 7 ? 'danger' : daysLeft <= 21 ? 'accent' : 'neutral';

  return {
    ...s,
    daysLeft,
    tier,
    examLabel: examDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    badgeLabel: daysLeft === 0 ? 'today' : `${daysLeft}d left`,
  };
}

export function badgeClassForTier(tier: ExamTier): string {
  switch (tier) {
    case 'danger':
      return 'badge badge-danger';
    case 'accent':
      return 'badge badge-accent';
    default:
      return 'badge badge-neutral';
  }
}

export function sortByExamProximity(subjects: SubjectDerived[]): SubjectDerived[] {
  return [...subjects].sort((a, b) => a.daysLeft - b.daysLeft);
}
