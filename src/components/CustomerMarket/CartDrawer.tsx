import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Sparkles, 
  Truck, 
  Store, 
  ArrowRight, 
  ShieldCheck,
  Leaf
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CheckoutModal } from './CheckoutModal';

export const CartDrawer: React.FC = () => {
  const { 
    isCartOpen, 
    setIsCartOpen, 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    clearCart 
  } = useApp();

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [deliveryType, setDeliveryType] = useState<'home_delivery' | 'farm_pickup'>('home_delivery');

  if (!isCartOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.pricePerUnit * item.quantity, 0);
  const marketTotal = cart.reduce((sum, item) => sum + item.product.marketMiddlemanPrice * item.quantity, 0);
  const totalSavedVsMarket = Math.max(0, marketTotal - subtotal);
  const deliveryFee = deliveryType === 'farm_pickup' ? 0 : 35;
  const finalTotal = subtotal + deliveryFee;

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-screen max-w-md bg-[#F9F7F2] shadow-2xl flex flex-col justify-between border-l border-[#E5E2D9]"
            >
              {/* Drawer Header */}
              <div className="p-5 border-b border-[#E5E2D9] flex items-center justify-between bg-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#4A6741] flex items-center justify-center text-white">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#1B2A16] font-serif">Farm Harvest Basket</h2>
                    <p className="text-xs text-[#7C7A74]">{cart.length} direct farm items</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full hover:bg-[#F5F5F0] text-[#7C7A74] transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="overflow-y-auto p-5 space-y-4 flex-1">
                {cart.length === 0 ? (
                  <div className="text-center py-16 space-y-3">
                    <div className="w-16 h-16 rounded-full bg-[#F5F5F0] text-[#7C7A74] mx-auto flex items-center justify-center">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <p className="text-sm font-bold text-[#1B2A16] font-serif">Your basket is empty</p>
                    <p className="text-xs text-[#7C7A74] max-w-xs mx-auto">
                      Explore fresh produce harvested directly by local farmers with zero broker cuts!
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Impact Callout Banner */}
                    <div className="bg-white rounded-[24px] p-4 border border-[#E5E2D9] flex items-center gap-3 shadow-sm">
                      <Sparkles className="w-5 h-5 text-[#D4A373] shrink-0" />
                      <div className="text-xs text-[#2D332A] leading-tight">
                        You are saving <strong className="text-[#4A6741] font-bold">₹{totalSavedVsMarket}</strong> on this order while farmers get <strong className="text-[#4A6741] font-bold">100% fair payout</strong>!
                      </div>
                    </div>

                    {/* Delivery Option Toggle */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#1B2A16] uppercase tracking-wider">
                        Fulfillment Option:
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setDeliveryType('home_delivery')}
                          className={`p-3.5 rounded-[20px] border text-left text-xs transition flex flex-col justify-between cursor-pointer ${
                            deliveryType === 'home_delivery'
                              ? 'border-[#4A6741] bg-white font-bold text-[#1B2A16] ring-2 ring-[#4A6741]/20'
                              : 'border-[#E5E2D9] bg-[#F5F5F0] text-[#7C7A74] hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 mb-1">
                            <Truck className="w-4 h-4 text-[#4A6741]" />
                            <span>Home Delivery</span>
                          </div>
                          <span className="text-[11px] text-[#7C7A74] font-normal">Direct Farm Van (₹35)</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeliveryType('farm_pickup')}
                          className={`p-3.5 rounded-[20px] border text-left text-xs transition flex flex-col justify-between cursor-pointer ${
                            deliveryType === 'farm_pickup'
                              ? 'border-[#4A6741] bg-white font-bold text-[#1B2A16] ring-2 ring-[#4A6741]/20'
                              : 'border-[#E5E2D9] bg-[#F5F5F0] text-[#7C7A74] hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 mb-1">
                            <Store className="w-4 h-4 text-[#4A6741]" />
                            <span>Farm Gate Pickup</span>
                          </div>
                          <span className="text-[11px] text-[#4A6741] font-bold">FREE • Meet Farmer</span>
                        </button>
                      </div>
                    </div>

                    {/* Cart Items List */}
                    <div className="space-y-3 pt-2">
                      {cart.map((item) => (
                        <div
                          key={item.product.id}
                          className="flex items-center gap-3 bg-white p-3.5 rounded-[24px] border border-[#E5E2D9] shadow-sm"
                        >
                          <img
                            src={item.product.images[0]}
                            alt={item.product.title}
                            className="w-14 h-14 rounded-[16px] object-cover border border-[#E5E2D9] shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold text-[#1B2A16] font-serif truncate">
                              {item.product.title}
                            </h4>
                            <p className="text-[11px] text-[#7C7A74] truncate">
                              Grown by {item.product.farmerName}
                            </p>
                            <p className="text-xs font-bold text-[#4A6741] mt-0.5">
                              ₹{item.product.pricePerUnit * item.quantity}
                              <span className="text-[10px] text-[#7C7A74] font-normal ml-1">
                                (₹{item.product.pricePerUnit}/{item.product.unit})
                              </span>
                            </p>
                          </div>

                          {/* Stepper & Delete */}
                          <div className="flex flex-col items-end gap-1.5">
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="text-[#7C7A74] hover:text-red-700 p-0.5 transition cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            <div className="flex items-center bg-[#F5F5F0] rounded-full border border-[#E5E2D9] p-0.5">
                              <button
                                onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                                className="p-1 text-[#7C7A74] hover:text-[#1B2A16] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2 text-xs font-bold text-[#1B2A16]">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                                className="p-1 text-[#7C7A74] hover:text-[#1B2A16] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Drawer Footer Summary */}
              {cart.length > 0 && (
                <div className="p-5 border-t border-[#E5E2D9] bg-white space-y-3 shrink-0">
                  <div className="space-y-1.5 text-xs text-[#2D332A]">
                    <div className="flex justify-between">
                      <span>Harvest Subtotal (Direct to Growers)</span>
                      <span className="font-bold text-[#1B2A16]">₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Fulfillment & Transport</span>
                      <span className="font-bold text-[#1B2A16]">
                        {deliveryFee === 0 ? <span className="text-[#4A6741] font-bold">FREE</span> : `₹${deliveryFee}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-[#1B2A16] pt-2 border-t border-[#E5E2D9]">
                      <span>Total Amount</span>
                      <span className="text-base text-[#4A6741] font-serif">₹{finalTotal}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsCheckoutOpen(true)}
                    className="w-full bg-[#4A6741] hover:bg-[#3d5536] text-white font-bold py-3.5 px-4 rounded-full shadow-lg shadow-[#4A674120] text-sm transition flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
                  >
                    <span>Proceed to Direct Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </AnimatePresence>

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <CheckoutModal
          deliveryType={deliveryType}
          deliveryFee={deliveryFee}
          onClose={() => setIsCheckoutOpen(false)}
        />
      )}
    </>
  );
};
