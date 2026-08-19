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
      <div className="bg-white rounded-[32px] border border-[#E5E2D9] p-10 text-center space-y-3">
        <div className="w-16 h-16 rounded-full bg-[#F5F5F0] text-[#7C7A74] mx-auto flex items-center justify-center">
          <Package className="w-8 h-8" />
        </div>
        <h4 className="text-xl font-bold font-serif text-[#1B2A16]">No past orders yet</h4>
        <p className="text-xs text-[#7C7A74] max-w-sm mx-auto">
          Explore fresh harvests from local farmers and order directly with zero middleman fees.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-serif text-[#1B2A16]">
            My Direct Farm Orders ({myOrders.length})
          </h2>
          <p className="text-xs text-[#7C7A74]">
            Track your farm-to-table deliveries and chat with the growers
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
              className="bg-white rounded-[32px] border border-[#E5E2D9] shadow-sm overflow-hidden p-6 sm:p-7 space-y-6"
            >
              {/* Order Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E2D9]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold bg-[#F5F5F0] text-[#1B2A16] px-3 py-1 rounded-full border border-[#E5E2D9]">
                      #{order.id}
                    </span>
                    <span className="text-xs font-bold text-[#1B2A16] bg-[#4A6741]/20 px-3 py-0.5 rounded-full capitalize">
                      {order.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#7C7A74] mt-1">
                    Placed on {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-xs text-[#7C7A74]">Total Paid:</span>
                  <p className="text-xl font-bold text-[#1B2A16] font-serif">
                    ₹{order.totalAmount}
                  </p>
                  <span className="text-[11px] text-[#4A6741] font-semibold">
                    Saved ₹{order.totalSavedVsMarket} vs supermarket
                  </span>
                </div>
              </div>

              {/* Step Timeline */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#1B2A16] uppercase tracking-wider">
                  Live Farm Dispatch Timeline:
                </p>
                <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                  {steps.map((step) => {
                    const isCompleted = step.num <= currentStep;
                    const isCurrent = step.num === currentStep;

                    return (
                      <div key={step.num} className="flex flex-col items-center text-center">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition ${
                            isCompleted
                              ? 'bg-[#4A6741] text-white shadow-sm'
                              : 'bg-[#F5F5F0] text-[#7C7A74] border border-[#E5E2D9]'
                          } ${isCurrent ? 'ring-4 ring-[#4A6741]/20' : ''}`}
                        >
                          {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : step.num}
                        </div>
                        <p className={`text-[10px] sm:text-xs font-bold mt-1.5 line-clamp-1 ${
                          isCompleted ? 'text-[#1B2A16]' : 'text-[#7C7A74]'
                        }`}>
                          {step.title}
                        </p>
                        <p className="text-[9px] sm:text-[10px] text-[#7C7A74] hidden sm:block">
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
                  <p className="text-[11px] font-bold text-[#1B2A16] uppercase tracking-wider">
                    Harvested Produce:
                  </p>
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-[#F5F5F0] p-3 rounded-[20px] border border-[#E5E2D9]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-11 h-11 rounded-[14px] object-cover border border-[#E5E2D9] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-[#1B2A16] truncate">{item.title}</p>
                        <p className="text-[11px] text-[#7C7A74]">
                          {item.quantity} {item.unit} • {item.farmName}
                        </p>
                      </div>
                      <span className="text-xs font-serif font-bold text-[#1B2A16]">
                        ₹{item.pricePerUnit * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Farmer Contact & Delivery Info */}
                <div className="bg-[#F5F5F0] p-4 rounded-[24px] border border-[#E5E2D9] text-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#1B2A16]">Direct Farmer Support:</span>
                    {farmerObj && (
                      <button
                        onClick={() => setActiveChatFarmer(farmerObj)}
                        className="bg-[#4A6741] hover:bg-[#3d5536] text-white text-[11px] font-bold px-3.5 py-1.5 rounded-full transition flex items-center gap-1 shadow-sm cursor-pointer"
                      >
                        <MessageSquare className="w-3 h-3" />
                        <span>Chat {farmerObj.name}</span>
                      </button>
                    )}
                  </div>

                  <div className="flex items-start gap-2 text-[#2D332A]">
                    <MapPin className="w-4 h-4 text-[#D4A373] mt-0.5 shrink-0" />
                    <span>Delivering to: <strong className="text-[#1B2A16]">{order.deliveryAddress}</strong></span>
                  </div>

                  <div className="flex items-center gap-2 text-[#2D332A]">
                    <Clock className="w-4 h-4 text-[#4A6741] shrink-0" />
                    <span>Slot: <strong className="text-[#1B2A16]">{order.slot}</strong></span>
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
