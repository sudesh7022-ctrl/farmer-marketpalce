import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  ShoppingBag, 
  ArrowUpRight, 
  ArrowDownRight, 
  Package, 
  DollarSign, 
  Activity,
  Calendar,
  Layers
} from 'lucide-react';
import api from '../../services/api';

const StatCard = ({ icon: Icon, label, value, trend, trendValue, color }) => (
  <motion.div 
    initial={{ y: 20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    className="bg-surface-container p-6 rounded-[32px] border border-outline-variant shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300"
  >
    <div className="flex justify-between items-start mb-4">
      <div className={`p-4 rounded-2xl ${color} bg-opacity-10 text-${color.split('-')[1]} shadow-inner`}>
        <Icon size={24} />
      </div>
      <div className={`flex items-center gap-1 text-sm font-black px-3 py-1 rounded-full ${trend === 'up' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
        {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {trendValue}
      </div>
    </div>
    <p className="text-on-surface-variant text-sm font-bold tracking-tight mb-1">{label}</p>
    <h3 className="text-3xl font-black text-on-surface font-headline italic tracking-tighter">{value}</h3>
  </motion.div>
);

const AdminOverview = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/admin/stats');
      setStats(response.data.stats);
    } catch (error) {
      console.error('Error fetching admin stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="p-8 space-y-8 animate-pulse">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1,2,3,4].map(i => <div key={i} className="h-40 bg-white rounded-[32px] border border-outline-variant" />)}
      </div>
      <div className="h-96 bg-white rounded-[40px] border border-outline-variant" />
    </div>
  );

  return (
    <div className="p-8 lg:p-12 space-y-10">
      {/* Welcome Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-on-surface font-headline tracking-tight mb-2">Market Overview</h1>
          <p className="text-on-surface-variant font-medium">Real-time performance metrics for Agro.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2.5 bg-surface-container border border-outline rounded-xl font-bold flex items-center gap-2 hover:bg-surface-container-low transition-colors text-on-surface">
            <Calendar size={18} /> Last 30 Days
          </button>
          <button className="px-6 py-2.5 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95">
            Generate Report
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard 
          icon={DollarSign} 
          label="Total Revenue" 
          value={`₹${(stats.revenue).toLocaleString()}`} 
          trend="up" 
          trendValue="+12.5%" 
          color="bg-primary"
        />
        <StatCard 
          icon={Users} 
          label="Total Users" 
          value={stats.users} 
          trend="up" 
          trendValue="+5.2%" 
          color="bg-blue-500"
        />
        <StatCard 
          icon={ShoppingBag} 
          label="Overall Orders" 
          value={stats.orders} 
          trend="down" 
          trendValue="-2.1%" 
          color="bg-orange-500"
        />
        <StatCard 
          icon={Activity} 
          label="Market Health" 
          value="98.5%" 
          trend="up" 
          trendValue="+0.4%" 
          color="bg-emerald-500"
        />
      </div>

      {/* Analytics Visualization Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-surface-container-high rounded-[40px] border border-outline-variant p-10 shadow-sm overflow-hidden relative">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-2xl font-black text-on-surface font-headline tracking-tight">Revenue Growth</h3>
              <p className="text-sm text-on-surface-variant font-medium">Market-wide transaction volume</p>
            </div>
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-primary" />
              <span className="w-3 h-3 rounded-full bg-primary/20" />
            </div>
          </div>
          
          <div className="h-64 flex items-end gap-2 pb-6">
            {[40, 65, 55, 90, 70, 85, 100, 75, 45, 60, 80, 95].map((h, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: i * 0.05, type: 'spring' }}
                className="flex-1 bg-surface-container relative group"
              >
                <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg" />
                <div className="absolute bottom-[-24px] left-1/2 -translate-x-1/2 text-[10px] font-black text-on-surface-variant opacity-40">
                  {['J','F','M','A','M','J','J','A','S','O','N','D'][i]}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="bg-primary-container text-on-primary-container rounded-[40px] p-10 shadow-2xl shadow-primary/30 flex flex-col justify-between overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-on-primary-container/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="relative z-10">
            <div className="w-12 h-12 bg-on-primary-container/10 rounded-2xl flex items-center justify-center mb-6">
              <Layers size={24} />
            </div>
            <h3 className="text-3xl font-black font-headline tracking-tighter mb-4 italic leading-tight">Supply Chain Efficiency</h3>
            <p className="text-on-primary-container/80 font-medium leading-relaxed mb-8">Your direct-to-consumer model has saved over 4,500kg of CO2 emissions this month.</p>
          </div>
          
          <div className="relative z-10 space-y-6">
            <div className="flex justify-between items-end">
              <span className="text-sm font-black tracking-widest uppercase opacity-60">Status</span>
              <span className="text-2xl font-black font-headline tracking-tighter italic">Optimized</span>
            </div>
            <div className="h-2 w-full bg-on-primary-container/20 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '85%' }}
                className="h-full bg-on-primary-container"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;
