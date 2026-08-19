import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { NotificationToast } from './components/NotificationToast';
import { ImpactBanner } from './components/ImpactBanner';
import { FarmerDashboard } from './components/FarmerDashboard/FarmerDashboard';
import { ProductListingModal } from './components/FarmerDashboard/ProductListingModal';
import { ProfitCalculatorModal } from './components/FarmerDashboard/ProfitCalculatorModal';
import { CustomerMarket } from './components/CustomerMarket/CustomerMarket';
import { ProductDetailModal } from './components/CustomerMarket/ProductDetailModal';
import { CartDrawer } from './components/CustomerMarket/CartDrawer';
import { DirectChatModal } from './components/CustomerMarket/DirectChatModal';
import { AuthModal } from './components/AuthModal';
import { Sprout, ShieldCheck, Heart, Leaf, TrendingUp } from 'lucide-react';

const MainLayout: React.FC = () => {
  const { currentUser, setIsProfitCalcOpen, quickSwitchRole } = useApp();
  const isFarmer = currentUser.role === 'farmer';

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col justify-between selection:bg-emerald-500 selection:text-white">
      <div>
        {/* Top Header */}
        <Header />

        {/* Global Notification Toast */}
        <NotificationToast />

        {/* Impact Banner */}
        <ImpactBanner />

        {/* Dynamic Role View */}
        <main className="pb-16">
          {isFarmer ? <FarmerDashboard /> : <CustomerMarket />}
        </main>
      </div>

      {/* Global Interactive Modals & Drawers */}
      <ProductListingModal />
      <ProfitCalculatorModal />
      <ProductDetailModal />
      <CartDrawer />
      <DirectChatModal />
      <AuthModal />

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-300 border-t border-stone-800 pt-12 pb-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3 md:col-span-2">
              <div className="flex items-center gap-2 text-white">
                <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
                  <Sprout className="w-5 h-5" />
                </div>
                <span className="text-xl font-bold font-display">
                  Kisan<span className="text-emerald-400">Direct</span>
                </span>
              </div>
              <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
                Empowering India's farmers by connecting them directly with conscious consumer families. Eliminating intermediaries, elevating rural farm incomes, and delivering 100% fresher, chemical-free harvests.
              </p>
              <div className="flex items-center gap-3 pt-1 text-xs text-emerald-400 font-semibold">
                <span className="flex items-center gap-1">
                  <Leaf className="w-3.5 h-3.5" /> 100% Traceable
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> 0% Middleman Cut
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-white uppercase tracking-wider">For Farmers</p>
              <ul className="space-y-1.5 text-xs text-stone-400">
                <li>
                  <button 
                    onClick={() => {
                      quickSwitchRole('farmer');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }} 
                    className="hover:text-emerald-400 transition"
                  >
                    Post Harvest Photos 📸
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setIsProfitCalcOpen(true)} 
                    className="hover:text-emerald-400 transition"
                  >
                    Middleman vs Direct Calculator
                  </button>
                </li>
                <li>
                  <span className="text-stone-500">Fast 24h Direct Bank Payouts</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-white uppercase tracking-wider">For Customers</p>
              <ul className="space-y-1.5 text-xs text-stone-400">
                <li>
                  <button 
                    onClick={() => {
                      quickSwitchRole('customer');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }} 
                    className="hover:text-emerald-400 transition"
                  >
                    Fresh Morning Produce Feed
                  </button>
                </li>
                <li>
                  <span className="text-stone-500">Same-Day Farm Dispatch</span>
                </li>
                <li>
                  <span className="text-stone-500">Direct Chat with Growers</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-stone-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
            <p>© 2026 KisanDirect. Supporting farmers, eliminating broker cartels.</p>
            <p className="flex items-center gap-1">
              Direct from fertile soil to your kitchen table <Heart className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500 inline" />
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
