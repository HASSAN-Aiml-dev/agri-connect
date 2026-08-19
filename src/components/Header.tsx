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
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E2D9] transition-colors">
      {/* Top micro announcement bar in deep forest green */}
      <div className="bg-[#1B2A16] text-[#F5F5F0] text-xs py-1.5 px-4 font-medium flex items-center justify-between overflow-x-auto">
        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          <span className="inline-flex items-center gap-1 bg-[#4A6741] px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white">
            <Leaf className="w-3 h-3 text-[#D4A373]" /> Direct Farm to Fork
          </span>
          <span className="hidden sm:inline text-[#E5E2D9]">
            Empowering farmers with <strong className="text-white">100% fair prices</strong> • Eliminating expensive market middlemen
          </span>
        </div>
        <button
          onClick={() => setIsProfitCalcOpen(true)}
          className="hidden md:flex items-center gap-1 text-[#D4A373] hover:text-white underline cursor-pointer text-xs transition"
        >
          <TrendingUp className="w-3.5 h-3.5" /> Middleman Margin Calculator
        </button>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-full bg-[#4A6741] flex items-center justify-center text-white shadow-md shadow-[#4A674120]">
            <Sprout className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold font-serif tracking-tight text-[#1B2A16]">
                Harvest<span className="text-[#4A6741]">Direct</span>
              </span>
              <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full ${
                isFarmer ? 'bg-[#D4A373]/20 text-[#1B2A16] border border-[#D4A373]/50' : 'bg-[#4A6741]/15 text-[#1B2A16] border border-[#4A6741]/30'
              }`}>
                {isFarmer ? 'Farmer Portal' : 'Customer Market'}
              </span>
            </div>
            <p className="text-[11px] text-[#7C7A74] hidden sm:block">Direct Harvests • Zero Middleman Cut</p>
          </div>
        </div>

        {/* Search Bar (Customer Mode) */}
        {!isFarmer && (
          <div className="flex-1 max-w-md hidden md:block">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7C7A74]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search organic apples, fresh broccoli, pure honey..."
                className="w-full bg-[#F5F5F0] hover:bg-white focus:bg-white text-[#2D332A] text-sm pl-10 pr-4 py-2.5 rounded-full border border-[#E5E2D9] focus:border-[#4A6741] focus:outline-none transition placeholder:text-[#7C7A74]"
              />
            </div>
          </div>
        )}

        {/* Action Controls & Dual Mode Switcher */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Role Toggle Button */}
          <div className="flex items-center bg-[#F5F5F0] p-1 rounded-full border border-[#E5E2D9]">
            <button
              onClick={() => quickSwitchRole('farmer')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                isFarmer
                  ? 'bg-[#4A6741] text-white shadow-sm'
                  : 'text-[#7C7A74] hover:text-[#1B2A16] hover:bg-[#E5E2D9]/60'
              }`}
              title="Switch to Farmer dashboard to list harvests and view orders"
            >
              <span>👨‍🌾</span>
              <span className="hidden sm:inline">Farmer View</span>
            </button>
            <button
              onClick={() => quickSwitchRole('customer')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                !isFarmer
                  ? 'bg-[#4A6741] text-white shadow-sm'
                  : 'text-[#7C7A74] hover:text-[#1B2A16] hover:bg-[#E5E2D9]/60'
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
              className="flex items-center gap-2 bg-[#4A6741] hover:bg-[#3d5536] text-white px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold shadow-lg shadow-[#4A674120] transition active:scale-95 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Post Product</span>
            </button>
          )}

          {/* Customer Specific CTA: Cart */}
          {!isFarmer && (
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full bg-[#F5F5F0] hover:bg-white text-[#2D332A] hover:text-[#4A6741] border border-[#E5E2D9] transition cursor-pointer"
              title="Open Basket"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#4A6741] text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {cartItemsCount}
                </span>
              )}
            </button>
          )}

          {/* Profile Switcher Menu */}
          <div className="relative">
            <button
              onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              className="flex items-center gap-2.5 py-1.5 px-2.5 sm:px-3 rounded-full bg-[#F5F5F0] hover:bg-white border border-[#E5E2D9] transition cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-[#D4A373] flex items-center justify-center text-white text-xs font-bold overflow-hidden">
                {currentUser.avatar ? (
                  <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
                ) : (
                  currentUser.name.substring(0, 2).toUpperCase()
                )}
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs font-bold text-[#1B2A16] leading-tight truncate max-w-[110px]">
                  {currentUser.name}
                </p>
                <p className="text-[10px] text-[#7C7A74] capitalize">{currentUser.role}</p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-[#7C7A74]" />
            </button>

            {/* Dropdown for quick testing & switching accounts */}
            {isProfileMenuOpen && (
              <div 
                className="absolute right-0 mt-2 w-72 bg-white rounded-[24px] shadow-2xl border border-[#E5E2D9] p-3 z-50 animate-in fade-in zoom-in-95 duration-100"
                onClick={() => setIsProfileMenuOpen(false)}
              >
                <div className="px-3 py-2 border-b border-[#E5E2D9] mb-2">
                  <p className="text-[10px] font-bold text-[#7C7A74] uppercase tracking-wider">Current Active User</p>
                  <div className="flex items-center gap-2.5 mt-1.5">
                    <img src={currentUser.avatar} alt="" className="w-9 h-9 rounded-full object-cover border border-[#E5E2D9]" />
                    <div>
                      <p className="text-sm font-bold text-[#1B2A16]">{currentUser.name}</p>
                      <p className="text-xs text-[#7C7A74]">{currentUser.email}</p>
                    </div>
                  </div>
                </div>

                <div className="py-1 space-y-1">
                  <p className="px-3 py-1 text-[10px] font-bold text-[#1B2A16] uppercase tracking-wider bg-[#F5F5F0] rounded-full mx-1">
                    👨‍🌾 Switch to Farmer Profiles
                  </p>
                  {allFarmers.map(farmer => (
                    <button
                      key={farmer.id}
                      onClick={() => switchUserById(farmer.id)}
                      className={`w-full text-left px-3 py-2 rounded-2xl text-xs flex items-center justify-between hover:bg-[#F5F5F0] transition cursor-pointer ${
                        currentUser.id === farmer.id ? 'bg-[#F5F5F0] font-bold text-[#1B2A16] border border-[#E5E2D9]' : 'text-[#2D332A]'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <img src={farmer.avatar} alt="" className="w-6 h-6 rounded-full object-cover shrink-0" />
                        <span className="truncate">{farmer.name} <span className="text-[10px] text-[#7C7A74] font-normal">({farmer.farmDetails?.acres} Acres)</span></span>
                      </div>
                      {currentUser.id === farmer.id && <UserCheck className="w-4 h-4 text-[#4A6741] shrink-0" />}
                    </button>
                  ))}

                  <p className="px-3 py-1 text-[10px] font-bold text-[#1B2A16] uppercase tracking-wider bg-[#F5F5F0] rounded-full mx-1 mt-2">
                    🛒 Switch to Customer Profiles
                  </p>
                  {allCustomers.map(cust => (
                    <button
                      key={cust.id}
                      onClick={() => switchUserById(cust.id)}
                      className={`w-full text-left px-3 py-2 rounded-2xl text-xs flex items-center justify-between hover:bg-[#F5F5F0] transition cursor-pointer ${
                        currentUser.id === cust.id ? 'bg-[#F5F5F0] font-bold text-[#1B2A16] border border-[#E5E2D9]' : 'text-[#2D332A]'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <img src={cust.avatar} alt="" className="w-6 h-6 rounded-full object-cover shrink-0" />
                        <span className="truncate">{cust.name} <span className="text-[10px] text-[#7C7A74] font-normal">({cust.location.split(',')[0]})</span></span>
                      </div>
                      {currentUser.id === cust.id && <UserCheck className="w-4 h-4 text-[#4A6741] shrink-0" />}
                    </button>
                  ))}
                </div>

                <div className="border-t border-[#E5E2D9] pt-2 mt-2">
                  <button
                    onClick={() => setIsAuthModalOpen(true)}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-[#4A6741] hover:bg-[#F5F5F0] rounded-2xl flex items-center gap-2 transition cursor-pointer"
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
