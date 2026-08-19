import React from 'react';
import { 
  Package, 
  Clock, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  Truck, 
  ArrowRight, 
  Sparkles,
  User,
  ShoppingBag
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { OrderStatus } from '../../types';

export const FarmerOrders: React.FC = () => {
  const { orders, currentUser, updateOrderStatus, showNotification } = useApp();

  const farmerId = currentUser.id;

  // Filter orders containing products from this farmer
  const farmerOrders = orders.filter((order) =>
    order.items.some((item) => item.farmerId === farmerId)
  );

  const handleNextStatus = (orderId: string, currentStatus: OrderStatus) => {
    let nextStatus: OrderStatus = 'placed';
    if (currentStatus === 'placed') nextStatus = 'confirmed';
    else if (currentStatus === 'confirmed') nextStatus = 'harvesting_packing';
    else if (currentStatus === 'harvesting_packing') nextStatus = 'out_for_delivery';
    else if (currentStatus === 'out_for_delivery') nextStatus = 'delivered';

    updateOrderStatus(orderId, nextStatus);
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'placed':
        return <span className="bg-[#D4A373]/20 text-[#1B2A16] border border-[#D4A373]/50 text-xs font-bold px-3 py-1 rounded-full">New Order Received</span>;
      case 'confirmed':
        return <span className="bg-[#4A6741]/20 text-[#1B2A16] border border-[#4A6741]/40 text-xs font-bold px-3 py-1 rounded-full">Confirmed by Farm</span>;
      case 'harvesting_packing':
        return <span className="bg-[#D4A373]/30 text-[#1B2A16] border border-[#D4A373] text-xs font-bold px-3 py-1 rounded-full">Harvesting & Packing</span>;
      case 'out_for_delivery':
        return <span className="bg-[#4A6741] text-white text-xs font-bold px-3 py-1 rounded-full">Out for Direct Delivery</span>;
      case 'delivered':
        return <span className="bg-[#1B2A16] text-[#F5F5F0] text-xs font-bold px-3 py-1 rounded-full">Delivered Fresh</span>;
    }
  };

  if (farmerOrders.length === 0) {
    return (
      <div className="bg-white rounded-[32px] border border-[#E5E2D9] p-10 text-center space-y-3">
        <div className="w-16 h-16 rounded-full bg-[#F5F5F0] text-[#7C7A74] mx-auto flex items-center justify-center">
          <Package className="w-8 h-8" />
        </div>
        <h4 className="text-xl font-bold font-serif text-[#1B2A16]">No customer orders yet</h4>
        <p className="text-xs text-[#7C7A74] max-w-sm mx-auto">
          As soon as customers in your region order your fresh produce, you will receive real-time harvest alerts here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-serif font-bold text-[#1B2A16]">
            Customer Direct Orders ({farmerOrders.length})
          </h3>
          <p className="text-xs text-[#7C7A74]">
            Pack fresh and update delivery status directly for buyers
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {farmerOrders.map((order) => {
          const myItems = order.items.filter((item) => item.farmerId === farmerId);
          const orderFarmerSubtotal = myItems.reduce(
            (sum, item) => sum + item.pricePerUnit * item.quantity,
            0
          );

          return (
            <div
              key={order.id}
              className="bg-white rounded-[32px] border border-[#E5E2D9] shadow-sm overflow-hidden p-6 space-y-5"
            >
              {/* Order Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E2D9]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F5F5F0] flex items-center justify-center text-[#1B2A16] font-bold text-xs border border-[#E5E2D9]">
                    {order.customerName.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#1B2A16] text-sm">
                        {order.customerName}
                      </span>
                      <span className="text-xs font-mono text-[#7C7A74]">
                        #{order.id}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#7C7A74]">
                      Placed on {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {getStatusBadge(order.status)}
                  <div className="text-right">
                    <span className="text-[10px] text-[#7C7A74] uppercase font-bold block">
                      Your Earnings
                    </span>
                    <span className="text-base font-serif font-bold text-[#4A6741]">
                      ₹{orderFarmerSubtotal}
                    </span>
                  </div>
                </div>
              </div>

              {/* Items in this order */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-[11px] font-bold text-[#1B2A16] uppercase tracking-wider">
                    Requested Harvest Items:
                  </p>
                  <div className="space-y-2">
                    {myItems.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 bg-[#F5F5F0] p-2.5 rounded-[20px] border border-[#E5E2D9]"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-12 h-12 rounded-[14px] object-cover border border-[#E5E2D9] shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-[#1B2A16] truncate">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-[#7C7A74]">
                            Qty: <strong className="text-[#1B2A16]">{item.quantity} {item.unit}</strong> • Rate: ₹{item.pricePerUnit}/{item.unit}
                          </p>
                        </div>
                        <span className="text-xs font-serif font-bold text-[#1B2A16] pr-2">
                          ₹{item.pricePerUnit * item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Delivery details & status controls */}
                <div className="bg-[#F5F5F0] p-4 rounded-[24px] border border-[#E5E2D9] text-xs space-y-3 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-start gap-2 text-[#2D332A]">
                      <MapPin className="w-4 h-4 text-[#D4A373] mt-0.5 shrink-0" />
                      <span className="leading-snug">
                        <strong>Dispatch to:</strong> {order.deliveryAddress}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[#2D332A]">
                      <Clock className="w-4 h-4 text-[#4A6741] shrink-0" />
                      <span><strong>Requested Slot:</strong> {order.slot}</span>
                    </div>
                    {order.notes && (
                      <div className="text-[11px] text-[#7C7A74] bg-white p-2.5 rounded-xl border border-[#E5E2D9] italic">
                        "Note: {order.notes}"
                      </div>
                    )}
                  </div>

                  {/* Status Progress Button */}
                  <div className="pt-2 border-t border-[#E5E2D9] flex items-center justify-between gap-2">
                    <a
                      href={`tel:${order.customerPhone}`}
                      onClick={(e) => {
                        e.preventDefault();
                        showNotification(`Dialing buyer at ${order.customerPhone}`);
                      }}
                      className="p-2 rounded-full bg-white hover:bg-[#E5E2D9] text-[#2D332A] border border-[#E5E2D9] transition flex items-center gap-1 font-semibold text-[11px]"
                      title="Call Buyer"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call Buyer</span>
                    </a>

                    {order.status !== 'delivered' ? (
                      <button
                        onClick={() => handleNextStatus(order.id, order.status)}
                        className="bg-[#4A6741] hover:bg-[#3d5536] text-white font-bold px-4 py-2 rounded-full text-xs transition shadow-md shadow-[#4A674120] flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>
                          {order.status === 'placed' && 'Confirm Order →'}
                          {order.status === 'confirmed' && 'Start Harvesting →'}
                          {order.status === 'harvesting_packing' && 'Mark Out For Delivery →'}
                          {order.status === 'out_for_delivery' && 'Mark Delivered ✓'}
                        </span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    ) : (
                      <span className="text-xs font-bold text-[#4A6741] flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Completed & Paid
                      </span>
                    )}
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
