import React, { useState, useEffect } from 'react';
import { getOrders } from '../../services/api';
import { Truck, ShieldCheck, Clock, ChevronRight, Package } from 'lucide-react';
import { motion } from 'framer-motion';

const OrdersHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getOrders();
        setOrders(data);
      } catch (err) {
        console.error("Error fetching orders", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div className="p-8 text-center animate-pulse">Loading orders...</div>;

  if (orders.length === 0) {
    return (
      <div className="bg-surface-container rounded-3xl p-12 text-center border border-outline-variant">
        <Package size={48} className="mx-auto text-on-surface-variant/40 mb-4" />
        <h3 className="text-xl font-bold text-primary mb-2">No orders yet</h3>
        <p className="text-on-surface-variant">Start your sustainable journey by visiting the marketplace.</p>
        <button className="mt-6 bg-primary text-white px-8 py-3 rounded-full font-bold hover:shadow-lg transition-all">
          Go to Marketplace
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-black text-primary font-headline mb-6">Order History</h2>
      {orders.map((order) => (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          key={order.id} 
          className="bg-surface-container rounded-2xl p-6 border border-outline-variant hover:border-primary transition-all group"
        >
          <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                {order.status === 'DELIVERED' ? <ShieldCheck className="text-secondary" /> : <Truck className="text-primary" />}
              </div>
              <div>
                <span className="block text-sm font-bold text-on-surface-variant">Order {order.id.slice(0, 8).toUpperCase()}</span>
                <span className="text-xs text-on-surface-variant font-medium">{new Date(order.createdAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              </div>
            </div>
            <div className="text-right">
              <span className="block text-2xl font-black text-primary">₹{order.total.toFixed(2)}</span>
              <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                order.status === 'DELIVERED' ? 'bg-secondary/10 text-secondary' : 
                order.status === 'CANCELLED' ? 'bg-error/10 text-error' : 'bg-primary/10 text-primary'
              }`}>
                {order.status}
              </span>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-sm">
                <span className="font-bold text-on-surface">{item.product.name} <span className="text-on-surface-variant text-xs ml-1">x {item.quantity}</span></span>
                <span className="font-medium text-on-surface-variant">₹{(item.priceAtPurchase * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          {/* Amazon-style Progress Bar */}
          <div className="mb-8 px-2">
            <div className="relative flex justify-between">
              {/* Progress Line */}
              <div className="absolute top-1/2 left-0 w-full h-[2px] bg-outline-variant -translate-y-1/2 z-0"></div>
              <div 
                className="absolute top-1/2 left-0 h-[2px] bg-secondary -translate-y-1/2 z-0 transition-all duration-1000"
                style={{ 
                  width: order.status === 'PENDING' ? '0%' : 
                         order.status === 'PAID' ? '33%' : 
                         order.status === 'SHIPPED' ? '66%' : '100%' 
                }}
              ></div>

              {['PENDING', 'PAID', 'SHIPPED', 'DELIVERED'].map((step, idx) => {
                const isCompleted = ['PENDING', 'PAID', 'SHIPPED', 'DELIVERED'].indexOf(order.status) >= idx;
                const isActive = step === order.status;
                
                return (
                  <div key={step} className="relative z-10 flex flex-col items-center">
                    <div className={`w-4 h-4 rounded-full border-2 transition-all ${
                      isCompleted ? 'bg-secondary border-secondary scale-125' : 'bg-surface border-outline-variant'
                    } ${isActive ? 'ring-4 ring-secondary/20' : ''}`}>
                      {isCompleted && step === 'DELIVERED' && <div className="w-full h-full flex items-center justify-center text-[8px] text-white">✓</div>}
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-tighter mt-2 ${
                      isCompleted ? 'text-secondary' : 'text-on-surface-variant opacity-40'
                    }`}>
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-outline-variant flex justify-between items-center">
            <div className="flex gap-4 text-xs font-bold text-on-surface-variant">
              {order.sourceDistance && (
                <span className="flex items-center gap-1"><Truck size={14} /> {order.sourceDistance}km source</span>
              )}
              {order.carbonSavings && (
                <span className="flex items-center gap-1 text-secondary"><Clock size={14} /> {order.carbonSavings}kg CO2 saved</span>
              )}
            </div>
            <button className="flex items-center gap-1 text-primary font-bold text-sm group-hover:gap-2 transition-all">
              Details <ChevronRight size={16} />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default OrdersHistory;
