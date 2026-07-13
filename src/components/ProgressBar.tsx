interface ProgressBarProps {
  progress: number;
  size?: 'sm' | 'lg';
}

export function ProgressBar({ progress, size = 'sm' }: ProgressBarProps) {
  return (
    <div className={size === 'sm' ? 'progress-track-sm' : 'progress-track-lg'}>
      <div className="progress-fill" style={{ width: `${progress}%` }} />
    </div>
  );
}
