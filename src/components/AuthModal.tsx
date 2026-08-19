import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  User, 
  Tractor, 
  ShoppingBag, 
  Check, 
  Sparkles, 
  MapPin, 
  Phone, 
  Mail,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';

export const AuthModal: React.FC = () => {
  const { 
    isAuthModalOpen, 
    setIsAuthModalOpen, 
    setCurrentUser, 
    allFarmers, 
    allCustomers, 
    showNotification 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>('farmer');

  // Sign up fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [farmName, setFarmName] = useState('');
  const [acres, setAcres] = useState(5);

  if (!isAuthModalOpen) return null;

  const handleQuickLogin = (user: any) => {
    setCurrentUser(user);
    setIsAuthModalOpen(false);
    showNotification(`Welcome back, ${user.name}! (${user.role === 'farmer' ? '🌾 Farmer Portal' : '🛒 Customer Portal'})`);
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newUser = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: email.trim() || `${name.toLowerCase().replace(/\s+/g, '')}@farmmail.com`,
      phone: phone.trim() || '+91 98765 00000',
      role: selectedRole,
      avatar: selectedRole === 'farmer'
        ? 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=300&q=80'
        : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      location: location.trim() || (selectedRole === 'farmer' ? 'Nashik Valley, Maharashtra' : 'Mumbai, Maharashtra'),
      farmDetails: selectedRole === 'farmer' ? {
        farmName: farmName.trim() || `${name}'s Organic Farm`,
        story: 'Natural cultivation with zero chemicals and fresh daily harvesting.',
        location: location.trim() || 'Nashik Valley, Maharashtra',
        state: 'Maharashtra',
        acres: Number(acres) || 5,
        isCertifiedOrganic: true,
        rating: 5.0,
        totalSalesKg: 0,
        reviewsCount: 0,
        avatarUrl: '',
        bannerUrl: '',
        phone: phone.trim() || '+91 98765 00000'
      } : undefined
    };

    setCurrentUser(newUser);
    setIsAuthModalOpen(false);
    showNotification(`Account created! Welcome, ${newUser.name}.`);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="bg-white rounded-[32px] shadow-2xl border border-[#E5E2D9] w-full max-w-lg overflow-hidden my-6 flex flex-col"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#1B2A16] to-[#2D332A] text-white p-5 sm:p-6 relative">
            <button
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute right-4 top-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#E5E2D9] transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-1.5 text-[#D4A373] text-xs font-bold uppercase tracking-wider mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Direct Agriculture Network</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif">
              {activeTab === 'login' ? 'Switch or Log In to Account' : 'Join KisanDirect'}
            </h2>
            <p className="text-xs text-[#E5E2D9] mt-0.5">
              Empowering farmers with 100% fair payout & connecting conscious consumers.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-[#E5E2D9] bg-[#F9F7F2]">
            <button
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-3 text-xs sm:text-sm font-bold text-center border-b-2 transition cursor-pointer ${
                activeTab === 'login'
                  ? 'border-[#4A6741] text-[#1B2A16] bg-white'
                  : 'border-transparent text-[#7C7A74] hover:text-[#1B2A16]'
              }`}
            >
              ⚡ Instant Demo Profiles
            </button>
            <button
              onClick={() => setActiveTab('signup')}
              className={`flex-1 py-3 text-xs sm:text-sm font-bold text-center border-b-2 transition cursor-pointer ${
                activeTab === 'signup'
                  ? 'border-[#4A6741] text-[#1B2A16] bg-white'
                  : 'border-transparent text-[#7C7A74] hover:text-[#1B2A16]'
              }`}
            >
              + Create Custom Profile
            </button>
          </div>

          {/* Content */}
          <div className="p-5 sm:p-6 space-y-5 bg-[#F9F7F2]">
            {activeTab === 'login' ? (
              <div className="space-y-4">
                {/* Farmer Demo Accounts */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#1B2A16] uppercase tracking-wider flex items-center gap-1.5">
                      <Tractor className="w-4 h-4 text-[#4A6741]" />
                      <span>Farmer Accounts (Direct Sales & Listings)</span>
                    </span>
                    <span className="text-[11px] text-[#4A6741] font-bold">100% Direct Payout</span>
                  </div>
                  <div className="space-y-2">
                    {allFarmers.map((f) => (
                      <button
                        key={f.id}
                        onClick={() => handleQuickLogin(f)}
                        className="w-full bg-white hover:bg-[#F5F5F0] border border-[#E5E2D9] hover:border-[#4A6741] p-3 rounded-[20px] text-left transition flex items-center justify-between shadow-sm cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={f.avatar}
                            alt={f.name}
                            className="w-10 h-10 rounded-full object-cover border border-[#E5E2D9]"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-[#1B2A16]">{f.name}</span>
                              <span className="text-[10px] bg-[#4A6741]/15 text-[#1B2A16] font-bold px-2 py-0.2 rounded-full">
                                Farmer
                              </span>
                            </div>
                            <p className="text-[11px] text-[#7C7A74]">
                              {f.farmDetails?.farmName} • {f.location}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-[#4A6741] bg-[#4A6741]/10 px-3 py-1 rounded-full">
                          Log in →
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Customer Demo Accounts */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#1B2A16] uppercase tracking-wider flex items-center gap-1.5">
                      <ShoppingBag className="w-4 h-4 text-[#4A6741]" />
                      <span>Customer Accounts (Farm-to-Table Buyers)</span>
                    </span>
                    <span className="text-[11px] text-[#D4A373] font-bold">Save 30-40%</span>
                  </div>
                  <div className="space-y-2">
                    {allCustomers.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => handleQuickLogin(c)}
                        className="w-full bg-white hover:bg-[#F5F5F0] border border-[#E5E2D9] hover:border-[#4A6741] p-3 rounded-[20px] text-left transition flex items-center justify-between shadow-sm cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={c.avatar}
                            alt={c.name}
                            className="w-10 h-10 rounded-full object-cover border border-[#E5E2D9]"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-[#1B2A16]">{c.name}</span>
                              <span className="text-[10px] bg-[#D4A373]/20 text-[#1B2A16] font-bold px-2 py-0.2 rounded-full">
                                Consumer
                              </span>
                            </div>
                            <p className="text-[11px] text-[#7C7A74]">
                              {c.location}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-[#4A6741] bg-[#4A6741]/10 px-3 py-1 rounded-full">
                          Log in →
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Sign up form */
              <form onSubmit={handleSignUpSubmit} className="space-y-4">
                {/* Role Toggle */}
                <div>
                  <label className="block text-xs font-bold text-[#1B2A16] uppercase tracking-wider mb-1.5">
                    Select Your Role:
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedRole('farmer')}
                      className={`p-3.5 rounded-[20px] border text-left transition flex flex-col justify-between cursor-pointer ${
                        selectedRole === 'farmer'
                          ? 'border-[#4A6741] bg-white ring-2 ring-[#4A6741]/20 font-bold text-[#1B2A16]'
                          : 'border-[#E5E2D9] bg-[#F5F5F0] text-[#7C7A74] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Tractor className="w-4 h-4 text-[#4A6741]" />
                        <span className="text-xs">Farmer / Producer</span>
                      </div>
                      <span className="text-[11px] text-[#7C7A74] font-normal">Post harvest photos & sell direct</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedRole('customer')}
                      className={`p-3.5 rounded-[20px] border text-left transition flex flex-col justify-between cursor-pointer ${
                        selectedRole === 'customer'
                          ? 'border-[#4A6741] bg-white ring-2 ring-[#4A6741]/20 font-bold text-[#1B2A16]'
                          : 'border-[#E5E2D9] bg-[#F5F5F0] text-[#7C7A74] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <ShoppingBag className="w-4 h-4 text-[#4A6741]" />
                        <span className="text-xs">Direct Consumer</span>
                      </div>
                      <span className="text-[11px] text-[#7C7A74] font-normal">Buy freshest produce with 0 markup</span>
                    </button>
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-[#1B2A16] uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Balram Patil"
                    className="w-full px-4 py-2 rounded-2xl border border-[#E5E2D9] text-xs font-medium bg-white focus:outline-none focus:border-[#4A6741]"
                  />
                </div>

                {/* Location */}
                <div>
                  <label className="block text-xs font-bold text-[#1B2A16] uppercase tracking-wider mb-1">
                    Location / Village / City
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={selectedRole === 'farmer' ? 'e.g. Satana Tehsil, Nashik' : 'e.g. Pune City'}
                    className="w-full px-4 py-2 rounded-2xl border border-[#E5E2D9] text-xs font-medium bg-white focus:outline-none focus:border-[#4A6741]"
                  />
                </div>

                {/* Farmer specific fields */}
                {selectedRole === 'farmer' && (
                  <div className="grid grid-cols-2 gap-3 p-3 bg-white rounded-[20px] border border-[#E5E2D9]">
                    <div>
                      <label className="block text-[11px] font-bold text-[#1B2A16] mb-1">
                        Farm Estate Name
                      </label>
                      <input
                        type="text"
                        value={farmName}
                        onChange={(e) => setFarmName(e.target.value)}
                        placeholder="e.g. Patil Organic Groves"
                        className="w-full px-3 py-1.5 rounded-xl border border-[#E5E2D9] text-xs bg-[#F5F5F0]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#1B2A16] mb-1">
                        Cultivation Land (Acres)
                      </label>
                      <input
                        type="number"
                        value={acres}
                        onChange={(e) => setAcres(Number(e.target.value))}
                        className="w-full px-3 py-1.5 rounded-xl border border-[#E5E2D9] text-xs bg-[#F5F5F0]"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#4A6741] hover:bg-[#3d5536] text-white font-bold py-3 px-4 rounded-full shadow-lg shadow-[#4A674120] text-xs sm:text-sm transition cursor-pointer"
                >
                  Create {selectedRole === 'farmer' ? 'Farmer' : 'Customer'} Account & Enter
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
