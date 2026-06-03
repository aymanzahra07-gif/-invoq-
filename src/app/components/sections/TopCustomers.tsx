import { TrendingUp, Building2 } from 'lucide-react';

interface Customer {
  id: string;
  name: string;
  company: string;
  totalInvoices: number;
  totalAmount: number;
  lastInvoiceDate: string;
}

const topCustomers: Customer[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    company: 'Acme Corporation',
    totalInvoices: 24,
    totalAmount: 1245000,
    lastInvoiceDate: 'May 20, 2026',
  },
  {
    id: '2',
    name: 'Priya Sharma',
    company: 'TechStart Solutions',
    totalInvoices: 18,
    totalAmount: 892000,
    lastInvoiceDate: 'May 18, 2026',
  },
  {
    id: '3',
    name: 'Amit Patel',
    company: 'Design Studio Ltd',
    totalInvoices: 15,
    totalAmount: 756000,
    lastInvoiceDate: 'May 15, 2026',
  },
  {
    id: '4',
    name: 'Sneha Reddy',
    company: 'CloudTech Innovations',
    totalInvoices: 12,
    totalAmount: 624000,
    lastInvoiceDate: 'May 12, 2026',
  },
  {
    id: '5',
    name: 'Vikram Singh',
    company: 'Digital Marketing Pro',
    totalInvoices: 10,
    totalAmount: 485000,
    lastInvoiceDate: 'May 10, 2026',
  },
];

export function TopCustomers() {
  return (
    <div className="bg-white rounded-lg p-6 shadow-[var(--shadow-subtle-md)]">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Building2 className="h-5 w-5 text-[var(--orange-500)]" />
          <h3 className="font-semibold text-[var(--charcoal-900)]">Regular Customers</h3>
        </div>
        <button className="text-sm text-[var(--orange-500)] hover:text-[var(--orange-400)]">View All →</button>
      </div>

      <div className="space-y-4">
        {topCustomers.map((customer, index) => (
          <div
            key={customer.id}
            className="flex items-center gap-4 p-3 rounded-lg hover:bg-[var(--cream-base)] transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[var(--orange-100)] text-[var(--orange-500)] font-semibold">
              {index + 1}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-[var(--charcoal-900)] truncate">{customer.name}</p>
              <p className="text-sm text-[var(--charcoal-600)] truncate">{customer.company}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-[var(--charcoal-900)] mono-amount">
                ₹{customer.totalAmount.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-[var(--charcoal-600)]">{customer.totalInvoices} invoices</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
