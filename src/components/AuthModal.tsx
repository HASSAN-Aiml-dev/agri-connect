import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sprout, ShoppingBag, UserCheck, ArrowRight, ShieldCheck, Leaf } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { User, UserRole } from '../types';

export const AuthModal: React.FC = () => {
  const { 
    isAuthModalOpen, 
    setIsAuthModalOpen, 
    setCurrentUser, 
    allFarmers, 
    allCustomers, 
    switchUserById 
  } = useApp();

  const [selectedRole, setSelectedRole] = useState<UserRole>('farmer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [farmName, setFarmName] = useState('');
  const [acres, setAcres] = useState(10);
  const [isOrganic, setIsOrganic] = useState(true);

  if (!isAuthModalOpen) return null;

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newUser: User = {
      id: (selectedRole === 'farmer' ? 'farmer_' : 'cust_') + Date.now(),
      name: name.trim(),
      email: email.trim() || `${name.toLowerCase().replace(/\s+/g, '')}@kisandirect.org`,
      phone: phone.trim() || '+91 98000 12345',
      role: selectedRole,
      avatar: selectedRole === 'farmer'
        ? 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=300&q=80'
        : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
      location: location.trim() || 'Nashik Valley, MH',
      farmDetails: selectedRole === 'farmer' ? {
        farmName: farmName.trim() || `${name.trim()}'s Organic Acres`,
        story: 'Direct chemical-free farm committed to transparent farm-to-table supply.',
        location: location.trim() || 'Nashik Valley, MH',
        state: 'Maharashtra',
        acres: Number(acres) || 8,
        isCertifiedOrganic: isOrganic,
        rating: 5.0,
        totalSalesKg: 500,
        reviewsCount: 0,
        avatarUrl: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=300&q=80',
        bannerUrl: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
        phone: phone.trim() || '+91 98000 12345'
      } : undefined
    };

    setCurrentUser(newUser);
    setIsAuthModalOpen(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-lg overflow-hidden my-6"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-900 via-stone-900 to-emerald-950 text-white p-5 sm:p-6 relative">
            <button
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute right-4 top-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-stone-200 transition"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Sprout className="w-4 h-4" />
              <span>Direct Farm Portal</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display">Account Access & Roles</h2>
            <p className="text-xs text-stone-300 mt-0.5">
              Switch between Demo Farmers & Customers, or create your custom profile.
            </p>
          </div>

          <div className="p-5 sm:p-6 space-y-6">
            {/* Quick Demo Switcher Strip */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                ⚡ Instant 1-Click Demo Profiles:
              </p>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-amber-800 uppercase px-1">👨‍🌾 Farmers:</span>
                  {allFarmers.slice(0, 2).map((f) => (
                    <button
                      key={f.id}
                      onClick={() => {
                        switchUserById(f.id);
                        setIsAuthModalOpen(false);
                      }}
                      className="w-full text-left p-2 rounded-xl bg-amber-50 hover:bg-amber-100/80 border border-amber-200 text-xs font-semibold text-amber-950 flex items-center gap-2 transition"
                    >
                      <img src={f.avatar} alt="" className="w-6 h-6 rounded-full object-cover shrink-0" />
                      <span className="truncate">{f.name}</span>
                    </button>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-emerald-800 uppercase px-1">🛒 Customers:</span>
                  {allCustomers.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        switchUserById(c.id);
                        setIsAuthModalOpen(false);
                      }}
                      className="w-full text-left p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 text-xs font-semibold text-emerald-950 flex items-center gap-2 transition"
                    >
                      <img src={c.avatar} alt="" className="w-6 h-6 rounded-full object-cover shrink-0" />
                      <span className="truncate">{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Custom Account Form */}
            <div className="pt-4 border-t border-stone-200 space-y-4">
              <p className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                Or Create Custom Profile:
              </p>

              {/* Role Selection */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedRole('farmer')}
                  className={`p-3 rounded-2xl border text-center text-xs font-bold transition flex flex-col items-center gap-1.5 ${
                    selectedRole === 'farmer'
                      ? 'border-amber-500 bg-amber-50 text-amber-900 ring-2 ring-amber-500/20'
                      : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  <span className="text-lg">👨‍🌾</span>
                  <span>Farmer / Producer</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedRole('customer')}
                  className={`p-3 rounded-2xl border text-center text-xs font-bold transition flex flex-col items-center gap-1.5 ${
                    selectedRole === 'customer'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20'
                      : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  <span className="text-lg">🛒</span>
                  <span>Customer / Buyer</span>
                </button>
              </div>

              <form onSubmit={handleCustomSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={selectedRole === 'farmer' ? 'e.g. Ramesh Patel' : 'e.g. Rahul Mehta'}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-medium focus:outline-none focus:border-emerald-500"
                  />
                </div>

                {selectedRole === 'farmer' && (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">Farm Name</label>
                        <input
                          type="text"
                          value={farmName}
                          onChange={(e) => setFarmName(e.target.value)}
                          placeholder="e.g. Green Valley Farm"
                          className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">Cultivated Acres</label>
                        <input
                          type="number"
                          value={acres}
                          onChange={(e) => setAcres(Number(e.target.value))}
                          className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-medium"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Phone</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98200 12345"
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Region / Location</label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Nashik, MH"
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-medium"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs sm:text-sm shadow-md transition"
                  >
                    Enter App as {selectedRole === 'farmer' ? 'Farmer' : 'Customer'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
