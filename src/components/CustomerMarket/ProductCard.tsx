import React, { useState } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Leaf, 
  Clock, 
  ShoppingBag, 
  Check, 
  Plus, 
  Minus, 
  Star,
  ShieldCheck,
  TrendingDown
} from 'lucide-react';
import { Product } from '../../types';
import { useApp } from '../../context/AppContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { 
    addToCart, 
    cart, 
    updateCartQuantity, 
    setSelectedProductForDetail,
    currentUser 
  } = useApp();

  const [quantity, setQuantity] = useState(1);

  const cartItem = cart.find((item) => item.product.id === product.id);
  const isInCart = Boolean(cartItem);

  const savingsVsSupermarket = Math.max(0, product.marketMiddlemanPrice - product.pricePerUnit);
  const savingsPercent = product.marketMiddlemanPrice > 0 
    ? Math.round((savingsVsSupermarket / product.marketMiddlemanPrice) * 100) 
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, quantity);
  };

  return (
    <div
      onClick={() => setSelectedProductForDetail(product)}
      className="group bg-white rounded-2xl sm:rounded-3xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-emerald-400 transition-all duration-300 flex flex-col justify-between cursor-pointer"
    >
      <div>
        {/* Photo Container */}
        <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Top Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 z-10">
            {product.isOrganic && (
              <span className="bg-emerald-700/90 backdrop-blur-md text-white text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                <Leaf className="w-3 h-3 text-emerald-300" />
                Organic
              </span>
            )}
            <span className="bg-stone-900/80 backdrop-blur-md text-stone-200 text-[10px] font-semibold px-2 py-1 rounded-full">
              {product.grade}
            </span>
          </div>

          {/* Supermarket Savings Tag */}
          {savingsPercent > 0 && (
            <div className="absolute top-3 right-3 bg-amber-500 text-stone-950 font-extrabold text-[11px] px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
              <TrendingDown className="w-3 h-3" />
              Save {savingsPercent}% vs Retail
            </div>
          )}

          {/* Harvest Timing Pill */}
          <div className="absolute bottom-3 left-3 bg-stone-900/85 backdrop-blur-md text-emerald-300 text-[11px] font-semibold px-2.5 py-1 rounded-xl flex items-center gap-1.5 shadow">
            <Clock className="w-3.5 h-3.5 text-emerald-400" />
            <span className="truncate">{product.harvestDate}</span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-5 space-y-3">
          {/* Farm Origin & Distance */}
          <div className="flex items-center justify-between text-xs text-stone-500">
            <div className="flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="font-semibold text-stone-700 truncate">{product.farmName}</span>
            </div>
            <span className="shrink-0 text-[11px] font-medium text-stone-400">
              {product.distanceKm} km away
            </span>
          </div>

          {/* Title & Description */}
          <div>
            <h3 className="font-bold text-stone-900 text-base sm:text-lg group-hover:text-emerald-800 transition line-clamp-1">
              {product.title}
            </h3>
            <p className="text-xs text-stone-500 line-clamp-2 mt-0.5 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Farmer & Rating */}
          <div className="flex items-center justify-between text-xs pt-1 border-t border-stone-100">
            <span className="text-stone-600">
              Grown by <strong className="text-stone-800">{product.farmerName}</strong>
            </span>
            <div className="flex items-center gap-1 text-amber-600 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
              <span className="text-stone-400 font-normal">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Price Matrix Comparison Pill */}
          <div className="bg-stone-50 rounded-xl p-2.5 border border-stone-200/80 space-y-1">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-xl sm:text-2xl font-extrabold text-stone-900 font-display">
                  ₹{product.pricePerUnit}
                </span>
                <span className="text-xs font-semibold text-stone-500 ml-1">
                  /{product.unit}
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs text-stone-400 line-through">
                  ₹{product.marketMiddlemanPrice}
                </span>
                <span className="text-[10px] text-stone-500 block">supermarket rate</span>
              </div>
            </div>

            <div className="text-[10px] text-emerald-800 font-bold flex items-center justify-between pt-1 border-t border-stone-200">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-600" /> Farmer receives 100%
              </span>
              <span>Save ₹{savingsVsSupermarket}/{product.unit}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="p-4 sm:p-5 pt-0">
        {isInCart ? (
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="flex items-center justify-between bg-emerald-50 border border-emerald-300 rounded-xl p-1"
          >
            <button
              onClick={() => updateCartQuantity(product.id, cartItem!.quantity - 1)}
              className="w-8 h-8 rounded-lg bg-white text-emerald-800 flex items-center justify-center font-bold shadow-sm hover:bg-stone-100 transition"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-bold text-emerald-950">
              {cartItem!.quantity} {product.unit} in basket
            </span>
            <button
              onClick={() => updateCartQuantity(product.id, cartItem!.quantity + 1)}
              className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold shadow-sm hover:bg-emerald-700 transition"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            {/* Quantity Selector */}
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="flex items-center bg-stone-100 rounded-xl px-2 py-1.5 border border-stone-200"
            >
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="text-stone-500 hover:text-stone-900 p-0.5"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="px-2 text-xs font-bold text-stone-800 min-w-[20px] text-center">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="text-stone-500 hover:text-stone-900 p-0.5"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-3 rounded-xl text-xs sm:text-sm shadow-sm transition active:scale-95 flex items-center justify-center gap-1.5"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add Direct</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
