import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Calendar, User, IndianRupee, Clock, CheckCircle2, Truck, XCircle, Search, Filter, ArrowRight } from 'lucide-react';
import api from '../../services/api';

const GlobalOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/admin/orders');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching admin orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'DELIVERED': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'SHIPPED': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'CANCELLED': return 'bg-rose-50 text-rose-600 border-rose-100';
      default: return 'bg-orange-50 text-orange-600 border-orange-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'DELIVERED': return <CheckCircle2 size={14} />;
      case 'SHIPPED': return <Truck size={14} />;
      case 'CANCELLED': return <XCircle size={14} />;
      default: return <Clock size={14} />;
    }
  };

  const filteredOrders = orders.filter(o => {
    const matchesSearch = (o.id + o.consumer.name).toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-8 lg:p-12 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-on-surface font-headline tracking-tight mb-2">Order History</h1>
          <p className="text-on-surface-variant font-medium">Global transaction tracking and fulfillment oversight.</p>
        </div>
        <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-outline-variant shadow-sm">
          <button className="px-4 py-2 bg-primary text-white rounded-xl font-bold text-xs uppercase tracking-widest">Active</button>
          <button className="px-4 py-2 hover:bg-surface-container rounded-xl font-bold text-xs uppercase tracking-widest text-on-surface-variant transition-colors">Archived</button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
          <input 
            type="text" 
            placeholder="Search by order ID or customer name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border border-outline rounded-2xl focus:ring-4 focus:ring-primary/10 outline-none transition-all shadow-sm"
          />
        </div>
        <div className="flex items-center gap-3 bg-white border border-outline rounded-2xl px-6 py-4 shadow-sm text-xs font-black uppercase tracking-widest text-primary">
          <Filter size={20} className="text-on-surface-variant" />
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-transparent border-none outline-none cursor-pointer w-full"
          >
            <option value="ALL">All Status</option>
            <option value="PENDING">Pending</option>
            <option value="SHIPPED">Shipped</option>
            <option value="DELIVERED">Delivered</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {loading ? (
          [1,2,3].map(i => <div key={i} className="h-32 bg-white rounded-3xl animate-pulse border border-outline-variant" />)
        ) : filteredOrders.map((order) => (
          <motion.div 
            key={order.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl border border-outline-variant hover:border-primary/30 transition-all hover:shadow-xl p-6 lg:p-8 group"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-surface-container rounded-[20px] flex items-center justify-center text-primary border border-outline-variant group-hover:bg-primary/5 transition-colors">
                  <ShoppingCart size={28} />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-xl font-black text-on-surface font-headline tracking-tight uppercase">ORD-{order.id.split('-')[0]}</h3>
                    <span className={`px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border flex items-center gap-2 ${getStatusStyle(order.status)}`}>
                      {getStatusIcon(order.status)} {order.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-on-surface-variant font-medium">
                    <span className="flex items-center gap-1"><User size={14} /> {order.consumer.name}</span>
                    <span className="w-1 h-1 bg-outline-variant rounded-full" />
                    <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-12 text-right">
                <div className="hidden xl:block">
                  <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-1">Items</p>
                  <p className="font-bold text-on-surface">{order.items.length} Product{order.items.length !== 1 ? 's' : ''}</p>
                </div>
                <div>
                  <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">Total Amount</p>
                  <p className="text-2xl font-black text-on-surface font-headline italic tracking-tighter flex items-center justify-end gap-1">
                    <IndianRupee size={20} className="stroke-[3px]" /> {order.total.toLocaleString()}
                  </p>
                </div>
                <button className="p-3 bg-surface-container hover:bg-primary hover:text-white rounded-2xl transition-all active:scale-95 group/btn border border-outline-variant">
                  <ArrowRight size={24} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
        
        {!loading && filteredOrders.length === 0 && (
          <div className="py-20 text-center bg-white border border-outline border-dashed rounded-[40px]">
            <h3 className="text-2xl font-black text-on-surface font-headline tracking-tight">No orders matched your search</h3>
            <p className="text-on-surface-variant font-medium">Try different keywords or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GlobalOrders;
