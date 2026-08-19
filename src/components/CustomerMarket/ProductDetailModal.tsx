import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  MapPin, 
  Leaf, 
  Clock, 
  ShoppingBag, 
  Star, 
  CheckCircle2, 
  ShieldCheck, 
  MessageSquare, 
  TrendingDown, 
  Sparkles,
  Plus,
  Minus,
  Award,
  ChevronRight,
  Share2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ProductDetailModal: React.FC = () => {
  const { 
    selectedProductForDetail, 
    setSelectedProductForDetail, 
    addToCart, 
    allFarmers,
    reviews,
    addReview,
    setActiveChatFarmer,
    showNotification,
    currentUser
  } = useApp();

  const [quantity, setQuantity] = useState(1);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  if (!selectedProductForDetail) return null;

  const product = selectedProductForDetail;
  const farmer = allFarmers.find((f) => f.id === product.farmerId) || {
    id: product.farmerId,
    name: product.farmerName,
    email: '',
    phone: '',
    role: 'farmer' as const,
    avatar: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=300&q=80',
    location: product.location,
    farmDetails: {
      farmName: product.farmName,
      story: 'Dedicated sustainable farmer cultivating chemical-free produce with solar water management.',
      location: product.location,
      state: '',
      acres: 12,
      isCertifiedOrganic: product.isOrganic,
      rating: product.rating,
      totalSalesKg: 4000,
      reviewsCount: product.reviewsCount,
      avatarUrl: '',
      bannerUrl: '',
      phone: ''
    }
  };

  const productReviews = reviews.filter((r) => r.productId === product.id);
  const savingsVsSupermarket = Math.max(0, product.marketMiddlemanPrice - product.pricePerUnit);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    addReview(product.id, newRating, newComment.trim());
    setNewComment('');
    setShowReviewForm(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="bg-white rounded-[32px] shadow-2xl border border-[#E5E2D9] w-full max-w-4xl overflow-hidden my-6 max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-[#E5E2D9] flex items-center justify-between bg-[#F9F7F2] shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#1B2A16] bg-[#4A6741]/20 px-3 py-1 rounded-full uppercase tracking-wider">
                Direct Farm Origin
              </span>
              <span className="text-xs text-[#7C7A74] font-medium hidden sm:inline">
                Zero Middlemen • 100% Traceable
              </span>
            </div>
            <button
              onClick={() => setSelectedProductForDetail(null)}
              className="p-2 rounded-full hover:bg-[#E5E2D9]/60 text-[#7C7A74] hover:text-[#1B2A16] transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div className="overflow-y-auto p-6 sm:p-8 space-y-8 flex-1 bg-[#F9F7F2]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Image Gallery */}
              <div className="md:col-span-6 space-y-3">
                <div className="aspect-[4/3] rounded-[24px] overflow-hidden bg-[#F5F5F0] border border-[#E5E2D9] relative">
                  <img
                    src={product.images[selectedImageIdx] || product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  {product.isOrganic && (
                    <div className="absolute top-3 left-3 bg-[#4A6741] text-white text-xs font-bold px-3 py-1 rounded-full shadow flex items-center gap-1">
                      <Leaf className="w-3.5 h-3.5" /> 100% Organic Certified
                    </div>
                  )}
                </div>

                {product.images.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {product.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedImageIdx(idx)}
                        className={`w-16 h-16 rounded-[18px] overflow-hidden border-2 transition cursor-pointer ${
                          selectedImageIdx === idx ? 'border-[#4A6741] ring-2 ring-[#4A6741]/30' : 'border-[#E5E2D9] opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                {/* Direct Farm Price Breakdown Card */}
                <div className="bg-[#1B2A16] text-white p-5 rounded-[24px] border border-[#E5E2D9]/30 space-y-3">
                  <p className="text-xs font-bold text-[#D4A373] uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
                    Transparent Direct Price Distribution
                  </p>

                  <div className="space-y-2 text-xs">
                    <div>
                      <div className="flex justify-between font-semibold mb-1">
                        <span className="text-[#E5E2D9]">Farmer Direct Share (You pay grower)</span>
                        <span className="text-[#D4A373] font-bold font-mono">₹{product.pricePerUnit} (100%)</span>
                      </div>
                      <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                        <div className="bg-[#4A6741] h-full w-full rounded-full" />
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-[#E5E2D9]">
                      <span>Supermarket retail price was: <strong className="line-through text-white/70">₹{product.marketMiddlemanPrice}</strong></span>
                      <span className="text-[#D4A373] font-bold">You save ₹{savingsVsSupermarket}/{product.unit}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Info & Farmer Card */}
              <div className="md:col-span-6 space-y-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#7C7A74] mb-1">
                    <span className="uppercase font-semibold tracking-wider text-[#4A6741]">
                      {product.category}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#4A6741]" />
                      {product.harvestDate}
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B2A16] leading-tight">
                    {product.title}
                  </h1>
                </div>

                {/* Rating & Distance */}
                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-1.5 bg-[#F5F5F0] px-3 py-1 rounded-full border border-[#E5E2D9] text-[#1B2A16] font-bold">
                    <Star className="w-3.5 h-3.5 fill-[#D4A373] text-[#D4A373]" />
                    <span>{product.rating}</span>
                    <span className="text-[#7C7A74] font-normal">({product.reviewsCount} reviews)</span>
                  </div>
                  <span className="flex items-center gap-1 text-[#7C7A74]">
                    <MapPin className="w-3.5 h-3.5 text-[#D4A373]" /> {product.location}
                  </span>
                </div>

                {/* Price Display */}
                <div className="flex items-baseline gap-3 p-4 bg-white rounded-[24px] border border-[#E5E2D9]">
                  <div>
                    <span className="text-3xl font-bold text-[#1B2A16] font-serif">
                      ₹{product.pricePerUnit}
                    </span>
                    <span className="text-sm font-semibold text-[#7C7A74] ml-1">
                      /{product.unit}
                    </span>
                  </div>
                  <div className="text-xs text-[#7C7A74] line-through">
                    ₹{product.marketMiddlemanPrice}
                  </div>
                  <span className="bg-[#D4A373]/20 text-[#1B2A16] text-xs font-bold px-3 py-1 rounded-full border border-[#D4A373]/40">
                    Direct Farm Rate
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#2D332A] leading-relaxed">
                  {product.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {product.tags.map((tag) => (
                    <span key={tag} className="text-xs font-semibold bg-[#F5F5F0] text-[#1B2A16] px-3 py-1 rounded-full border border-[#E5E2D9]">
                      ✓ {tag}
                    </span>
                  ))}
                </div>

                {/* Farmer Profile Box */}
                <div className="bg-white p-4 rounded-[24px] border border-[#E5E2D9] space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={farmer.avatar}
                        alt={farmer.name}
                        className="w-12 h-12 rounded-full object-cover border border-[#E5E2D9]"
                      />
                      <div>
                        <p className="text-sm font-bold text-[#1B2A16]">{farmer.name}</p>
                        <p className="text-xs text-[#4A6741] font-medium">{product.farmName}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setActiveChatFarmer(farmer as any);
                        setSelectedProductForDetail(null);
                      }}
                      className="bg-[#F5F5F0] hover:bg-[#E5E2D9]/60 text-[#1B2A16] border border-[#E5E2D9] text-xs font-bold px-3.5 py-1.5 rounded-full transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#4A6741]" />
                      <span>Chat Farmer</span>
                    </button>
                  </div>
                  <p className="text-xs text-[#7C7A74] leading-relaxed italic">
                    "{farmer.farmDetails?.story}"
                  </p>
                </div>

                {/* Purchase Controls */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center bg-white rounded-full px-3 py-1.5 border border-[#E5E2D9]">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="text-[#7C7A74] hover:text-[#1B2A16] p-1 cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-4 text-sm font-bold text-[#1B2A16] min-w-[32px] text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity((q) => q + 1)}
                        className="text-[#7C7A74] hover:text-[#1B2A16] p-1 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        addToCart(product, quantity);
                        setSelectedProductForDetail(null);
                      }}
                      className="flex-1 bg-[#4A6741] hover:bg-[#3d5536] text-white font-bold py-3 px-6 rounded-full shadow-lg shadow-[#4A674120] text-sm transition flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add {quantity} {product.unit} to Basket (₹{product.pricePerUnit * quantity})</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Verified Customer Reviews Section */}
            <div className="pt-6 border-t border-[#E5E2D9] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold font-serif text-[#1B2A16]">
                    Direct Customer Reviews ({productReviews.length})
                  </h3>
                  <p className="text-xs text-[#7C7A74]">
                    Real feedback from families who received direct harvest from this farm
                  </p>
                </div>
                <button
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  className="text-xs font-bold text-[#4A6741] hover:underline cursor-pointer"
                >
                  {showReviewForm ? 'Cancel' : '+ Write a Review'}
                </button>
              </div>

              {/* Review submission form */}
              {showReviewForm && (
                <form onSubmit={handleReviewSubmit} className="bg-white p-5 rounded-[24px] border border-[#E5E2D9] space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#1B2A16]">Rating:</span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewRating(star)}
                          className="p-1 cursor-pointer"
                        >
                          <Star className={`w-5 h-5 ${star <= newRating ? 'fill-[#D4A373] text-[#D4A373]' : 'text-[#E5E2D9]'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    required
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Share how fresh the produce tasted and the farmer's packaging..."
                    className="w-full px-4 py-2 rounded-2xl border border-[#E5E2D9] text-xs bg-[#F5F5F0] focus:outline-none focus:border-[#4A6741]"
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="bg-[#4A6741] text-white font-bold text-xs px-5 py-2 rounded-full cursor-pointer shadow-sm"
                    >
                      Submit Verified Review
                    </button>
                  </div>
                </form>
              )}

              {/* Reviews List */}
              <div className="space-y-3">
                {productReviews.map((rev) => (
                  <div key={rev.id} className="p-4 bg-white rounded-[24px] border border-[#E5E2D9] space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#1B2A16]">{rev.customerName}</span>
                        {rev.verifiedPurchase && (
                          <span className="text-[10px] bg-[#4A6741]/15 text-[#1B2A16] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
                            <CheckCircle2 className="w-3 h-3 text-[#4A6741]" /> Verified Farm Buyer
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-[#7C7A74]">{rev.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-[#D4A373] text-[#D4A373]" />
                      ))}
                    </div>
                    <p className="text-xs text-[#2D332A] leading-relaxed">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
