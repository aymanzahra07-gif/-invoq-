import { MetricCard, InvoiceCard, FloatingActionButton } from '../invoq';
import { TopCustomers, PopularProducts, RevenueChart } from '../sections';
import InvoqLogo from '../../../imports/Div/Div';
import {
  FileText,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Bell,
  Settings,
  Calendar,
} from 'lucide-react';

interface DashboardProps {
  onCreateInvoice: () => void;
  onViewInvoice: (id: string) => void;
  onOpenSettings: () => void;
}

const recentInvoices = [
  { id: '1', invoiceNumber: 'INV-0042', customerName: 'Acme Corporation', amount: 45000, date: 'May 20, 2026', status: 'paid' as const },
  { id: '2', invoiceNumber: 'INV-0041', customerName: 'TechStart Solutions', amount: 28500, date: 'May 18, 2026', status: 'overdue' as const },
  { id: '3', invoiceNumber: 'INV-0040', customerName: 'Design Studio Ltd', amount: 67200, date: 'May 15, 2026', status: 'sent' as const },
  { id: '4', invoiceNumber: 'INV-0039', customerName: 'CloudTech Innovations', amount: 52000, date: 'May 12, 2026', status: 'viewed' as const },
];

export function Dashboard({ onCreateInvoice, onViewInvoice, onOpenSettings }: DashboardProps) {
  return (
    <div className="min-h-screen bg-[var(--cream-base)]">
      {/* Header */}
      <header className="bg-white border-b border-[var(--border)] px-3 md:px-6 py-3 md:py-4 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center h-[50px]">
            {/* Logo */}
            <InvoqLogo />
          </div>
          <div className="flex items-center gap-1 md:gap-2">
            <button className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium text-[var(--charcoal-600)] hover:bg-[var(--cream-base)] rounded-lg transition-colors">
              <Calendar className="h-4 w-4" />
              <span>May 2026</span>
            </button>
            <button className="p-2.5 md:p-2 hover:bg-[var(--orange-100)] rounded-lg transition-colors relative min-w-[44px] min-h-[44px] md:min-w-0 md:min-h-0 flex items-center justify-center">
              <Bell className="h-5 w-5 text-[var(--charcoal-600)]" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-[var(--orange-500)] rounded-full"></span>
            </button>
            <button
              onClick={onOpenSettings}
              className="p-2.5 md:p-2 hover:bg-[var(--orange-100)] rounded-lg transition-colors min-w-[44px] min-h-[44px] md:min-w-0 md:min-h-0 flex items-center justify-center"
              title="Settings"
            >
              <Settings className="h-5 w-5 text-[var(--charcoal-600)]" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-3 md:px-6 py-4 md:py-8 space-y-4 md:space-y-8 pb-24 md:pb-8">
        {/* Greeting */}
        <div className="pt-2">
          <h2 className="text-lg md:text-2xl font-semibold text-[var(--charcoal-900)]">Good morning, Raj 👋</h2>
          <p className="text-sm text-[var(--charcoal-600)] mt-0.5">Here's what's happening today.</p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
          <MetricCard
            title="Total Revenue"
            value={456780}
            isAmount
            icon={TrendingUp}
            trend={{ value: 12.5, isPositive: true }}
          />
          <MetricCard
            title="Invoices Sent"
            value="42"
            icon={FileText}
            trend={{ value: 8, isPositive: true }}
          />
          <MetricCard
            title="Paid"
            value="38"
            icon={CheckCircle2}
            trend={{ value: 3, isPositive: false }}
          />
          <MetricCard title="Overdue" value="4" icon={AlertCircle} />
        </div>

        {/* Revenue Chart */}
        <RevenueChart />

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Left Column - Recent Invoices */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recent Invoices */}
            <div className="bg-white rounded-lg p-4 md:p-6 shadow-[var(--shadow-subtle-md)]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-[var(--charcoal-900)]">Recent Invoices</h3>
                <button className="text-sm text-[var(--orange-500)] hover:text-[var(--orange-400)]">View All →</button>
              </div>
              <div className="space-y-3">
                {recentInvoices.map((invoice) => (
                  <InvoiceCard
                    key={invoice.id}
                    invoiceNumber={invoice.invoiceNumber}
                    customerName={invoice.customerName}
                    amount={invoice.amount}
                    date={invoice.date}
                    status={invoice.status}
                    viewMode="list"
                    onView={() => onViewInvoice(invoice.id)}
                  />
                ))}
              </div>
            </div>

            {/* Popular Products */}
            <div className="hidden md:block">
              <PopularProducts />
            </div>
          </div>

          {/* Right Column - Customers */}
          <div className="space-y-6">
            <TopCustomers />

            {/* Monthly Earnings Card */}
            <div className="bg-gradient-to-br from-[var(--orange-500)] to-[var(--orange-400)] rounded-lg p-6 shadow-[var(--shadow-elevated-card)] text-white">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-5 w-5" />
                <h3 className="font-semibold">This Month</h3>
              </div>
              <p className="text-3xl font-bold mono-amount mb-1">₹4,56,780</p>
              <p className="text-sm opacity-90 mb-4">Total earnings in May 2026</p>
              <div className="flex items-center gap-4 text-sm">
                <div>
                  <p className="opacity-75">Invoices</p>
                  <p className="font-semibold">42</p>
                </div>
                <div className="h-8 w-px bg-white opacity-20"></div>
                <div>
                  <p className="opacity-75">Avg. Value</p>
                  <p className="font-semibold mono-amount">₹10,876</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: Popular Products */}
        <div className="md:hidden">
          <PopularProducts />
        </div>
      </div>

      {/* Mobile Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[var(--border)] px-4 py-3 safe-area-inset-bottom z-20">
        <button
          onClick={onCreateInvoice}
          className="w-full bg-[var(--orange-500)] text-white rounded-lg py-3.5 font-semibold text-base shadow-lg hover:bg-[var(--orange-400)] transition-colors flex items-center justify-center gap-2"
        >
          <FileText className="h-5 w-5" />
          New Invoice
        </button>
      </div>

      {/* Desktop Floating Action Button */}
      <div className="hidden md:block">
        <FloatingActionButton onClick={onCreateInvoice} />
      </div>
    </div>
  );
}
