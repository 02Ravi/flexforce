import { getFitBand } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface FitScoreBadgeProps {
  score: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const colorClasses = {
  green: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  yellow: 'bg-amber-100 text-amber-800 border-amber-200',
  orange: 'bg-orange-100 text-orange-800 border-orange-200',
  red: 'bg-red-100 text-red-800 border-red-200',
};

const barColors = {
  green: 'bg-emerald-500',
  yellow: 'bg-amber-500',
  orange: 'bg-orange-500',
  red: 'bg-red-500',
};

export function FitScoreBadge({ score, showLabel = true, size = 'md' }: FitScoreBadgeProps) {
  const band = getFitBand(score);
  const color = band.color as keyof typeof colorClasses;

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-2">
        <div className="h-2 w-20 overflow-hidden rounded-full bg-slate-200">
          <div
            className={cn('h-full rounded-full transition-all', barColors[color])}
            style={{ width: `${score}%` }}
          />
        </div>
        <span
          className={cn(
            'inline-flex items-center rounded-full border font-semibold',
            colorClasses[color],
            sizeClasses[size]
          )}
        >
          {score}/100
        </span>
      </div>
      {showLabel && (
        <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
          {band.label}
        </span>
      )}
    </div>
  );
}
