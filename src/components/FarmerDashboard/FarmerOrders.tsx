import React, { useState } from 'react';
import { 
  Package, 
  Clock, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  Truck, 
  DollarSign, 
  AlertCircle, 
  MessageSquare, 
  ChevronRight,
  Filter
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { OrderStatus } from '../../types';

export const FarmerOrders: React.FC = () => {
  const { orders, currentUser, updateOrderStatus, setActiveChatFarmer, showNotification } = useApp();
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const farmerId = currentUser.role === 'farmer' ? currentUser.id : 'farmer_ramesh';

  // Filter orders that contain items from this farmer
  const farmerOrders = orders.filter((order) =>
    order.items.some((item) => item.farmerId === farmerId)
  );

  const filteredOrders = farmerOrders.filter((order) => {
    if (filterStatus === 'all') return true;
    return order.status === filterStatus;
  });

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'placed':
        return { label: 'New Order', bg: 'bg-blue-100 text-blue-800 border-blue-300' };
      case 'confirmed':
        return { label: 'Confirmed', bg: 'bg-indigo-100 text-indigo-800 border-indigo-300' };
      case 'harvesting_packing':
        return { label: 'Harvesting & Packing', bg: 'bg-amber-100 text-amber-800 border-amber-300' };
      case 'out_for_delivery':
        return { label: 'Out for Dispatch', bg: 'bg-purple-100 text-purple-800 border-purple-300' };
      case 'delivered':
        return { label: 'Delivered', bg: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
      case 'cancelled':
        return { label: 'Cancelled', bg: 'bg-red-100 text-red-800 border-red-300' };
      default:
        return { label: status, bg: 'bg-stone-100 text-stone-800' };
    }
  };

  const getNextStatus = (current: OrderStatus): OrderStatus | null => {
    switch (current) {
      case 'placed':
        return 'harvesting_packing';
      case 'confirmed':
        return 'harvesting_packing';
      case 'harvesting_packing':
        return 'out_for_delivery';
      case 'out_for_delivery':
        return 'delivered';
      default:
        return null;
    }
  };

  const getNextStatusLabel = (current: OrderStatus): string => {
    switch (current) {
      case 'placed':
        return 'Start Harvesting 🌿';
      case 'confirmed':
        return 'Start Harvesting 🌿';
      case 'harvesting_packing':
        return 'Dispatch for Delivery 🚚';
      case 'out_for_delivery':
        return 'Mark Delivered ✅';
      default:
        return 'Completed';
    }
  };

  return (
    <div className="space-y-4">
      {/* Header & Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-stone-200 shadow-sm">
        <div>
          <h3 className="text-base font-bold text-stone-900 font-display flex items-center gap-2">
            <Package className="w-5 h-5 text-emerald-600" />
            <span>Direct Customer Orders ({farmerOrders.length})</span>
          </h3>
          <p className="text-xs text-stone-500">
            Real-time orders placed directly by buyers without mandi commission
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: 'all', label: 'All Orders' },
            { id: 'placed', label: 'New' },
            { id: 'harvesting_packing', label: 'Packing' },
            { id: 'out_for_delivery', label: 'Dispatched' },
            { id: 'delivered', label: 'Completed' }
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilterStatus(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                filterStatus === f.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-stone-100 text-stone-400 mx-auto flex items-center justify-center">
            <Package className="w-6 h-6" />
          </div>
          <p className="text-sm font-bold text-stone-700">No orders found in this status</p>
          <p className="text-xs text-stone-500">
            When customers place orders from your farm, they will appear here instantly.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredOrders.map((order) => {
            const nextStatus = getNextStatus(order.status);
            const statusInfo = getStatusBadge(order.status);
            
            // Calculate total for items belonging to this farmer
            const myItems = order.items.filter((i) => i.farmerId === farmerId);
            const myEarnings = myItems.reduce((acc, item) => acc + item.pricePerUnit * item.quantity, 0);

            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 shadow-sm space-y-4 hover:border-emerald-300 transition"
              >
                {/* Order Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-100">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-stone-900 bg-stone-100 px-2.5 py-1 rounded-lg">
                      #{order.id}
                    </span>
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${statusInfo.bg}`}>
                      {statusInfo.label}
                    </span>
                    <span className="text-xs text-stone-400">
                      {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}, {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-stone-500">Farmer Payout:</span>
                    <span className="text-base font-extrabold text-emerald-700 font-display">
                      ₹{myEarnings}
                    </span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
                      100% Direct
                    </span>
                  </div>
                </div>

                {/* Ordered Items Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">
                      Harvest Items to Prepare:
                    </p>
                    {myItems.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-11 h-11 rounded-lg object-cover border border-stone-200 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-stone-800 truncate">{item.title}</p>
                          <p className="text-[11px] text-stone-500">
                            Quantity: <strong className="text-stone-900">{item.quantity} {item.unit}</strong> @ ₹{item.pricePerUnit}/{item.unit}
                          </p>
                        </div>
                        <span className="text-xs font-bold text-stone-900">
                          ₹{item.pricePerUnit * item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Customer & Delivery Details */}
                  <div className="bg-stone-50 p-3 rounded-xl border border-stone-100 text-xs space-y-2">
                    <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">
                      Customer & Delivery Slot:
                    </p>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-stone-400 mt-0.5 shrink-0" />
                      <div>
                        <p className="font-bold text-stone-800">{order.customerName}</p>
                        <p className="text-stone-600 text-[11px] leading-tight">{order.deliveryAddress}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-stone-600 text-[11px]">
                      <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Slot: <strong>{order.slot}</strong></span>
                    </div>
                    <div className="flex items-center justify-between pt-1 border-t border-stone-200">
                      <span className="text-[11px] text-stone-500">
                        Payment: <strong className="uppercase">{order.paymentMethod}</strong>
                      </span>
                      <a
                        href={`tel:${order.customerPhone}`}
                        onClick={(e) => {
                          e.preventDefault();
                          showNotification(`Calling customer ${order.customerName} at ${order.customerPhone}`);
                        }}
                        className="text-[11px] font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
                      >
                        <Phone className="w-3 h-3" />
                        <span>{order.customerPhone}</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Status Action Progression */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-100">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-stone-500">Current Phase:</span>
                    <span className="text-xs font-semibold text-stone-800 capitalize">
                      {order.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {nextStatus && (
                      <button
                        onClick={() => updateOrderStatus(order.id, nextStatus)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm transition flex items-center gap-1.5 active:scale-95 cursor-pointer"
                      >
                        <span>{getNextStatusLabel(order.status)}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {order.status === 'delivered' && (
                      <span className="flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                        <CheckCircle2 className="w-4 h-4" /> Order Fulfilled & Paid
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
