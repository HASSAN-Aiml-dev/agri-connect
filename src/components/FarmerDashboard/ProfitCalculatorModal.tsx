import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, TrendingUp, DollarSign, ArrowRight, CheckCircle, Percent, Sparkles, Scale } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ProfitCalculatorModal: React.FC = () => {
  const { isProfitCalcOpen, setIsProfitCalcOpen, setIsListingModalOpen, currentUser } = useApp();

  const [cropName, setCropName] = useState('Desi Red Tomatoes');
  const [quantityKg, setQuantityKg] = useState(500);
  const [middlemanPrice, setMiddlemanPrice] = useState(18); // what mandi agent pays per kg
  const [directPrice, setDirectPrice] = useState(40); // what farmer sells on KisanDirect
  const [retailPrice, setRetailPrice] = useState(65); // what supermarket charges customer

  if (!isProfitCalcOpen) return null;

  const mandiRevenue = quantityKg * middlemanPrice;
  const directRevenue = quantityKg * directPrice;
  const supermarketTotal = quantityKg * retailPrice;

  const farmerExtraGain = directRevenue - mandiRevenue;
  const farmerPercentGain = mandiRevenue > 0 ? Math.round((farmerExtraGain / mandiRevenue) * 100) : 0;
  const customerTotalSavings = supermarketTotal - directRevenue;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-2xl overflow-hidden my-8"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-900 to-stone-900 text-white p-6 relative">
            <button
              onClick={() => setIsProfitCalcOpen(false)}
              className="absolute right-5 top-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-stone-200 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
              <TrendingUp className="w-4 h-4" />
              <span>Direct Farm Economics</span>
            </div>
            <h2 className="text-2xl font-bold font-display">Middleman vs Direct Profit Calculator</h2>
            <p className="text-stone-300 text-xs mt-1">
              See how cutting out agents and mandi brokers directly boosts your agricultural income.
            </p>
          </div>

          {/* Calculator Body */}
          <div className="p-6 space-y-6">
            {/* Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Produce / Crop Name
                </label>
                <input
                  type="text"
                  value={cropName}
                  onChange={(e) => setCropName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-sm font-medium"
                  placeholder="e.g. Tomatoes, Alphonso Mangoes, Wheat"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Batch Harvest Quantity (kg / units)
                </label>
                <input
                  type="number"
                  value={quantityKg}
                  onChange={(e) => setQuantityKg(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-sm font-medium"
                />
              </div>

              <div className="bg-red-50/60 p-3.5 rounded-2xl border border-red-200">
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-bold text-red-900">
                    Traditional Mandi Broker Payout
                  </label>
                  <span className="text-xs font-bold text-red-700">₹{middlemanPrice}/kg</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={200}
                  value={middlemanPrice}
                  onChange={(e) => setMiddlemanPrice(Number(e.target.value))}
                  className="w-full accent-red-600"
                />
                <p className="text-[11px] text-red-600 mt-1">What middlemen give you at the wholesale yard</p>
              </div>

              <div className="bg-emerald-50/80 p-3.5 rounded-2xl border border-emerald-300">
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-bold text-emerald-950 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    KisanDirect Direct Price
                  </label>
                  <span className="text-xs font-bold text-emerald-800">₹{directPrice}/kg</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={300}
                  value={directPrice}
                  onChange={(e) => setDirectPrice(Number(e.target.value))}
                  className="w-full accent-emerald-600"
                />
                <p className="text-[11px] text-emerald-700 mt-1">Fair price you list directly to consumers</p>
              </div>
            </div>

            {/* Comparison Outcome Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-stone-100 border border-stone-200">
                <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider">Traditional Middleman Route</p>
                <div className="mt-2">
                  <span className="text-2xl font-extrabold text-stone-700 font-display">₹{mandiRevenue.toLocaleString()}</span>
                  <span className="text-xs text-stone-500 ml-1">total payout to farmer</span>
                </div>
                <div className="mt-3 text-xs text-stone-600 space-y-1">
                  <p>• Middleman pocket margin: <strong className="text-red-700">₹{(supermarketTotal - mandiRevenue).toLocaleString()}</strong></p>
                  <p>• Intermediary commission lost: <strong className="text-red-700">~55-65%</strong></p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-600 text-white border border-emerald-500 shadow-lg shadow-emerald-600/20 relative overflow-hidden">
                <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 w-24 h-24 bg-white/10 rounded-full blur-xl" />
                <p className="text-xs font-bold text-emerald-100 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-200" />
                  KisanDirect Direct Selling
                </p>
                <div className="mt-2">
                  <span className="text-3xl font-extrabold font-display">₹{directRevenue.toLocaleString()}</span>
                  <span className="text-xs text-emerald-200 ml-1">straight into your account</span>
                </div>
                <div className="mt-3 text-xs text-emerald-100 space-y-1">
                  <p className="font-bold text-amber-200 text-sm">
                    ✨ +₹{farmerExtraGain.toLocaleString()} Extra Profit (+{farmerPercentGain}%)
                  </p>
                  <p>• Consumers also save: <strong className="text-white">₹{customerTotalSavings.toLocaleString()}</strong></p>
                </div>
              </div>
            </div>

            {/* Quick takeaways */}
            <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200 flex items-start gap-3">
              <div className="p-2 bg-emerald-100 text-emerald-800 rounded-xl shrink-0 mt-0.5">
                <Scale className="w-4 h-4" />
              </div>
              <p className="text-xs text-stone-700 leading-relaxed">
                By posting your {cropName} harvest of <strong>{quantityKg} kg</strong> on KisanDirect, you take home an extra <strong>₹{farmerExtraGain.toLocaleString()}</strong> that would have otherwise gone to market commission agents and transport cartels.
              </p>
            </div>
          </div>

          {/* Footer Action */}
          <div className="bg-stone-100 px-6 py-4 border-t border-stone-200 flex items-center justify-between">
            <button
              onClick={() => setIsProfitCalcOpen(false)}
              className="text-stone-600 hover:text-stone-900 text-xs font-semibold"
            >
              Close
            </button>
            <button
              onClick={() => {
                setIsProfitCalcOpen(false);
                setIsListingModalOpen(true);
              }}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl shadow-md transition flex items-center gap-2"
            >
              <span>List This Produce Now 📸</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
