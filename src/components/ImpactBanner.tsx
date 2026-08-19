import React from 'react';
import { TrendingUp, ShieldCheck, Clock, Sparkles, ArrowRight, DollarSign } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ImpactBanner: React.FC = () => {
  const { setIsProfitCalcOpen, currentUser, quickSwitchRole } = useApp();
  const isFarmer = currentUser.role === 'farmer';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-900 via-stone-900 to-emerald-950 text-white p-6 sm:p-8 shadow-xl border border-emerald-800/40">
        {/* Subtle background glow */}
        <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 -top-16 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Direct Farm-to-Fork Model</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-white leading-tight">
              Eliminate Middlemen. <br className="hidden sm:inline" />
              <span className="text-emerald-400">Farmers Earn More.</span> Customers Pay Less.
            </h1>
            <p className="text-stone-300 text-sm leading-relaxed max-w-xl">
              Traditional mandi agents and intermediaries take up to <strong>55% of the produce value</strong>. 
              On KisanDirect, farmers post photos straight from the farm, sell directly at fair prices, and deliver 100% fresher harvests.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setIsProfitCalcOpen(true)}
                className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm shadow-lg shadow-emerald-500/20 transition cursor-pointer active:scale-95"
              >
                <TrendingUp className="w-4 h-4" />
                <span>See Farmer Profit Gain vs Middleman</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {isFarmer ? (
                <button
                  onClick={() => quickSwitchRole('customer')}
                  className="text-stone-300 hover:text-white px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border border-stone-700 hover:border-stone-500 transition"
                >
                  View as Customer
                </button>
              ) : (
                <button
                  onClick={() => quickSwitchRole('farmer')}
                  className="text-amber-300 hover:text-amber-200 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border border-amber-500/40 hover:border-amber-400/80 bg-amber-500/10 transition flex items-center gap-1.5"
                >
                  <span>👨‍🌾 Are you a farmer? Start Selling</span>
                </button>
              )}
            </div>
          </div>

          {/* Quick 3-card comparison statistics */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-2.5 sm:gap-3">
            <div className="bg-stone-800/80 backdrop-blur-sm border border-stone-700/60 rounded-xl p-3 text-center">
              <p className="text-emerald-400 font-extrabold text-lg sm:text-2xl font-display">+45% to +60%</p>
              <p className="text-[11px] font-semibold text-stone-200 mt-0.5">Farmer Profit</p>
              <p className="text-[10px] text-stone-400 mt-1">vs wholesale mandi</p>
            </div>
            
            <div className="bg-stone-800/80 backdrop-blur-sm border border-stone-700/60 rounded-xl p-3 text-center">
              <p className="text-amber-400 font-extrabold text-lg sm:text-2xl font-display">25% - 35%</p>
              <p className="text-[11px] font-semibold text-stone-200 mt-0.5">Customer Savings</p>
              <p className="text-[10px] text-stone-400 mt-1">vs supermarkets</p>
            </div>

            <div className="bg-stone-800/80 backdrop-blur-sm border border-stone-700/60 rounded-xl p-3 text-center">
              <p className="text-sky-400 font-extrabold text-lg sm:text-2xl font-display">&lt; 12 Hours</p>
              <p className="text-[11px] font-semibold text-stone-200 mt-0.5">Farm Freshness</p>
              <p className="text-[10px] text-stone-400 mt-1">from soil to kitchen</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
