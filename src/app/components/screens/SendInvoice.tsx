import { useState } from 'react';
import { Button } from '../invoq';
import { ArrowLeft, Mail, MessageCircle, MessageSquare, Link as LinkIcon, CheckCircle2 } from 'lucide-react';
import { InvoiceData } from './InvoiceBuilder';

interface SendInvoiceProps {
  onBack: () => void;
  onSuccess: () => void;
  invoiceData: InvoiceData;
}

export function SendInvoice({ onBack, onSuccess, invoiceData }: SendInvoiceProps) {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (!selectedMethod) return;

    setSending(true);
    // Simulate sending
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setTimeout(() => {
        onSuccess();
      }, 2000);
    }, 1500);
  };

  if (sent) {
    return (
      <div className="min-h-screen bg-[var(--cream-base)] flex items-center justify-center px-4">
        <div className="text-center space-y-4 md:space-y-6 max-w-md">
          <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-[var(--green-500)] rounded-full">
            <CheckCircle2 className="h-8 w-8 md:h-10 md:w-10 text-white" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-[var(--charcoal-900)] mb-2">Invoice Sent!</h2>
            <p className="text-sm md:text-base text-[var(--charcoal-600)]">
              {invoiceData.invoiceNumber} has been sent to {invoiceData.customerName}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3 md:px-4 py-2 bg-[var(--green-500)] bg-opacity-10 rounded-lg">
            <span className="text-xs md:text-sm text-[var(--green-500)]">
              Sent via {selectedMethod === 'whatsapp' ? 'WhatsApp' : selectedMethod === 'email' ? 'Email' : 'SMS'}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--cream-base)]">
      {/* Header */}
      <header className="bg-white border-b border-[var(--border)] px-3 md:px-6 py-3 md:py-4">
        <div className="max-w-2xl mx-auto flex items-center gap-2 md:gap-4">
          <button
            onClick={onBack}
            className="p-2.5 md:p-2 hover:bg-[var(--orange-100)] rounded-lg transition-colors min-w-[44px] min-h-[44px] md:min-w-0 md:min-h-0 flex items-center justify-center"
          >
            <ArrowLeft className="h-5 w-5 text-[var(--charcoal-900)]" />
          </button>
          <div>
            <h1 className="text-base md:text-lg font-semibold text-[var(--charcoal-900)]">Send Invoice</h1>
            <p className="text-xs md:text-sm text-[var(--charcoal-600)]">{invoiceData.invoiceNumber}</p>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-3 md:px-6 py-4 md:py-8">
        <div className="bg-white rounded-lg shadow-[var(--shadow-subtle-md)] p-4 md:p-6">
          {/* Customer Info */}
          <div className="mb-4 md:mb-6 p-3 md:p-4 bg-[var(--cream-base)] rounded-lg">
            <p className="text-xs md:text-sm text-[var(--charcoal-600)] mb-1">Sending to:</p>
            <p className="font-semibold text-sm md:text-base text-[var(--charcoal-900)]">{invoiceData.customerName}</p>
            <p className="text-xs md:text-sm text-[var(--charcoal-600)]">{invoiceData.customerEmail}</p>
          </div>

          {/* Send Options */}
          <div className="space-y-3 md:space-y-4 mb-4 md:mb-6">
            <h3 className="font-semibold text-sm md:text-base text-[var(--charcoal-900)]">Choose a delivery method:</h3>

            {/* WhatsApp */}
            <button
              onClick={() => setSelectedMethod('whatsapp')}
              className={`w-full p-3 md:p-4 rounded-lg border-2 transition-all text-left min-h-[68px] md:min-h-0 ${
                selectedMethod === 'whatsapp'
                  ? 'border-[var(--green-500)] bg-green-50'
                  : 'border-[var(--border)] hover:border-[var(--green-500)] hover:bg-green-50'
              }`}
            >
              <div className="flex items-center gap-3 md:gap-4">
                <div className="flex items-center justify-center w-11 h-11 md:w-12 md:h-12 bg-[var(--green-500)] rounded-lg flex-shrink-0">
                  <MessageCircle className="h-5 w-5 md:h-6 md:w-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-sm md:text-base text-[var(--charcoal-900)]">WhatsApp</h4>
                  <p className="text-xs md:text-sm text-[var(--charcoal-600)] truncate">
                    Send invoice link via WhatsApp message
                  </p>
                </div>
                {selectedMethod === 'whatsapp' && (
                  <div className="w-5 h-5 bg-[var(--green-500)] rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="h-4 w-4 text-white" />
                  </div>
                )}
              </div>
            </button>

            {/* Email */}
            <button
              onClick={() => setSelectedMethod('email')}
              className={`w-full p-3 md:p-4 rounded-lg border-2 transition-all text-left min-h-[68px] md:min-h-0 ${
                selectedMethod === 'email'
                  ? 'border-[var(--blue-500)] bg-blue-50'
                  : 'border-[var(--border)] hover:border-[var(--blue-500)] hover:bg-blue-50'
              }`}
            >
              <div className="flex items-center gap-3 md:gap-4">
                <div className="flex items-center justify-center w-11 h-11 md:w-12 md:h-12 bg-[var(--blue-500)] rounded-lg flex-shrink-0">
                  <Mail className="h-5 w-5 md:h-6 md:w-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-sm md:text-base text-[var(--charcoal-900)]">Email</h4>
                  <p className="text-xs md:text-sm text-[var(--charcoal-600)] truncate">
                    Send invoice as PDF attachment to {invoiceData.customerEmail}
                  </p>
                </div>
                {selectedMethod === 'email' && (
                  <div className="w-5 h-5 bg-[var(--blue-500)] rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="h-4 w-4 text-white" />
                  </div>
                )}
              </div>
            </button>

            {/* SMS */}
            <button
              onClick={() => setSelectedMethod('sms')}
              className={`w-full p-3 md:p-4 rounded-lg border-2 transition-all text-left min-h-[68px] md:min-h-0 ${
                selectedMethod === 'sms'
                  ? 'border-[var(--charcoal-600)] bg-gray-50'
                  : 'border-[var(--border)] hover:border-[var(--charcoal-600)] hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3 md:gap-4">
                <div className="flex items-center justify-center w-11 h-11 md:w-12 md:h-12 bg-[var(--charcoal-600)] rounded-lg flex-shrink-0">
                  <MessageSquare className="h-5 w-5 md:h-6 md:w-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-sm md:text-base text-[var(--charcoal-900)]">SMS</h4>
                  <p className="text-xs md:text-sm text-[var(--charcoal-600)] truncate">
                    Send invoice link via text message
                  </p>
                </div>
                {selectedMethod === 'sms' && (
                  <div className="w-5 h-5 bg-[var(--charcoal-600)] rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="h-4 w-4 text-white" />
                  </div>
                )}
              </div>
            </button>
          </div>

          {/* Copy Link */}
          <div className="p-3 md:p-4 bg-[var(--cream-base)] rounded-lg">
            <div className="flex items-center gap-2 md:gap-3">
              <LinkIcon className="h-4 w-4 md:h-5 md:w-5 text-[var(--charcoal-600)] flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs md:text-sm font-medium text-[var(--charcoal-900)]">Invoice Link</p>
                <p className="text-[10px] md:text-xs text-[var(--charcoal-600)] font-mono truncate">
                  invoq.app/i/{invoiceData.invoiceNumber.toLowerCase()}
                </p>
              </div>
              <Button variant="ghost" size="sm" className="flex-shrink-0">
                Copy
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 md:gap-3 mt-4 md:mt-6">
            <Button variant="secondary" onClick={onBack} className="w-full md:w-auto">
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleSend}
              disabled={!selectedMethod || sending}
              loading={sending}
              className="flex-1"
            >
              {sending ? 'Sending...' : 'Send Invoice'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
