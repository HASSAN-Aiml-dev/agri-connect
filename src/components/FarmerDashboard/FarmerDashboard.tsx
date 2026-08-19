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
  Layers,
  Plus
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
      <div className="relative overflow-hidden rounded-[32px] bg-[#1B2A16] text-white border border-[#E5E2D9]/30 shadow-xl shadow-[#1B2A1615]">
        {/* Banner image background with natural dark overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay"
          style={{ backgroundImage: `url(${currentUser.farmDetails?.bannerUrl || 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80'})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B2A16] via-[#1B2A16]/90 to-transparent" />

        <div className="relative z-10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-[#D4A373] shadow-md shrink-0"
            />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                  {currentUser.name}
                </h2>
                <span className="bg-[#4A6741] text-[#F5F5F0] text-xs font-semibold px-3 py-0.5 rounded-full flex items-center gap-1 border border-white/10">
                  <Leaf className="w-3 h-3 text-[#D4A373]" />
                  {currentUser.farmDetails?.isCertifiedOrganic ? 'Certified Organic Farmer' : 'Verified Direct Grower'}
                </span>
              </div>
              <p className="text-sm font-medium text-[#D4A373]">
                {currentUser.farmDetails?.farmName || 'Direct Agriculture Estate'}
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#E5E2D9] pt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#D4A373]" /> {currentUser.location}
                </span>
                <span>•</span>
                <span>{currentUser.farmDetails?.acres || 15} Cultivated Acres</span>
                <span>•</span>
                <span className="text-[#D4A373] font-bold">★ {currentUser.farmDetails?.rating || 4.9} Farm Rating</span>
              </div>
            </div>
          </div>

          {/* Quick CTA Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsProfitCalcOpen(true)}
              className="bg-white/10 hover:bg-white/20 text-[#E5E2D9] hover:text-white px-5 py-2.5 rounded-full text-xs font-bold border border-white/20 transition flex items-center gap-1.5 cursor-pointer"
            >
              <TrendingUp className="w-4 h-4 text-[#D4A373]" />
              <span>Profit Matrix</span>
            </button>
            <button
              onClick={() => setIsListingModalOpen(true)}
              className="bg-[#4A6741] hover:bg-[#3d5536] text-white font-bold px-6 py-2.5 rounded-full text-xs sm:text-sm shadow-lg shadow-[#4A674120] transition flex items-center gap-2 active:scale-95 cursor-pointer"
            >
              <Camera className="w-4 h-4 text-[#D4A373]" />
              <span>Post New Harvest</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E5E2D9] pb-3 overflow-x-auto">
        <button
          onClick={() => setActiveTab('listings')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition whitespace-nowrap cursor-pointer ${
            activeTab === 'listings'
              ? 'bg-[#4A6741] text-white shadow-md shadow-[#4A674120]'
              : 'bg-white text-[#7C7A74] hover:text-[#1B2A16] border border-[#E5E2D9] hover:bg-[#F5F5F0]'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Active Harvest Listings ({myProducts.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition whitespace-nowrap cursor-pointer ${
            activeTab === 'orders'
              ? 'bg-[#4A6741] text-white shadow-md shadow-[#4A674120]'
              : 'bg-white text-[#7C7A74] hover:text-[#1B2A16] border border-[#E5E2D9] hover:bg-[#F5F5F0]'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Customer Orders & Dispatch</span>
        </button>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition whitespace-nowrap cursor-pointer ${
            activeTab === 'analytics'
              ? 'bg-[#4A6741] text-white shadow-md shadow-[#4A674120]'
              : 'bg-white text-[#7C7A74] hover:text-[#1B2A16] border border-[#E5E2D9] hover:bg-[#F5F5F0]'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Profit & Middleman Savings Analytics</span>
        </button>
      </div>

      {/* Tab 1: Live Harvest Listings */}
      {activeTab === 'listings' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-serif font-bold text-[#1B2A16]">
              Your Active Produce
            </h3>
            <button
              onClick={() => setIsListingModalOpen(true)}
              className="bg-[#4A6741] text-white px-5 py-2.5 rounded-full font-bold flex items-center gap-2 hover:bg-[#3d5536] transition-all shadow-lg shadow-[#4A674120] text-xs sm:text-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Post New Product</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Active Products List */}
            {myProducts.map((product) => {
              const isEditing = editingProductId === product.id;
              const extraGain = product.pricePerUnit - product.middlemanFarmerPayout;

              return (
                <div
                  key={product.id}
                  className="bg-white p-5 rounded-[32px] border border-[#E5E2D9] shadow-sm hover:shadow-md transition flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Top image & badges */}
                    <div className="relative aspect-[4/3] bg-[#F5F5F0] rounded-[24px] overflow-hidden border border-[#E5E2D9]/60">
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span className="bg-[#1B2A16]/85 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                          {product.grade}
                        </span>
                        {product.isOrganic && (
                          <span className="bg-[#4A6741] text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                            <Leaf className="w-2.5 h-2.5" /> Organic
                          </span>
                        )}
                      </div>
                      <div className="absolute bottom-3 right-3 bg-[#1B2A16]/85 backdrop-blur-md text-[#D4A373] text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#D4A373]" />
                        +₹{extraGain > 0 ? extraGain : 0} direct profit/{product.unit}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-lg font-bold font-serif text-[#1B2A16]">
                          {product.title}
                        </h4>
                        <span className="text-[#4A6741] font-bold text-sm">
                          ₹{product.pricePerUnit}/{product.unit}
                        </span>
                      </div>

                      <p className="text-xs text-[#7C7A74] line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>

                      <div className="flex items-center gap-2 text-xs text-[#7C7A74]">
                        <Calendar className="w-3.5 h-3.5 text-[#4A6741] shrink-0" />
                        <span>{product.harvestDate}</span>
                      </div>

                      {/* Inline Edit Form if active */}
                      {isEditing ? (
                        <div className="p-3.5 bg-[#F5F5F0] rounded-[20px] border border-[#E5E2D9] space-y-2">
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-[10px] font-bold text-[#7C7A74] uppercase">Price (₹/{product.unit})</label>
                              <input
                                type="number"
                                value={editPrice}
                                onChange={(e) => setEditPrice(Number(e.target.value))}
                                className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#E5E2D9] rounded-xl font-bold text-[#1B2A16]"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-bold text-[#7C7A74] uppercase">Stock ({product.unit})</label>
                              <input
                                type="number"
                                value={editStock}
                                onChange={(e) => setEditStock(Number(e.target.value))}
                                className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#E5E2D9] rounded-xl font-bold text-[#1B2A16]"
                              />
                            </div>
                          </div>
                          <div className="flex justify-end gap-2 pt-1">
                            <button
                              onClick={() => setEditingProductId(null)}
                              className="px-3 py-1 text-xs text-[#7C7A74] hover:bg-[#E5E2D9] rounded-full"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => saveEdit(product.id)}
                              className="px-3.5 py-1 text-xs bg-[#4A6741] text-white rounded-full font-bold"
                            >
                              Save Changes
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="mt-4 flex items-center justify-between pt-2">
                          <span className="text-xs px-3 py-1 bg-[#F5F5F0] rounded-full text-[#7C7A74] font-medium border border-[#E5E2D9]">
                            In Stock: {product.availableQuantity} {product.unit}
                          </span>
                          <button
                            onClick={() => startEdit(product)}
                            className="text-xs font-bold text-[#D4A373] hover:text-[#b88656] cursor-pointer"
                          >
                            Edit Listing
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="pt-3 border-t border-[#E5E2D9] flex items-center justify-between gap-2 mt-4">
                    <button
                      onClick={() => setSelectedProductForDetail(product)}
                      className="text-xs font-semibold text-[#4A6741] hover:underline cursor-pointer"
                    >
                      Buyer Preview
                    </button>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => deleteProduct(product.id)}
                        className="p-1.5 text-[#7C7A74] hover:text-red-700 hover:bg-red-50 rounded-full transition cursor-pointer"
                        title="Delete Listing"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Natural Tones "Add Another Product" card */}
            <div
              onClick={() => setIsListingModalOpen(true)}
              className="bg-[#F5F5F0] border-2 border-dashed border-[#E5E2D9] p-8 rounded-[32px] flex flex-col items-center justify-center text-center text-[#7C7A74] cursor-pointer hover:bg-white hover:border-[#4A6741] transition-all min-h-[300px] space-y-3 group"
            >
              <div className="w-14 h-14 rounded-full bg-[#E5E2D9] group-hover:bg-[#4A6741] group-hover:text-white flex items-center justify-center mb-1 text-[#1B2A16] transition-colors">
                <Camera className="w-6 h-6" />
              </div>
              <div>
                <p className="font-serif font-bold text-base text-[#1B2A16]">Add Another Product</p>
                <p className="text-xs text-[#7C7A74] mt-0.5">Upload a photo and set direct price</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Orders */}
      {activeTab === 'orders' && <FarmerOrders />}

      {/* Tab 3: Analytics */}
      {activeTab === 'analytics' && <FarmerAnalytics />}
    </div>
  );
};
