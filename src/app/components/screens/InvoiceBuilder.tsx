import { useState } from 'react';
import { Button, Input } from '../invoq';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

interface InvoiceBuilderProps {
  onBack: () => void;
  onPreview: (data: InvoiceData) => void;
}

export interface InvoiceData {
  customerName: string;
  customerEmail: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  lineItems: LineItem[];
  notes: string;
}

export function InvoiceBuilder({ onBack, onPreview }: InvoiceBuilderProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<InvoiceData>({
    customerName: '',
    customerEmail: '',
    invoiceNumber: 'INV-0043',
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    lineItems: [{ id: '1', description: '', quantity: 1, rate: 0, amount: 0 }],
    notes: '',
  });

  const addLineItem = () => {
    setFormData({
      ...formData,
      lineItems: [
        ...formData.lineItems,
        { id: Date.now().toString(), description: '', quantity: 1, rate: 0, amount: 0 },
      ],
    });
  };

  const removeLineItem = (id: string) => {
    setFormData({
      ...formData,
      lineItems: formData.lineItems.filter((item) => item.id !== id),
    });
  };

  const updateLineItem = (id: string, field: keyof LineItem, value: string | number) => {
    setFormData({
      ...formData,
      lineItems: formData.lineItems.map((item) => {
        if (item.id === id) {
          const updated = { ...item, [field]: value };
          if (field === 'quantity' || field === 'rate') {
            updated.amount = updated.quantity * updated.rate;
          }
          return updated;
        }
        return item;
      }),
    });
  };

  const handleNext = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else {
      onPreview(formData);
    }
  };

  const handleBack = () => {
    if (step === 1) {
      onBack();
    } else {
      setStep(step - 1);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--cream-base)]">
      {/* Header */}
      <header className="bg-white border-b border-[var(--border)] px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <button
            onClick={handleBack}
            className="p-2 hover:bg-[var(--orange-100)] rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-[var(--charcoal-900)]" />
          </button>
          <div>
            <h1 className="font-semibold text-[var(--charcoal-900)]">Create Invoice</h1>
            <p className="text-sm text-[var(--charcoal-600)]">
              Step {step} of 3: {step === 1 ? 'Details' : step === 2 ? 'Line Items' : 'Review'}
            </p>
          </div>
        </div>
      </header>

      {/* Step Indicator */}
      <div className="bg-white border-b border-[var(--border)] px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors ${
                      s <= step
                        ? 'border-[var(--orange-500)] bg-[var(--orange-500)] text-white'
                        : 'border-[var(--border)] bg-white text-[var(--charcoal-300)]'
                    }`}
                  >
                    {s}
                  </div>
                  <span className="text-xs text-[var(--charcoal-600)] mt-2">
                    {s === 1 ? 'Details' : s === 2 ? 'Items' : 'Review'}
                  </span>
                </div>
                {s < 3 && (
                  <div
                    className={`flex-1 h-0.5 -mx-4 ${
                      s < step ? 'bg-[var(--orange-500)]' : 'bg-[var(--border)]'
                    }`}
                  ></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white rounded-lg p-6 shadow-[var(--shadow-subtle-md)]">
          {/* Step 1: Details */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-[var(--charcoal-900)]">Invoice Details</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Customer Name"
                  placeholder="Enter customer name"
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                />
                <Input
                  label="Customer Email"
                  type="email"
                  placeholder="customer@example.com"
                  value={formData.customerEmail}
                  onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Input
                  label="Invoice Number"
                  value={formData.invoiceNumber}
                  onChange={(e) => setFormData({ ...formData, invoiceNumber: e.target.value })}
                />
                <Input
                  label="Invoice Date"
                  type="date"
                  value={formData.invoiceDate}
                  onChange={(e) => setFormData({ ...formData, invoiceDate: e.target.value })}
                />
                <Input
                  label="Due Date"
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                />
              </div>
            </div>
          )}

          {/* Step 2: Line Items */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-[var(--charcoal-900)]">Line Items</h2>
                <Button variant="ghost" size="sm" onClick={addLineItem}>
                  <Plus className="h-4 w-4" />
                  Add Item
                </Button>
              </div>

              <div className="space-y-4">
                {formData.lineItems.map((item, index) => (
                  <div key={item.id} className="border border-[var(--border)] rounded-lg p-4">
                    <div className="flex items-start gap-4">
                      <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="md:col-span-2">
                          <Input
                            label="Description"
                            placeholder="Product or service"
                            value={item.description}
                            onChange={(e) => updateLineItem(item.id, 'description', e.target.value)}
                          />
                        </div>
                        <Input
                          label="Quantity"
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => updateLineItem(item.id, 'quantity', Number(e.target.value))}
                        />
                        <Input
                          label="Rate"
                          prefix="₹"
                          type="number"
                          min="0"
                          value={item.rate}
                          onChange={(e) => updateLineItem(item.id, 'rate', Number(e.target.value))}
                        />
                      </div>
                      <div className="pt-6">
                        {formData.lineItems.length > 1 && (
                          <button
                            onClick={() => removeLineItem(item.id)}
                            className="p-2 text-[var(--red-500)] hover:bg-red-50 rounded transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="mt-2 text-right">
                      <span className="text-sm text-[var(--charcoal-600)]">Amount: </span>
                      <span className="font-semibold text-[var(--charcoal-900)] mono-amount">
                        ₹ {item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-[var(--charcoal-900)]">Review & Notes</h2>

              <div className="bg-[var(--cream-base)] rounded-lg p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-[var(--charcoal-600)]">Customer:</span>
                  <span className="font-medium text-[var(--charcoal-900)]">{formData.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--charcoal-600)]">Invoice Number:</span>
                  <span className="font-medium text-[var(--charcoal-900)]">{formData.invoiceNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--charcoal-600)]">Total Items:</span>
                  <span className="font-medium text-[var(--charcoal-900)]">{formData.lineItems.length}</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--charcoal-900)] mb-2">
                  Notes (Optional)
                </label>
                <textarea
                  className="w-full h-32 px-3 py-2 border border-[var(--border)] rounded bg-white focus:outline-none focus:ring-2 focus:ring-[var(--orange-500)]"
                  placeholder="Add any additional notes for the customer..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                ></textarea>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 mt-8 pt-6 border-t border-[var(--border)]">
            <Button variant="secondary" onClick={handleBack}>
              {step === 1 ? 'Cancel' : 'Back'}
            </Button>
            <Button variant="primary" onClick={handleNext} className="flex-1">
              {step === 3 ? 'Preview Invoice →' : 'Next →'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
