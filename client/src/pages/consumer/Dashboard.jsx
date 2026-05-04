import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ShoppingBag, 
  Leaf, 
  Heart, 
  CreditCard, 
  History, 
  Settings, 
  LogOut, 
  ChevronRight,
  ArrowDownLeft,
  Truck,
  ShieldCheck,
  TrendingDown,
  LayoutDashboard
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip,
  Legend
} from 'recharts';
import { useAuth } from '../../context/AuthContext';
import { getConsumerAnalytics } from '../../services/api';

// Sub-components
import OrdersHistory from '../../components/consumer/OrdersHistory';
import FavoritesList from '../../components/consumer/FavoritesList';
import PaymentMethods from '../../components/consumer/PaymentMethods';
import ProfileSettings from '../../components/consumer/ProfileSettings.jsx';

const ImpactOverview = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getConsumerAnalytics();
        setStats(data);
      } catch (err) {
        console.error("Error fetching consumer analytics", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return (
    <div className="py-20 text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
      <p className="mt-4 text-on-surface-variant font-bold">Calculating your impact...</p>
    </div>
  );

  const displayStats = [
    { label: 'Total Saved', value: `₹${stats?.totalSaved || 0}`, sub: 'vs Market Price', icon: ArrowDownLeft, color: 'bg-primary/10 text-primary' },
    { label: 'CO2 Saved', value: `${stats?.co2Saved || 0} kg`, sub: 'Shortened Supply Chain', icon: Leaf, color: 'bg-secondary/10 text-secondary' },
    { label: 'Farms Supported', value: `${stats?.farmsSupported || 0}`, sub: 'Local Direct Producers', icon: Heart, color: 'bg-tertiary-container/10 text-tertiary-container' },
  ];

  const colors = ['#1B4332', '#409167', '#95D5B2', '#D8F3DC', '#081C15'];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      {/* Impact Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {displayStats.map((stat, idx) => (
          <div key={idx} className="bg-surface-container rounded-3xl p-8 shadow-sm border border-outline-variant transition-transform hover:-translate-y-1">
            <div className={`w-12 h-12 rounded-2xl ${stat.color} flex items-center justify-center mb-6`}>
              <stat.icon size={24} />
            </div>
            <p className="text-on-surface-variant text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-4xl font-black text-primary mt-1 font-headline">{stat.value}</h3>
            <p className="text-xs font-bold text-on-surface-variant/60 mt-2">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
        {/* Spending Distribution */}
        <section className="xl:col-span-2 bg-surface-container rounded-3xl p-8 border border-outline-variant">
          <h3 className="text-2xl font-black text-primary font-headline mb-8">Purchase Mix</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats?.impact || []}
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {(stats?.impact || []).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}
                />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-sm font-medium text-on-surface-variant mt-4">
            {stats?.impact?.length > 0 ? "Your sustainable choices are making a difference!" : "Start shopping to see your purchase mix."}
          </p>
        </section>

        {/* Campaign / Recent Activity */}
        <section className="xl:col-span-3 space-y-6">
          <div className="bg-primary text-on-primary p-8 rounded-3xl relative overflow-hidden shadow-xl">
            <div className="relative z-10">
              <h3 className="text-2xl font-black font-headline mb-2">Sustainable Choice</h3>
              <p className="opacity-80 font-body mb-6">Switching to Direct-from-Farm saved you significant CO2 emissions this month.</p>
              <button className="bg-white text-primary px-6 py-2 rounded-full font-bold text-sm transition-all active:scale-95">View Details</button>
            </div>
            <Leaf className="absolute top-0 right-0 w-32 h-32 text-white/10 -mr-8 -mt-8 rotate-12" />
          </div>

          <div className="bg-surface-container rounded-3xl p-8 border border-outline-variant">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-black text-primary font-headline">Smart Savings</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-surface rounded-2xl border border-outline-variant">
                <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center">
                  <TrendingDown size={18} className="text-secondary" />
                </div>
                <div className="flex-1">
                  <span className="block font-bold text-primary">Seasonal Insights</span>
                  <span className="text-xs text-on-surface-variant">Check back for price predictions on your favorite items.</span>
                </div>
                <button className="text-primary font-bold text-xs">Set Alert</button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  );
};

const ConsumerDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('impact');

  const navItems = [
    { id: 'impact', icon: Leaf, label: 'Impact Overview' },
    { id: 'orders', icon: History, label: 'Order History' },
    { id: 'favorites', icon: Heart, label: 'Favorites' },
    { id: 'payments', icon: CreditCard, label: 'Payment Methods' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'impact': return <ImpactOverview />;
      case 'orders': return <OrdersHistory />;
      case 'favorites': return <FavoritesList />;
      case 'payments': return <PaymentMethods />;
      case 'settings': return <ProfileSettings />;
      default: return <ImpactOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-surface flex pt-20">
      {/* Sidebar */}
      <aside className="w-64 border-r border-outline-variant hidden lg:flex flex-col p-6 sticky top-20 h-[calc(100vh-80px)]">
        <div className="mb-10 pl-2">
          <h2 className="text-xl font-black text-primary font-headline">My Account</h2>
          <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">{user?.name || 'Conscious Consumer'}</p>
        </div>
        
        <nav className="flex-1 space-y-2">
          <Link 
            to="/marketplace"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-on-surface-variant hover:bg-surface-container-low transition-all mb-4"
          >
            <ShoppingBag size={20} /> Marketplace
          </Link>

          <div className="text-[10px] uppercase tracking-widest font-black text-on-surface-variant/40 px-4 mb-2">Dashboard</div>
          
          {navItems.map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === item.id ? 'bg-primary text-white shadow-lg' : 'text-on-surface-variant hover:bg-surface-container-low'}`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="pt-6 border-t border-outline-variant space-y-2">
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-2 text-error font-bold hover:bg-error/5 rounded-xl transition-colors">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <header className="flex justify-between items-end mb-10">
          <div>
            <span className="text-on-surface-variant text-sm font-bold uppercase tracking-widest">
              {navItems.find(i => i.id === activeTab)?.label}
            </span>
            <h1 className="text-4xl font-black text-primary font-headline mt-1">
              {activeTab === 'impact' ? 'Welcome Back!' : navItems.find(i => i.id === activeTab)?.label}
            </h1>
          </div>
          <div className="flex gap-4">
            <div className="bg-secondary/10 text-secondary px-4 py-2 rounded-full flex items-center gap-2 text-sm font-bold border border-secondary/20">
              <ShieldCheck size={16} /> Verified Account
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default ConsumerDashboard;
