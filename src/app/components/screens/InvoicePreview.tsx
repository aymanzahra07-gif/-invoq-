import { Button, AmountDisplay, StatusBadge } from '../invoq';
import { ArrowLeft, Download, Send } from 'lucide-react';
import { InvoiceData } from './InvoiceBuilder';

interface InvoicePreviewProps {
  onBack: () => void;
  onSend: () => void;
  invoiceData: InvoiceData;
}

export function InvoicePreview({ onBack, onSend, invoiceData }: InvoicePreviewProps) {
  const subtotal = invoiceData.lineItems.reduce((sum, item) => sum + item.amount, 0);
  const gstRate = 18;
  const gstAmount = (subtotal * gstRate) / 100;
  const total = subtotal + gstAmount;

  return (
    <div className="min-h-screen bg-[var(--cream-base)]">
      {/* Header */}
      <header className="bg-white border-b border-[var(--border)] px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-[var(--orange-100)] rounded-lg transition-colors"
            >
              <ArrowLeft className="h-5 w-5 text-[var(--charcoal-900)]" />
            </button>
            <div>
              <h1 className="font-semibold text-[var(--charcoal-900)]">Invoice Preview</h1>
              <p className="text-sm text-[var(--charcoal-600)]">{invoiceData.invoiceNumber}</p>
            </div>
          </div>
          <StatusBadge status="draft" />
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Invoice Document */}
        <div className="bg-white rounded-lg shadow-[var(--shadow-elevated-card)] p-8 md:p-12">
          {/* Header */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="display-hero text-[var(--orange-500)] mb-2" style={{ fontSize: '2.5rem' }}>
                Invoq
              </h2>
              <p className="text-sm text-[var(--charcoal-600)]">Your Business Name</p>
              <p className="text-sm text-[var(--charcoal-600)]">123 Business Street</p>
              <p className="text-sm text-[var(--charcoal-600)]">Mumbai, MH 400001</p>
              <p className="text-sm text-[var(--charcoal-600)]">GSTIN: 27XXXXX1234X1ZX</p>
            </div>
            <div className="text-right">
              <h3 className="text-2xl font-bold text-[var(--charcoal-900)] mb-2">INVOICE</h3>
              <p className="text-sm text-[var(--charcoal-600)]">
                <span className="font-medium">Invoice #:</span> {invoiceData.invoiceNumber}
              </p>
              <p className="text-sm text-[var(--charcoal-600)]">
                <span className="font-medium">Date:</span>{' '}
                {new Date(invoiceData.invoiceDate).toLocaleDateString('en-IN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
              {invoiceData.dueDate && (
                <p className="text-sm text-[var(--charcoal-600)]">
                  <span className="font-medium">Due Date:</span>{' '}
                  {new Date(invoiceData.dueDate).toLocaleDateString('en-IN', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              )}
            </div>
          </div>

          {/* Bill To */}
          <div className="mb-6 md:mb-8 p-3 md:p-4 bg-[var(--cream-base)] rounded-lg">
            <h4 className="text-xs font-semibold text-[var(--charcoal-600)] uppercase tracking-wider mb-2">
              Bill To
            </h4>
            <p className="font-semibold text-sm md:text-base text-[var(--charcoal-900)]">{invoiceData.customerName}</p>
            <p className="text-xs md:text-sm text-[var(--charcoal-600)]">{invoiceData.customerEmail}</p>
          </div>

          {/* Line Items */}
          <div className="mb-6 md:mb-8">
            {/* Mobile View - Cards */}
            <div className="md:hidden space-y-3">
              <h4 className="text-xs font-semibold text-[var(--charcoal-600)] uppercase tracking-wider pb-2 border-b-2 border-[var(--charcoal-900)]">
                Items
              </h4>
              {invoiceData.lineItems.map((item) => (
                <div key={item.id} className="border border-[var(--border)] rounded-lg p-3 space-y-2">
                  <div className="font-medium text-sm text-[var(--charcoal-900)]">{item.description}</div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <span className="text-[var(--charcoal-600)]">Qty: </span>
                      <span className="text-[var(--charcoal-900)] mono-amount">{item.quantity}</span>
                    </div>
                    <div>
                      <span className="text-[var(--charcoal-600)]">Rate: </span>
                      <span className="text-[var(--charcoal-900)] mono-amount">
                        ₹{item.rate.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[var(--charcoal-600)]">Total: </span>
                      <span className="font-semibold text-[var(--charcoal-900)] mono-amount">
                        ₹{item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop View - Table */}
            <table className="hidden md:table w-full">
              <thead>
                <tr className="border-b-2 border-[var(--charcoal-900)]">
                  <th className="text-left py-3 text-xs font-semibold text-[var(--charcoal-600)] uppercase tracking-wider">
                    Description
                  </th>
                  <th className="text-right py-3 text-xs font-semibold text-[var(--charcoal-600)] uppercase tracking-wider">
                    Qty
                  </th>
                  <th className="text-right py-3 text-xs font-semibold text-[var(--charcoal-600)] uppercase tracking-wider">
                    Rate
                  </th>
                  <th className="text-right py-3 text-xs font-semibold text-[var(--charcoal-600)] uppercase tracking-wider">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody>
                {invoiceData.lineItems.map((item) => (
                  <tr key={item.id} className="border-b border-[var(--border)]">
                    <td className="py-4 text-[var(--charcoal-900)]">{item.description}</td>
                    <td className="py-4 text-right text-[var(--charcoal-600)] mono-amount">{item.quantity}</td>
                    <td className="py-4 text-right text-[var(--charcoal-600)] mono-amount">
                      ₹ {item.rate.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="py-4 text-right font-medium text-[var(--charcoal-900)] mono-amount">
                      ₹ {item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end">
            <div className="w-full md:w-1/2 space-y-2 md:space-y-3">
              <div className="flex justify-between py-2 text-sm md:text-base">
                <span className="text-[var(--charcoal-600)]">Subtotal</span>
                <span className="font-medium text-[var(--charcoal-900)] mono-amount">
                  ₹ {subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between py-2 text-sm md:text-base">
                <span className="text-[var(--charcoal-600)]">GST ({gstRate}%)</span>
                <span className="font-medium text-[var(--charcoal-900)] mono-amount">
                  ₹ {gstAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between py-2 md:py-3 border-t-2 border-[var(--charcoal-900)]">
                <span className="text-base md:text-lg font-semibold text-[var(--charcoal-900)]">Total</span>
                <span className="text-xl md:text-2xl font-bold text-[var(--orange-500)] mono-amount">
                  ₹ {total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

          {/* Notes */}
          {invoiceData.notes && (
            <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-[var(--border)]">
              <h4 className="text-xs font-semibold text-[var(--charcoal-600)] uppercase tracking-wider mb-2">
                Notes
              </h4>
              <p className="text-xs md:text-sm text-[var(--charcoal-600)]">{invoiceData.notes}</p>
            </div>
          )}

          {/* Footer */}
          <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-[var(--border)] text-center">
            <p className="text-xs md:text-sm text-[var(--charcoal-600)]">
              Thank you for your business!
            </p>
            <p className="text-[10px] md:text-xs text-[var(--charcoal-300)] mt-2">
              Powered by <span className="text-[var(--orange-500)] font-semibold">Invoq</span>
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col md:flex-row gap-2 md:gap-3 mt-4 md:mt-6">
          <Button variant="secondary" onClick={onBack} className="w-full md:w-auto">
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden md:inline">Edit Invoice</span>
            <span className="md:hidden">Edit</span>
          </Button>
          <Button variant="ghost" className="w-full md:w-auto">
            <Download className="h-4 w-4" />
            <span className="hidden md:inline">Download PDF</span>
            <span className="md:hidden">Download</span>
          </Button>
          <Button variant="primary" onClick={onSend} className="w-full md:flex-1">
            <Send className="h-4 w-4" />
            Send Invoice
          </Button>
        </div>
      </div>
    </div>
  );
}
