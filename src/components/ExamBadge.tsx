import type { ExamTier } from '../types';

interface ExamBadgeProps {
  tier: ExamTier;
  label: string;
}

export function ExamBadge({ tier, label }: ExamBadgeProps) {
  const cls = tier === 'danger' ? 'badge-danger' : tier === 'accent' ? 'badge-accent' : 'badge-neutral';
  return <span className={`badge ${cls}`}>{label}</span>;
}
