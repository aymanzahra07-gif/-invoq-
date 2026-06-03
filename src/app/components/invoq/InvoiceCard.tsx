import { StatusBadge, InvoiceStatus } from './StatusBadge';
import { AmountDisplay } from './AmountDisplay';
import { MoreVertical, Eye, Download, Send } from 'lucide-react';
import { cn } from '../../../lib/utils';

export interface InvoiceCardProps {
  invoiceNumber: string;
  customerName: string;
  amount: number;
  date: string;
  status: InvoiceStatus;
  viewMode?: 'list' | 'grid';
  onView?: () => void;
  onDownload?: () => void;
  onSend?: () => void;
  className?: string;
}

export function InvoiceCard({
  invoiceNumber,
  customerName,
  amount,
  date,
  status,
  viewMode = 'list',
  onView,
  onDownload,
  onSend,
  className,
}: InvoiceCardProps) {
  if (viewMode === 'grid') {
    return (
      <div
        className={cn(
          'bg-white rounded-lg p-4 border border-[var(--border)] hover:shadow-[var(--shadow-subtle-md)] transition-shadow cursor-pointer',
          className
        )}
        onClick={onView}
      >
        <div className="flex items-start justify-between mb-3">
          <div>
            <h4 className="font-semibold text-[var(--charcoal-900)]">{invoiceNumber}</h4>
            <p className="text-sm text-[var(--charcoal-600)] mt-0.5">{customerName}</p>
          </div>
          <button className="text-[var(--charcoal-600)] hover:text-[var(--charcoal-900)]">
            <MoreVertical className="h-4 w-4" />
          </button>
        </div>
        <AmountDisplay amount={amount} size="md" className="mb-3" />
        <div className="flex items-center justify-between">
          <p className="text-xs text-[var(--charcoal-600)]">{date}</p>
          <StatusBadge status={status} />
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'bg-white rounded-lg p-4 border border-[var(--border)] hover:shadow-[var(--shadow-subtle-md)] transition-shadow',
        className
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3">
            <h4 className="font-semibold text-[var(--charcoal-900)]">{invoiceNumber}</h4>
            <StatusBadge status={status} />
          </div>
          <p className="text-sm text-[var(--charcoal-600)] mt-1">{customerName}</p>
        </div>
        <div className="text-right">
          <AmountDisplay amount={amount} size="sm" />
          <p className="text-xs text-[var(--charcoal-600)] mt-1">{date}</p>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onView}
            className="p-2 text-[var(--charcoal-600)] hover:text-[var(--orange-500)] hover:bg-[var(--orange-100)] rounded transition-colors"
            title="View"
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            onClick={onDownload}
            className="p-2 text-[var(--charcoal-600)] hover:text-[var(--orange-500)] hover:bg-[var(--orange-100)] rounded transition-colors"
            title="Download"
          >
            <Download className="h-4 w-4" />
          </button>
          <button
            onClick={onSend}
            className="p-2 text-[var(--charcoal-600)] hover:text-[var(--orange-500)] hover:bg-[var(--orange-100)] rounded transition-colors"
            title="Send"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
