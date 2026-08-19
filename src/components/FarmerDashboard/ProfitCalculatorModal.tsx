import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  TrendingUp, 
  DollarSign, 
  Sparkles, 
  ArrowRight, 
  HelpCircle, 
  ShieldCheck,
  Percent,
  Check
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ProfitCalculatorModal: React.FC = () => {
  const { isProfitCalcOpen, setIsProfitCalcOpen, setIsListingModalOpen, currentUser } = useApp();

  const [cropType, setCropType] = useState('Tomatoes');
  const [harvestWeightKg, setHarvestWeightKg] = useState<number>(1000);
  const [farmerDirectPrice, setFarmerDirectPrice] = useState<number>(40);
  const [mandiPayoutRate, setMandiPayoutRate] = useState<number>(22);
  const [supermarketRetailPrice, setSupermarketRetailPrice] = useState<number>(65);

  if (!isProfitCalcOpen) return null;

  // Direct platform earnings
  const directFarmerGross = harvestWeightKg * farmerDirectPrice;
  const platformFee = 0; // 0% middleman cut for farmers
  const directFarmerNet = directFarmerGross - platformFee;

  // Traditional Mandi route
  const mandiGross = harvestWeightKg * mandiPayoutRate;
  const mandiBrokerCommission = mandiGross * 0.08; // 8% commission agent
  const mandiLoadingUnloadingFee = 800;
  const mandiNetPayout = mandiGross - mandiBrokerCommission - mandiLoadingUnloadingFee;

  // Extra income
  const netExtraIncome = Math.max(0, directFarmerNet - mandiNetPayout);
  const profitPercentageBoost = mandiNetPayout > 0 ? Math.round((netExtraIncome / mandiNetPayout) * 100) : 75;

  // Customer savings
  const customerSupermarketTotal = harvestWeightKg * supermarketRetailPrice;
  const customerDirectTotal = harvestWeightKg * farmerDirectPrice;
  const customerTotalSavings = customerSupermarketTotal - customerDirectTotal;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="bg-white rounded-[32px] shadow-2xl border border-[#E5E2D9] w-full max-w-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#1B2A16] to-[#2D332A] text-white p-5 sm:p-6 relative shrink-0">
            <button
              onClick={() => setIsProfitCalcOpen(false)}
              className="absolute right-4 top-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#E5E2D9] transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-1.5 text-[#D4A373] text-xs font-bold uppercase tracking-wider mb-1">
              <TrendingUp className="w-4 h-4" />
              <span>Direct Economics Model</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif">Middleman vs Direct Profit Calculator</h2>
            <p className="text-xs text-[#E5E2D9] mt-0.5">
              Simulate any harvest quantity to witness the exact revenue difference.
            </p>
          </div>

          {/* Calculator Content */}
          <div className="overflow-y-auto p-5 sm:p-6 space-y-6 flex-1 bg-[#F9F7F2]">
            {/* Input Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white p-4 sm:p-5 rounded-[24px] border border-[#E5E2D9]">
              <div>
                <label className="block text-[11px] font-bold text-[#1B2A16] uppercase mb-1">
                  Harvest Yield (kg)
                </label>
                <input
                  type="number"
                  min="50"
                  step="50"
                  value={harvestWeightKg}
                  onChange={(e) => setHarvestWeightKg(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-[#E5E2D9] text-xs font-bold text-[#1B2A16] bg-[#F5F5F0]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#1B2A16] uppercase mb-1">
                  Your Direct Rate (₹/kg)
                </label>
                <input
                  type="number"
                  min="1"
                  value={farmerDirectPrice}
                  onChange={(e) => setFarmerDirectPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-[#E5E2D9] text-xs font-bold text-[#4A6741] bg-[#F5F5F0]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#1B2A16] uppercase mb-1">
                  Mandi Broker Rate (₹/kg)
                </label>
                <input
                  type="number"
                  min="1"
                  value={mandiPayoutRate}
                  onChange={(e) => setMandiPayoutRate(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-[#E5E2D9] text-xs font-bold text-[#7C7A74] bg-[#F5F5F0]"
                />
              </div>
            </div>

            {/* Comparison Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Mandi Result */}
              <div className="bg-white p-5 rounded-[24px] border border-[#E5E2D9] space-y-3 opacity-90">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#7C7A74] uppercase">Traditional Mandi Broker</span>
                  <span className="text-[10px] bg-[#F5F5F0] text-[#7C7A74] px-2 py-0.5 rounded-full border border-[#E5E2D9]">Multiple Intermediaries</span>
                </div>
                <div className="space-y-1.5 text-xs text-[#2D332A]">
                  <div className="flex justify-between">
                    <span>Gross Payout:</span>
                    <span>₹{(mandiGross || 0).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-red-600">
                    <span>Broker Commission (8%):</span>
                    <span>-₹{(mandiBrokerCommission || 0).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-red-600">
                    <span>Mandi Unloading & Labor:</span>
                    <span>-₹{mandiLoadingUnloadingFee}</span>
                  </div>
                  <div className="pt-2 border-t border-[#E5E2D9] flex justify-between font-bold text-sm text-[#1B2A16]">
                    <span>Farmer Net Take-Home:</span>
                    <span className="font-serif">₹{(mandiNetPayout || 0).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Direct Result */}
              <div className="bg-[#1B2A16] text-white p-5 rounded-[24px] border border-[#E5E2D9]/30 space-y-3 shadow-md">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#D4A373] uppercase">Direct Farm Sale</span>
                  <span className="text-[10px] bg-[#4A6741] text-white px-2 py-0.5 rounded-full font-bold">100% Direct</span>
                </div>
                <div className="space-y-1.5 text-xs text-[#E5E2D9]">
                  <div className="flex justify-between">
                    <span>Gross Harvest Value:</span>
                    <span className="text-white font-bold">₹{(directFarmerGross || 0).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[#D4A373]">
                    <span>Middleman Commission:</span>
                    <span className="font-bold">₹0 (ZERO)</span>
                  </div>
                  <div className="flex justify-between text-[#D4A373]">
                    <span>Hidden Deductions:</span>
                    <span className="font-bold">₹0</span>
                  </div>
                  <div className="pt-2 border-t border-white/20 flex justify-between font-bold text-sm text-white">
                    <span>Farmer Net Take-Home:</span>
                    <span className="font-serif text-[#D4A373] text-lg">₹{(directFarmerNet || 0).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Profit Outcome Highlight */}
            <div className="bg-white p-5 rounded-[24px] border border-[#E5E2D9] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#4A6741]">
                <Sparkles className="w-4 h-4 text-[#D4A373]" />
                <span>Net Extra Earnings For Your Family</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="text-3xl sm:text-4xl font-serif font-bold text-[#4A6741]">
                    +₹{(netExtraIncome || 0).toLocaleString()}
                  </div>
                  <p className="text-xs text-[#7C7A74]">
                    That's <strong className="text-[#1B2A16]">+{profitPercentageBoost}% more profit</strong> kept directly on this {harvestWeightKg} kg harvest.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setIsProfitCalcOpen(false);
                    if (currentUser.role === 'farmer') {
                      setIsListingModalOpen(true);
                    }
                  }}
                  className="bg-[#4A6741] hover:bg-[#3d5536] text-white font-bold px-6 py-2.5 rounded-full text-xs transition shadow-md shadow-[#4A674120] cursor-pointer"
                >
                  List Produce with Direct Price →
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
