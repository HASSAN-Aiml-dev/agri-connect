import React from 'react';
import { 
  Package, 
  Clock, 
  MapPin, 
  Truck, 
  CheckCircle2, 
  Phone, 
  MessageSquare, 
  Sparkles,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { OrderStatus } from '../../types';

export const OrderTrackingView: React.FC = () => {
  const { orders, currentUser, setActiveChatFarmer, allFarmers, showNotification } = useApp();

  // Orders placed by this customer (or all orders if demo)
  const myOrders = orders.filter((o) => o.customerId === currentUser.id);

  const getStepProgress = (status: OrderStatus) => {
    switch (status) {
      case 'placed':
        return 1;
      case 'confirmed':
        return 2;
      case 'harvesting_packing':
        return 3;
      case 'out_for_delivery':
        return 4;
      case 'delivered':
        return 5;
      default:
        return 1;
    }
  };

  const steps = [
    { num: 1, title: 'Order Placed', desc: 'Sent directly to grower' },
    { num: 2, title: 'Confirmed', desc: 'Farmer confirmed plot' },
    { num: 3, title: 'Harvesting & Packing', desc: 'Fresh morning harvest' },
    { num: 4, title: 'Out for Delivery', desc: 'Direct farm van dispatch' },
    { num: 5, title: 'Delivered', desc: 'Fresh at your doorstep' }
  ];

  if (myOrders.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-stone-200 p-8 text-center space-y-3">
        <div className="w-14 h-14 rounded-full bg-stone-100 text-stone-400 mx-auto flex items-center justify-center">
          <Package className="w-7 h-7" />
        </div>
        <h4 className="text-base font-bold text-stone-800 font-display">No past orders yet</h4>
        <p className="text-xs text-stone-500 max-w-sm mx-auto">
          Explore fresh harvests from local farmers and order directly with zero middleman fees.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold font-display text-stone-900">
            My Direct Farm Orders ({myOrders.length})
          </h2>
          <p className="text-xs text-stone-500">
            Track your farm-to-table deliveries and chat with the farmers
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {myOrders.map((order) => {
          const currentStep = getStepProgress(order.status);
          const firstFarmerId = order.items[0]?.farmerId;
          const farmerObj = allFarmers.find((f) => f.id === firstFarmerId);

          return (
            <div
              key={order.id}
              className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden p-5 sm:p-6 space-y-6"
            >
              {/* Order Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold bg-stone-100 text-stone-800 px-2.5 py-1 rounded-lg">
                      #{order.id}
                    </span>
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full capitalize">
                      {order.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-400 mt-1">
                    Placed on {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-xs text-stone-500">Total Paid:</span>
                  <p className="text-lg font-extrabold text-stone-900 font-display">
                    ₹{order.totalAmount}
                  </p>
                  <span className="text-[11px] text-emerald-700 font-semibold">
                    Saved ₹{order.totalSavedVsMarket} vs retail
                  </span>
                </div>
              </div>

              {/* Step Timeline */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                  Live Farm Dispatch Timeline:
                </p>
                <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                  {steps.map((step) => {
                    const isCompleted = step.num <= currentStep;
                    const isCurrent = step.num === currentStep;

                    return (
                      <div key={step.num} className="flex flex-col items-center text-center">
                        <div
                          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold transition ${
                            isCompleted
                              ? 'bg-emerald-600 text-white shadow-sm'
                              : 'bg-stone-100 text-stone-400'
                          } ${isCurrent ? 'ring-4 ring-emerald-500/20' : ''}`}
                        >
                          {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : step.num}
                        </div>
                        <p className={`text-[10px] sm:text-xs font-bold mt-1.5 line-clamp-1 ${
                          isCompleted ? 'text-stone-900' : 'text-stone-400'
                        }`}>
                          {step.title}
                        </p>
                        <p className="text-[9px] sm:text-[10px] text-stone-400 hidden sm:block">
                          {step.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Items & Farmer Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {/* Harvest Items */}
                <div className="space-y-2">
                  <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">
                    Harvested Produce:
                  </p>
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-10 h-10 rounded-lg object-cover border border-stone-200 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-stone-800 truncate">{item.title}</p>
                        <p className="text-[11px] text-stone-500">
                          {item.quantity} {item.unit} • {item.farmName}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-stone-900">
                        ₹{item.pricePerUnit * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Farmer Contact & Delivery Info */}
                <div className="bg-stone-50 p-3.5 rounded-2xl border border-stone-100 text-xs space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-stone-700">Direct Farmer Support:</span>
                    {farmerObj && (
                      <button
                        onClick={() => setActiveChatFarmer(farmerObj)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold px-3 py-1 rounded-xl transition flex items-center gap-1 shadow-sm"
                      >
                        <MessageSquare className="w-3 h-3" />
                        <span>Chat {farmerObj.name}</span>
                      </button>
                    )}
                  </div>

                  <div className="flex items-start gap-2 text-stone-600">
                    <MapPin className="w-3.5 h-3.5 text-stone-400 mt-0.5 shrink-0" />
                    <span>Delivering to: <strong className="text-stone-800">{order.deliveryAddress}</strong></span>
                  </div>

                  <div className="flex items-center gap-2 text-stone-600">
                    <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Slot: <strong className="text-stone-800">{order.slot}</strong></span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
