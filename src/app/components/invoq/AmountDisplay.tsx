import { cn } from '../../../lib/utils';

export interface AmountDisplayProps {
  amount: number;
  currency?: string;
  size?: 'sm' | 'md' | 'lg';
  showGST?: boolean;
  gstRate?: number;
  className?: string;
}

export function AmountDisplay({
  amount,
  currency = '₹',
  size = 'md',
  showGST = false,
  gstRate = 18,
  className,
}: AmountDisplayProps) {
  const gstAmount = (amount * gstRate) / 100;
  const total = amount + gstAmount;

  const formatAmount = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className={cn('space-y-1', className)}>
      <div
        className={cn('flex items-baseline gap-1 font-semibold text-[var(--charcoal-900)] mono-amount', {
          'text-sm': size === 'sm',
          'text-lg': size === 'md',
          'text-2xl': size === 'lg',
        })}
      >
        <span className="text-[var(--charcoal-600)]">{currency}</span>
        <span>{formatAmount(showGST ? total : amount)}</span>
      </div>
      {showGST && (
        <div className="text-xs text-[var(--charcoal-600)] space-y-0.5">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span className="mono-amount">
              {currency} {formatAmount(amount)}
            </span>
          </div>
          <div className="flex justify-between">
            <span>GST ({gstRate}%):</span>
            <span className="mono-amount">
              {currency} {formatAmount(gstAmount)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
