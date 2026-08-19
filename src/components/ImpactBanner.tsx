import React from 'react';
import { TrendingUp, Users, ShieldCheck, Sparkles, Sprout, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ImpactBanner: React.FC = () => {
  const { totalSavedMiddlemanCommission, totalFarmerExtraIncome, setIsProfitCalcOpen, currentUser } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
      <div className="bg-[#1B2A16] text-white rounded-[32px] p-6 sm:p-8 shadow-xl shadow-[#1B2A1615] relative overflow-hidden border border-[#E5E2D9]/30">
        {/* Subtle decorative organic leaf illustration in background */}
        <div className="absolute -right-8 -bottom-8 opacity-10 pointer-events-none">
          <svg viewBox="0 0 200 200" className="w-56 h-56 fill-white">
            <path d="M40 90 L100 20 L160 90 L130 90 L130 180 L70 180 L70 90 Z" />
          </svg>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-2">
            <div className="inline-flex items-center gap-1.5 bg-[#4A6741] text-[#F5F5F0] px-3.5 py-1 rounded-full text-xs font-bold tracking-wide uppercase">
              <Sprout className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>Zero-Middleman Direct Trade Movement</span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif tracking-tight text-white leading-tight">
              Direct Farmer Harvests, <span className="text-[#D4A373]">100% Honest Earnings</span>
            </h2>
            
            <p className="text-xs sm:text-sm text-[#E5E2D9] leading-relaxed max-w-xl">
              By connecting local growers straight to conscious families, farmers take home <strong className="text-white">up to 60% higher profits</strong> while consumers get fresher produce for less.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {/* Stat Box 1 */}
            <div className="bg-white/10 backdrop-blur-md rounded-[24px] p-4 border border-white/15">
              <span className="text-[#D4A373] text-[10px] uppercase font-bold tracking-wider">
                Farmer Extra Income
              </span>
              <div className="text-2xl sm:text-3xl font-serif font-light text-white mt-1">
                ₹{(totalFarmerExtraIncome || 248500).toLocaleString()}
              </div>
              <div className="mt-2 text-[11px] text-[#E5E2D9] flex items-center gap-1">
                <span className="text-[#D4A373] font-bold">↑ +48%</span> vs wholesale mandi
              </div>
            </div>

            {/* Stat Box 2 */}
            <div className="bg-white/10 backdrop-blur-md rounded-[24px] p-4 border border-white/15">
              <span className="text-[#D4A373] text-[10px] uppercase font-bold tracking-wider">
                Buyer Savings
              </span>
              <div className="text-2xl sm:text-3xl font-serif font-light text-white mt-1">
                ₹{(totalSavedMiddlemanCommission || 184200).toLocaleString()}
              </div>
              <div className="mt-2 text-[11px] text-[#E5E2D9]">
                Zero broker margins
              </div>
            </div>
          </div>
        </div>

        {/* Quick action bar */}
        <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-4 text-[#E5E2D9]">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-[#D4A373]" /> 100% Direct Payouts
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-4 h-4 text-[#D4A373]" /> 24-Hour Sunrise Pick
            </span>
          </div>

          <button
            onClick={() => setIsProfitCalcOpen(true)}
            className="text-white hover:text-[#D4A373] font-bold flex items-center gap-1 transition underline cursor-pointer"
          >
            <span>See the Margin Comparison Matrix</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
