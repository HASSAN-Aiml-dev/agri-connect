import React, { useState } from 'react';
import { 
  Leaf, 
  Sparkles, 
  Clock, 
  SlidersHorizontal, 
  ArrowUpDown, 
  Search, 
  Package, 
  Layers, 
  MapPin,
  Check
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Category } from '../../types';
import { ProductCard } from './ProductCard';
import { OrderTrackingView } from './OrderTrackingView';

export const CustomerMarket: React.FC = () => {
  const { 
    products, 
    selectedCategory, 
    setSelectedCategory, 
    searchQuery, 
    setSearchQuery,
    onlyOrganic, 
    setOnlyOrganic, 
    harvestedTodayOnly, 
    setHarvestedTodayOnly, 
    sortBy, 
    setSortBy,
    orders,
    currentUser
  } = useApp();

  const [activeCustomerTab, setActiveCustomerTab] = useState<'shop' | 'orders'>('shop');

  const categories: { id: Category; label: string; icon: string }[] = [
    { id: 'all', label: 'All Fresh Produce', icon: '🌾' },
    { id: 'vegetables', label: 'Fresh Vegetables', icon: '🥦' },
    { id: 'fruits', label: 'Orchard Fruits', icon: '🍎' },
    { id: 'grains', label: 'Grains & Atta', icon: '🌾' },
    { id: 'dairy', label: 'Dairy & Cold Pressed Oils', icon: '🥛' },
    { id: 'herbs', label: 'Herbs & Spices', icon: '🌿' },
    { id: 'honey_organics', label: 'Raw Honey & Organics', icon: '🍯' }
  ];

  // Filtering products
  const filteredProducts = products.filter((product) => {
    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = product.title.toLowerCase().includes(q);
      const matchFarmer = product.farmerName.toLowerCase().includes(q);
      const matchFarm = product.farmName.toLowerCase().includes(q);
      const matchDesc = product.description.toLowerCase().includes(q);
      if (!matchTitle && !matchFarmer && !matchFarm && !matchDesc) {
        return false;
      }
    }

    // Category filter
    if (selectedCategory !== 'all' && product.category !== selectedCategory) {
      return false;
    }

    // Organic filter
    if (onlyOrganic && !product.isOrganic) {
      return false;
    }

    // Harvested today filter
    if (harvestedTodayOnly && !product.harvestDate.toLowerCase().includes('today')) {
      return false;
    }

    return true;
  });

  // Sorting products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price_low') return a.pricePerUnit - b.pricePerUnit;
    if (sortBy === 'price_high') return b.pricePerUnit - a.pricePerUnit;
    if (sortBy === 'distance') return a.distanceKm - b.distanceKm;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // featured default
  });

  const myOrdersCount = orders.filter((o) => o.customerId === currentUser.id).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Customer Tabs: Shop vs Orders */}
      <div className="flex items-center justify-between border-b border-stone-200 pb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveCustomerTab('shop')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
              activeCustomerTab === 'shop'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Direct Farm Market ({sortedProducts.length})</span>
          </button>

          <button
            onClick={() => setActiveCustomerTab('orders')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition relative ${
              activeCustomerTab === 'orders'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>My Farm Orders</span>
            {myOrdersCount > 0 && (
              <span className="bg-amber-400 text-stone-950 font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                {myOrdersCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Search input */}
        <div className="md:hidden max-w-[160px]">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search produce..."
            className="w-full text-xs px-3 py-1.5 rounded-lg border border-stone-300"
          />
        </div>
      </div>

      {activeCustomerTab === 'orders' ? (
        <OrderTrackingView />
      ) : (
        <div className="space-y-6">
          {/* Category Pills Slider */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold whitespace-nowrap transition flex items-center gap-2 border ${
                  selectedCategory === cat.id
                    ? 'bg-emerald-700 text-white border-emerald-800 shadow-md shadow-emerald-700/20'
                    : 'bg-white text-stone-700 border-stone-200 hover:border-emerald-300 hover:bg-stone-50'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Secondary Quick Filter & Sort Bar */}
          <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-stone-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
            {/* Toggles */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setHarvestedTodayOnly((prev) => !prev)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${
                  harvestedTodayOnly
                    ? 'bg-amber-100 text-amber-900 border-amber-300 font-bold'
                    : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
                }`}
              >
                <Clock className="w-3.5 h-3.5 text-amber-600" />
                <span>Harvested Today 🌅</span>
              </button>

              <button
                onClick={() => setOnlyOrganic((prev) => !prev)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${
                  onlyOrganic
                    ? 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold'
                    : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
                }`}
              >
                <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                <span>100% Organic Certified 🌿</span>
              </button>

              {(searchQuery || selectedCategory !== 'all' || onlyOrganic || harvestedTodayOnly) && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setOnlyOrganic(false);
                    setHarvestedTodayOnly(false);
                  }}
                  className="text-xs text-stone-500 hover:text-stone-900 underline px-2 py-1"
                >
                  Reset all filters
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-stone-500 font-medium hidden sm:inline flex items-center gap-1">
                <ArrowUpDown className="w-3.5 h-3.5" /> Sort:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="text-xs font-semibold text-stone-800 bg-stone-50 px-3 py-1.5 rounded-xl border border-stone-200 focus:outline-none focus:border-emerald-500 cursor-pointer"
              >
                <option value="featured">✨ Featured Harvests</option>
                <option value="price_low">₹ Price: Low to High</option>
                <option value="price_high">₹ Price: High to Low</option>
                <option value="distance">📍 Distance: Nearest Farm</option>
                <option value="rating">★ Highest Customer Rating</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {sortedProducts.length === 0 ? (
            <div className="bg-white rounded-3xl border border-stone-200 p-12 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-stone-100 text-stone-400 mx-auto flex items-center justify-center">
                <Search className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-stone-800">No harvests found</h4>
              <p className="text-xs text-stone-500 max-w-md mx-auto">
                Try clearing your search query or removing the filters to see more fresh produce.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setOnlyOrganic(false);
                  setHarvestedTodayOnly(false);
                }}
                className="bg-emerald-600 text-white font-bold text-xs px-4 py-2 rounded-xl"
              >
                Show All Produce
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
