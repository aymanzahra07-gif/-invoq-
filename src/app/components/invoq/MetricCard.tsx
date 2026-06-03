import { LucideIcon } from 'lucide-react';
import { cn } from '../../../lib/utils';
import { AmountDisplay } from './AmountDisplay';

export interface MetricCardProps {
  title: string;
  value: number | string;
  icon?: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  isAmount?: boolean;
  className?: string;
}

export function MetricCard({ title, value, icon: Icon, trend, isAmount, className }: MetricCardProps) {
  return (
    <div className={cn('bg-white rounded-lg p-4 border border-[var(--border)]', className)}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-[var(--charcoal-600)] mb-2">{title}</p>
          {isAmount && typeof value === 'number' ? (
            <AmountDisplay amount={value} size="lg" />
          ) : (
            <p className="text-2xl font-semibold text-[var(--charcoal-900)] mono-amount">{value}</p>
          )}
          {trend && (
            <p
              className={cn('text-xs mt-2', {
                'text-[var(--green-500)]': trend.isPositive,
                'text-[var(--red-500)]': !trend.isPositive,
              })}
            >
              {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}% from last month
            </p>
          )}
        </div>
        {Icon && (
          <div className="p-2 bg-[var(--orange-100)] rounded-lg">
            <Icon className="h-5 w-5 text-[var(--orange-500)]" />
          </div>
        )}
      </div>
    </div>
  );
}
