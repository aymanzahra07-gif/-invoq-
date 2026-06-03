import { cn } from '../../../lib/utils';

export type InvoiceStatus = 'draft' | 'sent' | 'viewed' | 'paid' | 'overdue' | 'cancelled';

export interface StatusBadgeProps {
  status: InvoiceStatus;
  className?: string;
}

const statusConfig: Record<InvoiceStatus, { label: string; color: string; bg: string }> = {
  draft: {
    label: 'Draft',
    color: 'var(--charcoal-600)',
    bg: 'var(--charcoal-300)',
  },
  sent: {
    label: 'Sent',
    color: 'var(--blue-500)',
    bg: '#EFF6FF',
  },
  viewed: {
    label: 'Viewed',
    color: 'var(--gold-400)',
    bg: '#FEFCE8',
  },
  paid: {
    label: 'Paid',
    color: 'var(--green-500)',
    bg: '#F0FDF4',
  },
  overdue: {
    label: 'Overdue',
    color: 'var(--red-500)',
    bg: '#FEF2F2',
  },
  cancelled: {
    label: 'Cancelled',
    color: 'var(--charcoal-600)',
    bg: '#F5F5F5',
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider',
        className
      )}
      style={{
        color: config.color,
        backgroundColor: config.bg,
      }}
    >
      {config.label}
    </span>
  );
}
