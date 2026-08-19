import React from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  ArrowUpRight, 
  Sparkles, 
  Leaf, 
  Calendar,
  Layers
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Legend, 
  CartesianGrid 
} from 'recharts';
import { useApp } from '../../context/AppContext';

export const FarmerAnalytics: React.FC = () => {
  const { currentUser, products, totalFarmerExtraIncome, setIsProfitCalcOpen } = useApp();

  const myProducts = products.filter((p) => p.farmerId === currentUser.id);

  // Comparison data per crop: Direct KisanDirect Revenue vs Traditional Mandi Broker Payout
  const comparisonData = myProducts.map((p) => {
    const qty = p.availableQuantity || 100;
    const directRevenue = p.pricePerUnit * qty;
    const mandiRevenue = p.middlemanFarmerPayout * qty;
    const middlemanCutSaved = directRevenue - mandiRevenue;

    return {
      name: p.title.split(' ')[0] + ' ' + (p.title.split(' ')[1] || ''),
      directPrice: p.pricePerUnit,
      mandiPrice: p.middlemanFarmerPayout,
      directTotal: directRevenue,
      mandiTotal: mandiRevenue,
      extraGain: middlemanCutSaved
    };
  });

  const totalDirectPotential = comparisonData.reduce((s, i) => s + (i.directTotal || 0), 0);
  const totalMandiPotential = comparisonData.reduce((s, i) => s + (i.mandiTotal || 0), 0);
  const totalExtraIncome = totalDirectPotential - totalMandiPotential;
  const percentageIncrease = totalMandiPotential > 0 ? Math.round((totalExtraIncome / totalMandiPotential) * 100) : 48;

  return (
    <div className="space-y-6">
      {/* Top 3 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* Total Direct Earnings */}
        <div className="bg-[#1B2A16] text-white p-8 rounded-[32px] relative overflow-hidden border border-[#E5E2D9]/30">
          <span className="text-[#D4A373] uppercase tracking-widest text-[10px] font-bold">
            Total Direct Harvest Value
          </span>
          <div className="text-4xl font-serif font-light mt-1 text-white">
            ₹{(totalDirectPotential || 0).toLocaleString()}
          </div>
          <div className="mt-4 flex items-center gap-2">
            <div className="bg-[#4A6741] text-white px-2.5 py-1 rounded-full text-xs font-bold">
              +{percentageIncrease}% vs mandi
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-white/10 text-xs text-[#E5E2D9] leading-relaxed">
            By eliminating middlemen, you keep <span className="text-white font-bold">100% of the produce value</span> directly in your bank.
          </div>
        </div>

        {/* Extra Profit Retained */}
        <div className="bg-white p-6 rounded-[32px] border border-[#E5E2D9] space-y-2 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-[#7C7A74] uppercase">
              <span>Extra Retained Profit</span>
              <Sparkles className="w-4 h-4 text-[#D4A373]" />
            </div>
            <p className="text-3xl font-serif font-bold text-[#4A6741] mt-2">
              +₹{(totalExtraIncome || 0).toLocaleString()}
            </p>
          </div>
          <p className="text-xs text-[#7C7A74] leading-relaxed pt-2 border-t border-[#E5E2D9]">
            Commission and broker agent cuts eliminated entirely on your listings.
          </p>
        </div>

        {/* Direct Buyers Connected */}
        <div className="bg-white p-6 rounded-[32px] border border-[#E5E2D9] space-y-2 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-[#7C7A74] uppercase">
              <span>Direct Consumers</span>
              <Users className="w-4 h-4 text-[#4A6741]" />
            </div>
            <p className="text-3xl font-serif font-bold text-[#1B2A16] mt-2">
              142 Families
            </p>
          </div>
          <p className="text-xs text-[#7C7A74] leading-relaxed pt-2 border-t border-[#E5E2D9]">
            Direct regular subscriptions from local households in your delivery radius.
          </p>
        </div>
      </div>

      {/* Main Bar Chart: Direct Rate vs Mandi Rate Comparison */}
      <div className="bg-white p-6 sm:p-8 rounded-[32px] border border-[#E5E2D9] space-y-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h4 className="text-xl font-bold font-serif text-[#1B2A16]">
              Payout Comparison: Direct Platform vs Mandi Middleman (₹/kg)
            </h4>
            <p className="text-xs text-[#7C7A74]">
              Visual breakdown of income comparison across all your current harvest crops
            </p>
          </div>
          <button
            onClick={() => setIsProfitCalcOpen(true)}
            className="text-xs font-bold text-[#4A6741] hover:underline"
          >
            Launch Interactive Profit Calculator →
          </button>
        </div>

        <div className="h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: -10, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E2D9" vertical={false} />
              <XAxis 
                dataKey="name" 
                tick={{ fill: '#7C7A74', fontSize: 11 }} 
                stroke="#E5E2D9"
              />
              <YAxis 
                tick={{ fill: '#7C7A74', fontSize: 11 }} 
                stroke="#E5E2D9" 
                unit="₹"
              />
              <Tooltip 
                formatter={(val: number) => [`₹${val}`, '']}
                contentStyle={{ backgroundColor: '#1B2A16', borderRadius: '16px', color: '#fff', border: '1px solid #E5E2D9' }}
              />
              <Legend 
                wrapperStyle={{ paddingTop: '10px' }} 
              />
              <Bar 
                dataKey="directPrice" 
                name="Your Direct Price (₹)" 
                fill="#4A6741" 
                radius={[8, 8, 0, 0]} 
              />
              <Bar 
                dataKey="mandiPrice" 
                name="Mandi Broker Payout (₹)" 
                fill="#D4A373" 
                radius={[8, 8, 0, 0]} 
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
