import React, { useState } from 'react';
import { 
  PlusCircle, 
  TrendingUp, 
  Package, 
  Leaf, 
  MapPin, 
  Award, 
  Edit3, 
  Trash2, 
  Phone, 
  Camera, 
  Check, 
  Sparkles,
  BarChart3,
  Calendar,
  Layers
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FarmerOrders } from './FarmerOrders';
import { FarmerAnalytics } from './FarmerAnalytics';
import { Product } from '../../types';

export const FarmerDashboard: React.FC = () => {
  const { 
    currentUser, 
    products, 
    setIsListingModalOpen, 
    setIsProfitCalcOpen, 
    updateProduct, 
    deleteProduct,
    setSelectedProductForDetail,
    showNotification
  } = useApp();

  const [activeTab, setActiveTab] = useState<'listings' | 'orders' | 'analytics'>('listings');
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<number>(0);
  const [editStock, setEditStock] = useState<number>(0);

  const farmerId = currentUser.id;
  const myProducts = products.filter((p) => p.farmerId === farmerId);

  const startEdit = (product: Product) => {
    setEditingProductId(product.id);
    setEditPrice(product.pricePerUnit);
    setEditStock(product.availableQuantity);
  };

  const saveEdit = (productId: string) => {
    updateProduct(productId, {
      pricePerUnit: Number(editPrice),
      availableQuantity: Number(editStock)
    });
    setEditingProductId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Farmer Profile Hero Card */}
      <div className="relative overflow-hidden rounded-3xl bg-stone-900 text-white border border-stone-800 shadow-xl">
        {/* Banner image background with dark overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay"
          style={{ backgroundImage: `url(${currentUser.farmDetails?.bannerUrl || 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80'})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/90 to-transparent" />

        <div className="relative z-10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-emerald-500 shadow-md shrink-0"
            />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
                  {currentUser.name}
                </h2>
                <span className="bg-emerald-500/20 text-emerald-300 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1">
                  <Leaf className="w-3 h-3 text-emerald-400" />
                  {currentUser.farmDetails?.isCertifiedOrganic ? 'Certified Organic Farmer' : 'Verified Grower'}
                </span>
              </div>
              <p className="text-sm font-medium text-emerald-300">
                {currentUser.farmDetails?.farmName || 'Direct Agriculture Estate'}
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-stone-300 pt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-stone-400" /> {currentUser.location}
                </span>
                <span>•</span>
                <span>{currentUser.farmDetails?.acres || 15} Cultivated Acres</span>
                <span>•</span>
                <span className="text-amber-300 font-bold">★ {currentUser.farmDetails?.rating || 4.9} Rating</span>
              </div>
            </div>
          </div>

          {/* Quick CTA Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsProfitCalcOpen(true)}
              className="bg-stone-800 hover:bg-stone-700 text-stone-200 hover:text-white px-4 py-2.5 rounded-xl text-xs font-semibold border border-stone-700 transition flex items-center gap-1.5"
            >
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>Profit Calculator</span>
            </button>
            <button
              onClick={() => setIsListingModalOpen(true)}
              className="bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm shadow-lg shadow-emerald-500/30 transition flex items-center gap-2 active:scale-95"
            >
              <Camera className="w-4 h-4" />
              <span>Post Harvest Photo 📸</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-stone-200 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('listings')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
            activeTab === 'listings'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>My Live Harvest Listings ({myProducts.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
            activeTab === 'orders'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Customer Orders & Packing</span>
        </button>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
            activeTab === 'analytics'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Profit & Middleman Savings Analytics</span>
        </button>
      </div>

      {/* Tab 1: Live Harvest Listings */}
      {activeTab === 'listings' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-stone-900 font-display">
              Active Produce Visible to Customers
            </h3>
            <button
              onClick={() => setIsListingModalOpen(true)}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add New Harvest</span>
            </button>
          </div>

          {myProducts.length === 0 ? (
            <div className="bg-white rounded-3xl border border-stone-200 p-10 text-center space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center">
                <Camera className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-stone-800">No produce listed yet</h4>
              <p className="text-xs text-stone-500 max-w-md mx-auto">
                Snap or upload photos of your harvest right from the field. You set the direct price and eliminate middleman markups!
              </p>
              <button
                onClick={() => setIsListingModalOpen(true)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition"
              >
                Post Your First Harvest 📸
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {myProducts.map((product) => {
                const isEditing = editingProductId === product.id;
                const extraGain = product.pricePerUnit - product.middlemanFarmerPayout;

                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
                  >
                    <div>
                      {/* Product Image Header */}
                      <div className="relative aspect-video bg-stone-100">
                        <img
                          src={product.images[0]}
                          alt={product.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                          <span className="bg-stone-900/80 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-lg">
                            {product.grade}
                          </span>
                          {product.isOrganic && (
                            <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-lg flex items-center gap-1">
                              <Leaf className="w-2.5 h-2.5" /> Organic
                            </span>
                          )}
                        </div>
                        <div className="absolute bottom-2 right-2 bg-stone-900/80 backdrop-blur-md text-emerald-300 text-[11px] font-bold px-2 py-0.5 rounded-lg flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-emerald-400" />
                          +₹{extraGain > 0 ? extraGain : 0} extra/kg vs broker
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-4 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-bold text-stone-900 leading-snug">
                            {product.title}
                          </h4>
                          <span className="text-[10px] text-stone-400 uppercase font-semibold shrink-0">
                            {product.category}
                          </span>
                        </div>

                        <p className="text-xs text-stone-600 line-clamp-2">
                          {product.description}
                        </p>

                        <div className="flex items-center gap-2 text-xs text-stone-500">
                          <Calendar className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="truncate">{product.harvestDate}</span>
                        </div>

                        {/* Price & Stock info / Inline Edit */}
                        {isEditing ? (
                          <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="block text-[10px] font-bold text-stone-600 uppercase">Price (₹/{product.unit})</label>
                                <input
                                  type="number"
                                  value={editPrice}
                                  onChange={(e) => setEditPrice(Number(e.target.value))}
                                  className="w-full px-2 py-1 text-xs border rounded-lg font-bold"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold text-stone-600 uppercase">Stock ({product.unit})</label>
                                <input
                                  type="number"
                                  value={editStock}
                                  onChange={(e) => setEditStock(Number(e.target.value))}
                                  className="w-full px-2 py-1 text-xs border rounded-lg font-bold"
                                />
                              </div>
                            </div>
                            <div className="flex justify-end gap-2 pt-1">
                              <button
                                onClick={() => setEditingProductId(null)}
                                className="px-2 py-1 text-[11px] text-stone-600 hover:bg-stone-200 rounded"
                              >
                                Cancel
                              </button>
                              <button
                                onClick={() => saveEdit(product.id)}
                                className="px-3 py-1 text-[11px] bg-emerald-600 text-white rounded font-bold"
                              >
                                Save
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                            <div>
                              <p className="text-[10px] text-stone-400 font-semibold uppercase">Direct Price</p>
                              <p className="text-base font-extrabold text-stone-900 font-display">
                                ₹{product.pricePerUnit} <span className="text-xs text-stone-500 font-normal">/{product.unit}</span>
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-[10px] text-stone-400 font-semibold uppercase">Available</p>
                              <p className="text-sm font-bold text-emerald-800">
                                {product.availableQuantity} {product.unit}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Card Actions */}
                    <div className="p-4 pt-0 border-t border-stone-100 flex items-center justify-between gap-2 mt-2">
                      <button
                        onClick={() => setSelectedProductForDetail(product)}
                        className="text-xs font-semibold text-stone-600 hover:text-emerald-700"
                      >
                        Preview as Buyer
                      </button>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => startEdit(product)}
                          className="p-2 text-stone-500 hover:text-emerald-700 hover:bg-stone-100 rounded-lg transition"
                          title="Quick Edit Price & Stock"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteProduct(product.id)}
                          className="p-2 text-stone-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition"
                          title="Delete Listing"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Orders */}
      {activeTab === 'orders' && <FarmerOrders />}

      {/* Tab 3: Analytics */}
      {activeTab === 'analytics' && <FarmerAnalytics />}
    </div>
  );
};
