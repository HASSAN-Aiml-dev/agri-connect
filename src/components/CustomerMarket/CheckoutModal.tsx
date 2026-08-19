import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  X, 
  MapPin, 
  Clock, 
  CreditCard, 
  CheckCircle2, 
  Sparkles, 
  Truck, 
  ShieldCheck, 
  ArrowRight,
  Phone,
  Banknote
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface CheckoutModalProps {
  deliveryType: 'home_delivery' | 'farm_pickup';
  deliveryFee: number;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ deliveryType, deliveryFee, onClose }) => {
  const { 
    currentUser, 
    cart, 
    placeOrder, 
    setIsCartOpen, 
    showNotification 
  } = useApp();

  const [address, setAddress] = useState(
    deliveryType === 'farm_pickup'
      ? 'Farm Gate Dispatch Hub, Nashik Valley Plot 14'
      : `${currentUser.location || 'Flat 402, Sea Green Apartments, Bandra West, Mumbai 400050'}`
  );
  const [slot, setSlot] = useState('Tomorrow Morning (7:00 AM - 10:00 AM Fresh)');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'cod' | 'card'>('upi');
  const [notes, setNotes] = useState('');
  const [placedOrderSuccess, setPlacedOrderSuccess] = useState<any>(null);

  const subtotal = cart.reduce((sum, item) => sum + item.product.pricePerUnit * item.quantity, 0);
  const marketTotal = cart.reduce((sum, item) => sum + item.product.marketMiddlemanPrice * item.quantity, 0);
  const totalSavedVsMarket = Math.max(0, marketTotal - subtotal);
  const finalTotal = subtotal + deliveryFee;

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();

    const order = placeOrder({
      address: address.trim(),
      deliveryType,
      slot,
      paymentMethod,
      notes: notes.trim()
    });

    // Fire celebratory confetti for supporting farmers directly
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      /* ignore */
    }

    setPlacedOrderSuccess(order);
    showNotification(`🌾 Order #${order.id} placed! Farmers notified to begin harvesting.`);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-xl overflow-hidden my-6"
        >
          {placedOrderSuccess ? (
            /* Order Placed Success View */
            <div className="p-6 sm:p-8 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                  Harvest Order Confirmed
                </span>
                <h2 className="text-2xl font-bold font-display text-stone-900 mt-2">
                  Thank You for Supporting Direct Farmers!
                </h2>
                <p className="text-xs text-stone-500 mt-1">
                  Order ID: <strong className="text-stone-900">#{placedOrderSuccess.id}</strong>
                </p>
              </div>

              <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 text-left space-y-2 text-xs">
                <div className="flex justify-between font-bold text-emerald-950">
                  <span>Farmer Direct Earnings Paid:</span>
                  <span>₹{placedOrderSuccess.subtotal}</span>
                </div>
                <div className="flex justify-between text-emerald-800">
                  <span>Your Savings vs Supermarket:</span>
                  <span>₹{placedOrderSuccess.totalSavedVsMarket}</span>
                </div>
                <div className="pt-2 border-t border-emerald-200 text-[11px] text-emerald-700">
                  🌾 Your farmer has received the notification and will pick your produce at sunrise for maximum crispness.
                </div>
              </div>

              <button
                onClick={() => {
                  onClose();
                  setIsCartOpen(false);
                }}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-2xl shadow-lg transition"
              >
                Track Order & View Live Harvest Status
              </button>
            </div>
          ) : (
            /* Checkout Form */
            <form onSubmit={handleConfirmOrder} className="flex flex-col">
              <div className="bg-gradient-to-r from-emerald-900 to-stone-900 text-white p-5 sm:p-6 relative">
                <button
                  type="button"
                  onClick={onClose}
                  className="absolute right-4 top-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-stone-200 transition"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-1.5 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Direct Farm Checkout</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold font-display">Confirm Fresh Harvest Order</h2>
                <p className="text-xs text-stone-300 mt-0.5">
                  100% of the produce value goes straight to the grower.
                </p>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {/* Delivery Address */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    {deliveryType === 'farm_pickup' ? 'Farm Dispatch Location' : 'Delivery Address'} *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs font-medium focus:outline-none focus:border-emerald-500"
                    placeholder="Enter full flat, street, landmark and pincode"
                  />
                </div>

                {/* Delivery Slot */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Harvest Delivery Slot *
                  </label>
                  <select
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs font-medium bg-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Tomorrow Morning (7:00 AM - 10:00 AM Fresh)">
                      🌅 Tomorrow Morning (7:00 AM - 10:00 AM) - Fresh Sunrise Pick
                    </option>
                    <option value="Tomorrow Evening (4:00 PM - 7:00 PM)">
                      🌇 Tomorrow Evening (4:00 PM - 7:00 PM) - Evening Dispatch
                    </option>
                    <option value="Same-Day Farm Gate Pickup (Ready in 2 hours)">
                      🚜 Same-Day Farm Gate Pickup (Ready in 2 hours)
                    </option>
                  </select>
                </div>

                {/* Payment Method */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Payment Method
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'upi', label: 'UPI / QR', icon: Sparkles },
                      { id: 'cod', label: 'Pay on Delivery', icon: Banknote },
                      { id: 'card', label: 'Debit/Credit', icon: CreditCard }
                    ].map((method) => {
                      const Icon = method.icon;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setPaymentMethod(method.id as any)}
                          className={`p-3 rounded-xl border text-center text-xs transition flex flex-col items-center gap-1.5 ${
                            paymentMethod === method.id
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                              : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                          }`}
                        >
                          <Icon className="w-4 h-4 text-emerald-600" />
                          <span>{method.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Notes for farmer */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Custom Harvest Note to Farmer (Optional)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Please pick slightly green mangoes for pickle, leave at gate"
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-medium focus:outline-none focus:border-emerald-500"
                  />
                </div>

                {/* Total Summary */}
                <div className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200 space-y-1.5 text-xs">
                  <div className="flex justify-between text-stone-600">
                    <span>Direct Produce Value:</span>
                    <span className="font-bold text-stone-900">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Fulfillment:</span>
                    <span className="font-bold text-stone-900">
                      {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-extrabold text-stone-900 pt-1.5 border-t border-stone-200">
                    <span>Total Payable:</span>
                    <span className="text-base text-emerald-800 font-display">₹{finalTotal}</span>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="p-5 bg-stone-50 border-t border-stone-200 flex items-center justify-between">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs font-semibold text-stone-600 hover:text-stone-900"
                >
                  Back to Basket
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-2.5 rounded-xl shadow-md transition flex items-center gap-2 text-xs sm:text-sm"
                >
                  <span>Place Direct Order (₹{finalTotal})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
