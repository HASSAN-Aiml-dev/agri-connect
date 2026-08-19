import React, { useState } from 'react';
import { 
  Sprout, 
  ShoppingBag, 
  PlusCircle, 
  TrendingUp, 
  UserCheck, 
  Search, 
  ChevronDown, 
  ArrowRightLeft,
  Truck,
  Leaf
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Header: React.FC = () => {
  const {
    currentUser,
    allFarmers,
    allCustomers,
    switchUserById,
    quickSwitchRole,
    cart,
    setIsCartOpen,
    setIsListingModalOpen,
    setIsProfitCalcOpen,
    setIsAuthModalOpen,
    searchQuery,
    setSearchQuery
  } = useApp();

  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const isFarmer = currentUser.role === 'farmer';
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 transition-colors">
      {/* Top micro announcement bar on middleman impact */}
      <div className="bg-emerald-900 text-emerald-100 text-xs py-1.5 px-4 font-medium flex items-center justify-between overflow-x-auto">
        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          <span className="inline-flex items-center gap-1 bg-emerald-700/80 px-2 py-0.5 rounded-full text-[11px] font-semibold text-emerald-100">
            <Leaf className="w-3 h-3 text-emerald-300" /> Direct Farm to Fork
          </span>
          <span className="hidden sm:inline text-stone-200">
            Empowering farmers with <strong>100% fair prices</strong> • Eliminating expensive market middlemen
          </span>
        </div>
        <button
          onClick={() => setIsProfitCalcOpen(true)}
          className="hidden md:flex items-center gap-1 text-emerald-300 hover:text-white underline cursor-pointer text-xs transition"
        >
          <TrendingUp className="w-3.5 h-3.5" /> Middleman Margin Calculator
        </button>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20">
            <Sprout className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold font-display tracking-tight text-stone-900">
                Kisan<span className="text-emerald-600">Direct</span>
              </span>
              <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${
                isFarmer ? 'bg-amber-100 text-amber-800 border border-amber-300' : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
              }`}>
                {isFarmer ? 'Farmer Portal' : 'Customer Market'}
              </span>
            </div>
            <p className="text-[11px] text-stone-500 hidden sm:block">Direct Produce • Zero Broker Cut</p>
          </div>
        </div>

        {/* Search Bar (Customer Mode) */}
        {!isFarmer && (
          <div className="flex-1 max-w-md hidden md:block">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search fresh tomatoes, Alphonso mangoes, organic honey..."
                className="w-full bg-stone-100/80 hover:bg-stone-100 focus:bg-white text-stone-800 text-sm pl-10 pr-4 py-2 rounded-xl border border-transparent focus:border-emerald-500 focus:outline-none transition"
              />
            </div>
          </div>
        )}

        {/* Action Controls & Dual Mode Switcher */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Role Toggle Button */}
          <div className="flex items-center bg-stone-100 p-1 rounded-xl border border-stone-200">
            <button
              onClick={() => quickSwitchRole('farmer')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                isFarmer
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/60'
              }`}
              title="Switch to Farmer dashboard to list harvests and view orders"
            >
              <span>👨‍🌾</span>
              <span className="hidden sm:inline">Farmer View</span>
            </button>
            <button
              onClick={() => quickSwitchRole('customer')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                !isFarmer
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/60'
              }`}
              title="Switch to Customer view to buy fresh harvests"
            >
              <span>🛒</span>
              <span className="hidden sm:inline">Customer View</span>
            </button>
          </div>

          {/* Farmer Specific CTA: Post Harvest Photo */}
          {isFarmer && (
            <button
              onClick={() => setIsListingModalOpen(true)}
              className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold shadow-sm shadow-emerald-600/30 transition active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Post Harvest 📸</span>
            </button>
          )}

          {/* Customer Specific CTA: Cart */}
          {!isFarmer && (
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-xl bg-stone-100 hover:bg-emerald-50 text-stone-700 hover:text-emerald-700 border border-stone-200 transition"
              title="Open Basket"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-emerald-600 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {cartItemsCount}
                </span>
              )}
            </button>
          )}

          {/* Profile Switcher Menu */}
          <div className="relative">
            <button
              onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-xl bg-stone-50 hover:bg-stone-100 border border-stone-200 transition"
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-7 h-7 rounded-lg object-cover border border-stone-300"
              />
              <div className="hidden lg:block text-left">
                <p className="text-xs font-bold text-stone-800 leading-tight truncate max-w-[110px]">
                  {currentUser.name}
                </p>
                <p className="text-[10px] text-stone-500 capitalize">{currentUser.role}</p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
            </button>

            {/* Dropdown for quick testing & switching accounts */}
            {isProfileMenuOpen && (
              <div 
                className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-stone-200 p-2 z-50 animate-in fade-in zoom-in-95 duration-100"
                onClick={() => setIsProfileMenuOpen(false)}
              >
                <div className="px-3 py-2 border-b border-stone-100 mb-1">
                  <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Current Account</p>
                  <div className="flex items-center gap-2 mt-1">
                    <img src={currentUser.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <p className="text-sm font-bold text-stone-900">{currentUser.name}</p>
                      <p className="text-xs text-stone-500">{currentUser.email}</p>
                    </div>
                  </div>
                </div>

                <div className="py-1">
                  <p className="px-3 py-1 text-[11px] font-bold text-amber-800 uppercase tracking-wider bg-amber-50 rounded-lg mx-1 mb-1">
                    👨‍🌾 Switch to Farmer Profiles
                  </p>
                  {allFarmers.map(farmer => (
                    <button
                      key={farmer.id}
                      onClick={() => switchUserById(farmer.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between hover:bg-stone-50 transition ${
                        currentUser.id === farmer.id ? 'bg-amber-50/70 font-bold text-amber-900' : 'text-stone-700'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <img src={farmer.avatar} alt="" className="w-6 h-6 rounded-full object-cover shrink-0" />
                        <span className="truncate">{farmer.name} <span className="text-[10px] text-stone-400 font-normal">({farmer.farmDetails?.acres} Acres)</span></span>
                      </div>
                      {currentUser.id === farmer.id && <UserCheck className="w-4 h-4 text-amber-600 shrink-0" />}
                    </button>
                  ))}

                  <p className="px-3 py-1 text-[11px] font-bold text-emerald-800 uppercase tracking-wider bg-emerald-50 rounded-lg mx-1 mt-2 mb-1">
                    🛒 Switch to Customer Profiles
                  </p>
                  {allCustomers.map(cust => (
                    <button
                      key={cust.id}
                      onClick={() => switchUserById(cust.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between hover:bg-stone-50 transition ${
                        currentUser.id === cust.id ? 'bg-emerald-50/70 font-bold text-emerald-900' : 'text-stone-700'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <img src={cust.avatar} alt="" className="w-6 h-6 rounded-full object-cover shrink-0" />
                        <span className="truncate">{cust.name} <span className="text-[10px] text-stone-400 font-normal">({cust.location.split(',')[0]})</span></span>
                      </div>
                      {currentUser.id === cust.id && <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />}
                    </button>
                  ))}
                </div>

                <div className="border-t border-stone-100 pt-1 mt-1">
                  <button
                    onClick={() => setIsAuthModalOpen(true)}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 rounded-xl flex items-center gap-2 transition"
                  >
                    <ArrowRightLeft className="w-3.5 h-3.5" />
                    <span>Create Custom Account / Login</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
