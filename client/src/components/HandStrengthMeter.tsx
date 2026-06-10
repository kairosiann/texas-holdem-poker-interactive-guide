import { cn } from '@/lib/utils';

interface HandStrengthMeterProps {
  strength: number; // 0-100
  label?: string;
  className?: string;
}

export default function HandStrengthMeter({
  strength,
  label,
  className,
}: HandStrengthMeterProps) {
  const getColor = (value: number) => {
    if (value >= 80) return 'bg-green-600';
    if (value >= 60) return 'bg-emerald-500';
    if (value >= 40) return 'bg-yellow-500';
    if (value >= 20) return 'bg-orange-500';
    return 'bg-red-600';
  };

  const getLabel = (value: number) => {
    if (value >= 80) return 'Premium';
    if (value >= 60) return 'Strong';
    if (value >= 40) return 'Good';
    if (value >= 20) return 'Marginal';
    return 'Weak';
  };

  return (
    <div className={cn('w-full', className)}>
      {label && <p className="text-sm font-semibold text-foreground mb-2">{label}</p>}
      <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
        <div
          className={cn('h-full transition-all duration-500 ease-out', getColor(strength))}
          style={{ width: `${strength}%` }}
        />
      </div>
      <div className="flex justify-between items-center mt-2">
        <span className="text-xs text-muted-foreground">{strength}%</span>
        <span className="text-xs font-semibold text-primary">{getLabel(strength)}</span>
      </div>
    </div>
  );
}
