import React from 'react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid,
  AreaChart,
  Area
} from 'recharts';
import { TrendingUp, DollarSign, Users, Package, Award, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const FarmerAnalytics: React.FC = () => {
  const { farmerStats, currentUser, products } = useApp();

  const farmerId = currentUser.role === 'farmer' ? currentUser.id : 'farmer_ramesh';
  const myProducts = products.filter((p) => p.farmerId === farmerId);

  // Comparison data for Direct vs Wholesale Mandi
  const revenueComparisonData = [
    { name: 'Mon', DirectFarmerEarnings: 4200, WholesaleMandiPayout: 1900 },
    { name: 'Tue', DirectFarmerEarnings: 5800, WholesaleMandiPayout: 2500 },
    { name: 'Wed', DirectFarmerEarnings: 6900, WholesaleMandiPayout: 3100 },
    { name: 'Thu', DirectFarmerEarnings: 5400, WholesaleMandiPayout: 2400 },
    { name: 'Fri', DirectFarmerEarnings: 8200, WholesaleMandiPayout: 3600 },
    { name: 'Sat', DirectFarmerEarnings: 11500, WholesaleMandiPayout: 5100 },
    { name: 'Sun', DirectFarmerEarnings: 12400, WholesaleMandiPayout: 5400 }
  ];

  const cropPerformanceData = myProducts.map((p) => ({
    name: p.title.split(' ')[0] + ' ' + (p.title.split(' ')[1] || ''),
    DirectPrice: p.pricePerUnit,
    MandiPayout: p.middlemanFarmerPayout,
    StockSold: p.stockQuantity - p.availableQuantity
  }));

  return (
    <div className="space-y-6">
      {/* Top Stat Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-stone-500 text-xs font-semibold">
            <span>Direct Harvest Sales</span>
            <div className="p-1.5 bg-emerald-100 text-emerald-700 rounded-lg">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold font-display text-stone-900">
            ₹{farmerStats.totalRevenue.toLocaleString()}
          </p>
          <p className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <span>+38.4%</span> higher than wholesale market
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-emerald-300 shadow-sm space-y-1 bg-emerald-50/40">
          <div className="flex items-center justify-between text-emerald-800 text-xs font-semibold">
            <span>Middleman Margin Saved</span>
            <div className="p-1.5 bg-emerald-600 text-white rounded-lg">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold font-display text-emerald-900">
            ₹{farmerStats.middlemanMarginSaved.toLocaleString()}
          </p>
          <p className="text-[11px] text-emerald-700 font-semibold">
            Retained directly in your family fund
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-stone-500 text-xs font-semibold">
            <span>Total Orders Fulfilled</span>
            <div className="p-1.5 bg-blue-100 text-blue-700 rounded-lg">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold font-display text-stone-900">
            {farmerStats.totalOrdersCount} Orders
          </p>
          <p className="text-[11px] text-stone-500">
            100% 5-star customer ratings
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-stone-500 text-xs font-semibold">
            <span>Customer Families Reached</span>
            <div className="p-1.5 bg-amber-100 text-amber-700 rounded-lg">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold font-display text-stone-900">
            {farmerStats.totalCustomersReached} Regulars
          </p>
          <p className="text-[11px] text-amber-700 font-semibold">
            Subscribed to weekly harvest baskets
          </p>
        </div>
      </div>

      {/* Direct vs Mandi Comparison Chart */}
      <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-bold text-stone-900 font-display">
              Weekly Revenue Breakdown: Direct Selling vs Wholesale Mandi
            </h4>
            <p className="text-xs text-stone-500">
              Green line represents your actual earnings on KisanDirect compared to old wholesale payouts.
            </p>
          </div>
          <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-xl">
            ~2.3x Income Multiplier
          </span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueComparisonData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorDirect" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#059669" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorMandi" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9ca3af" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#9ca3af" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1c1917',
                  borderRadius: '12px',
                  color: '#fff',
                  border: 'none',
                  fontSize: '12px'
                }}
                formatter={(value: number) => [`₹${value.toLocaleString()}`, '']}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              <Area
                type="monotone"
                dataKey="DirectFarmerEarnings"
                name="Direct KisanDirect Earnings (₹)"
                stroke="#059669"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#colorDirect)"
              />
              <Area
                type="monotone"
                dataKey="WholesaleMandiPayout"
                name="Traditional Mandi Payout (₹)"
                stroke="#9ca3af"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                fillOpacity={1}
                fill="url(#colorMandi)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
