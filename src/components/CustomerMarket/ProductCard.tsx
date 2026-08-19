import React from 'react';
import { 
  Leaf, 
  MapPin, 
  Clock, 
  Plus, 
  ShoppingBag, 
  Star, 
  Sparkles, 
  ShieldCheck,
  Check
} from 'lucide-react';
import { Product } from '../../types';
import { useApp } from '../../context/AppContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, setSelectedProductForDetail, cart } = useApp();

  const inCart = cart.find((i) => i.product.id === product.id);
  const savingsVsRetail = Math.max(0, product.marketMiddlemanPrice - product.pricePerUnit);

  return (
    <div className="bg-white p-4 sm:p-5 rounded-[32px] border border-[#E5E2D9] flex flex-col justify-between shadow-sm hover:shadow-md transition-all group">
      <div className="space-y-3.5">
        {/* Image Container with Badges */}
        <div
          onClick={() => setSelectedProductForDetail(product)}
          className="relative aspect-[4/3] bg-[#F5F5F0] rounded-[24px] overflow-hidden border border-[#E5E2D9]/60 cursor-pointer"
        >
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />

          {/* Top badging */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {product.isOrganic && (
              <span className="bg-[#4A6741] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1">
                <Leaf className="w-2.5 h-2.5" /> Organic
              </span>
            )}
            <span className="bg-[#1B2A16]/85 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
              {product.grade.split(' ')[0]}
            </span>
          </div>

          {/* Savings vs Supermarket broker markup */}
          {savingsVsRetail > 0 && (
            <div className="absolute bottom-2.5 right-2.5 bg-[#1B2A16]/85 backdrop-blur-md text-[#D4A373] text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#D4A373]" />
              Save ₹{savingsVsRetail}/{product.unit}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="space-y-1.5">
          {/* Farm Name & Distance */}
          <div className="flex items-center justify-between text-[11px] text-[#7C7A74]">
            <span className="font-semibold text-[#4A6741] truncate max-w-[140px]">
              {product.farmName}
            </span>
            <span className="flex items-center gap-0.5 shrink-0">
              <MapPin className="w-3 h-3 text-[#D4A373]" /> {product.distanceKm} km away
            </span>
          </div>

          {/* Title */}
          <h3
            onClick={() => setSelectedProductForDetail(product)}
            className="text-base font-bold font-serif text-[#1B2A16] group-hover:text-[#4A6741] transition line-clamp-1 cursor-pointer"
          >
            {product.title}
          </h3>

          {/* Harvest Timing */}
          <div className="flex items-center gap-1 text-[11px] text-[#7C7A74]">
            <Clock className="w-3 h-3 text-[#4A6741] shrink-0" />
            <span className="truncate">{product.harvestDate}</span>
          </div>

          {/* Farmer & Rating */}
          <div className="flex items-center justify-between pt-1 text-xs">
            <span className="text-xs text-[#7C7A74]">
              Grown by <strong className="text-[#1B2A16]">{product.farmerName}</strong>
            </span>
            <div className="flex items-center gap-1 text-[#1B2A16] font-bold text-xs">
              <Star className="w-3 h-3 fill-[#D4A373] text-[#D4A373]" />
              <span>{product.rating}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Price & Purchase Footer */}
      <div className="pt-3 mt-3 border-t border-[#E5E2D9] flex items-center justify-between gap-2">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-bold font-serif text-[#1B2A16]">
              ₹{product.pricePerUnit}
            </span>
            <span className="text-xs text-[#7C7A74] font-medium">
              /{product.unit}
            </span>
          </div>
          <div className="text-[10px] text-[#7C7A74] line-through">
            ₹{product.marketMiddlemanPrice}
          </div>
        </div>

        <button
          onClick={() => addToCart(product, 1)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition shadow-sm cursor-pointer ${
            inCart
              ? 'bg-[#1B2A16] text-[#D4A373]'
              : 'bg-[#4A6741] hover:bg-[#3d5536] text-white shadow-[#4A674120]'
          }`}
        >
          {inCart ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>In Basket ({inCart.quantity})</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
