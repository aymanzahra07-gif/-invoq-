import { useState } from 'react';
import { TrendingUp } from 'lucide-react';

const data = [
  { month: 'Nov', revenue: 285000, invoices: 28 },
  { month: 'Dec', revenue: 325000, invoices: 32 },
  { month: 'Jan', revenue: 298000, invoices: 30 },
  { month: 'Feb', revenue: 342000, invoices: 35 },
  { month: 'Mar', revenue: 378000, invoices: 38 },
  { month: 'Apr', revenue: 412000, invoices: 41 },
  { month: 'May', revenue: 456780, invoices: 42 },
];

export function RevenueChart() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const currentRevenue = data[data.length - 1].revenue;
  const previousRevenue = data[data.length - 2].revenue;
  const growth = ((currentRevenue - previousRevenue) / previousRevenue * 100).toFixed(1);

  const maxRevenue = Math.max(...data.map(d => d.revenue));
  const chartHeight = 200;

  return (
    <div className="bg-white rounded-lg p-3 md:p-6 shadow-[var(--shadow-subtle-md)]">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div>
          <h3 className="font-semibold text-sm md:text-base text-[var(--charcoal-900)] mb-1">Revenue Overview</h3>
          <div className="flex items-center gap-2">
            <p className="text-xl md:text-2xl font-bold text-[var(--charcoal-900)] mono-amount">
              ₹{currentRevenue.toLocaleString('en-IN')}
            </p>
            <div className="flex items-center gap-1 px-2 py-1 bg-[var(--green-500)] bg-opacity-10 rounded text-[var(--green-500)] text-sm">
              <TrendingUp className="h-3 w-3" />
              <span className="font-semibold">{growth}%</span>
            </div>
          </div>
          <p className="text-xs md:text-sm text-[var(--charcoal-600)] mt-1">Last 7 months</p>
        </div>
      </div>

      {/* Custom Bar Chart */}
      <div className="relative" style={{ height: `${chartHeight + 40}px` }}>
        <div className="flex items-end justify-between gap-1 md:gap-2 h-full pb-8">
          {data.map((item, index) => {
            const barHeight = (item.revenue / maxRevenue) * chartHeight;
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={`bar-${index}-${item.month}`}
                className="flex-1 flex flex-col items-center gap-2 group relative"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Tooltip */}
                {isHovered && (
                  <div className="absolute -top-20 left-1/2 -translate-x-1/2 bg-white border border-[var(--border)] rounded-lg shadow-lg p-3 z-10 whitespace-nowrap">
                    <p className="text-sm font-medium text-[var(--charcoal-900)] mb-1">{item.month}</p>
                    <p className="text-sm text-[var(--charcoal-600)]">
                      Revenue: <span className="font-semibold text-[var(--orange-500)] mono-amount">
                        ₹{item.revenue.toLocaleString('en-IN')}
                      </span>
                    </p>
                    <p className="text-xs text-[var(--charcoal-600)]">
                      {item.invoices} invoices
                    </p>
                  </div>
                )}

                {/* Bar */}
                <div className="w-full flex flex-col items-center justify-end" style={{ height: chartHeight }}>
                  <div
                    className="w-full rounded-t-lg transition-all duration-300 cursor-pointer"
                    style={{
                      height: `${barHeight}px`,
                      background: isHovered
                        ? 'linear-gradient(to bottom, #E8621A, #F07540)'
                        : 'linear-gradient(to bottom, #E8621A 0%, rgba(232, 98, 26, 0.3) 100%)',
                    }}
                  />
                </div>

                {/* Month Label */}
                <p className="text-xs text-[var(--charcoal-600)] font-medium">{item.month}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--charcoal-600)]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-[var(--orange-500)]"></div>
            <span>Monthly Revenue</span>
          </div>
        </div>
        <span className="hidden md:inline">Nov 2025 - May 2026</span>
      </div>
    </div>
  );
}
