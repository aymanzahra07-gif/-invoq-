import { Package, TrendingUp } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  category: string;
  unitsSold: number;
  revenue: number;
  trend: number;
}

const popularProducts: Product[] = [
  {
    id: '1',
    name: 'Web Development',
    category: 'Services',
    unitsSold: 32,
    revenue: 896000,
    trend: 15,
  },
  {
    id: '2',
    name: 'Logo Design',
    category: 'Design',
    unitsSold: 48,
    revenue: 384000,
    trend: 22,
  },
  {
    id: '3',
    name: 'SEO Consulting',
    category: 'Marketing',
    unitsSold: 28,
    revenue: 336000,
    trend: 8,
  },
  {
    id: '4',
    name: 'Social Media Management',
    category: 'Marketing',
    unitsSold: 24,
    revenue: 288000,
    trend: 12,
  },
  {
    id: '5',
    name: 'Content Writing',
    category: 'Services',
    unitsSold: 56,
    revenue: 224000,
    trend: 18,
  },
];

export function PopularProducts() {
  return (
    <div className="bg-white rounded-lg p-6 shadow-[var(--shadow-subtle-md)]">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Package className="h-5 w-5 text-[var(--orange-500)]" />
          <h3 className="font-semibold text-[var(--charcoal-900)]">Popular Products & Services</h3>
        </div>
        <button className="text-sm text-[var(--orange-500)] hover:text-[var(--orange-400)]">Manage →</button>
      </div>

      <div className="space-y-3">
        {popularProducts.map((product) => (
          <div
            key={product.id}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-[var(--cream-base)] transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--orange-100)]">
              <Package className="h-5 w-5 text-[var(--orange-500)]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-[var(--charcoal-900)] truncate">{product.name}</p>
              <p className="text-xs text-[var(--charcoal-600)]">{product.category} • {product.unitsSold} units</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-[var(--charcoal-900)] mono-amount text-sm">
                ₹{product.revenue.toLocaleString('en-IN')}
              </p>
              <div className="flex items-center gap-1 text-xs text-[var(--green-500)]">
                <TrendingUp className="h-3 w-3" />
                <span>{product.trend}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
