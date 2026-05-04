import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Tractor, 
  TrendingUp, 
  Package, 
  BarChart3, 
  Settings, 
  HelpCircle, 
  LogOut, 
  CloudSun,
  MapPin,
  CheckCircle2,
  AlertCircle,
  RefreshCcw,
  ArrowUpRight,
  Plus,
  X,
  Upload,
  ChevronRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { useAuth } from '../../context/AuthContext';
import { getFarmerAnalytics, createProduct, updateProduct, deleteProduct, getProducts } from '../../services/api';
import api from '../../services/api';

const farmerData = {
  salesTrend: [
    { name: 'Week 1', gmv: 85000 },
    { name: 'Week 2', gmv: 92000 },
    { name: 'Week 3', gmv: 110000 },
    { name: 'Week 4', gmv: 125890 },
  ],
  mandiComparison: [
    { market: 'Azadpur', location: 'Delhi', price: 2150, trend: '+5.2%', isSpecial: true },
    { market: 'Okhla', location: 'Delhi', price: 1980, trend: '-1.5%', isSpecial: false },
    { market: 'Ghazipur', location: 'UP Border', price: 2050, trend: '+2.1%', isSpecial: false },
  ]
};

const DashboardCard = ({ title, value, change, icon: Icon, color }) => (
  <div className="bg-surface-container rounded-3xl p-8 shadow-sm border border-outline-variant transition-transform hover:-translate-y-1">
    <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mb-6`}>
      <Icon size={24} />
    </div>
    <div className="flex justify-between items-start">
      <div>
        <p className="text-on-surface-variant text-[10px] font-black uppercase tracking-widest">{title}</p>
        <h3 className="text-3xl font-black text-primary mt-1 font-headline">{value}</h3>
      </div>
      {change && (
        <span className="text-secondary text-xs font-bold bg-secondary/10 px-2 py-1 rounded-lg">
          {change}
        </span>
      )}
    </div>
  </div>
);

const AnalyticsView = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getFarmerAnalytics();
        setStats(data);
      } catch (err) {
        console.error("Error fetching farmer analytics", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return (
    <div className="py-20 text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
      <p className="mt-4 text-on-surface-variant font-bold">Harvesting your data...</p>
    </div>
  );

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <DashboardCard 
          title="Total Earnings" 
          value={`₹${(stats?.totalEarnings || 0).toLocaleString()}`} 
          icon={TrendingUp} 
          color="bg-primary/10 text-primary" 
        />
        <DashboardCard 
          title="Active Orders" 
          value={stats?.activeOrders || 0} 
          change={stats?.activeOrders > 0 ? `Processing` : 'All caught up!'} 
          icon={Package} 
          color="bg-secondary/10 text-secondary" 
        />
        <DashboardCard 
          title="Inventory Health" 
          value={stats?.inventoryHealth || '100%'} 
          icon={Tractor} 
          color="bg-tertiary-container/10 text-tertiary-container" 
        />
      </div>

      {/* Main Analytics Section */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-8 items-start">
        <section className="xl:col-span-3 bg-surface-container rounded-3xl p-8 border border-outline-variant h-full">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-2xl font-black text-primary font-headline">GMV Trend</h3>
              <p className="text-on-surface-variant text-sm font-body">Actual sales revenue from direct orders (Last 30 Days)</p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-primary">₹{(stats?.totalEarnings || 0).toLocaleString()}</span>
              <span className="block text-secondary text-xs font-bold leading-none">Actual Revenue</span>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats?.salesTrend || []}>
                <defs>
                  <linearGradient id="colorGmv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1B4332" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#1B4332" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E3E2DF" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#44474E', fontSize: 10, fontWeight: 'bold'}} 
                  dy={10} 
                  tickFormatter={(val) => val.split('-').slice(1).join('/')} 
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}} 
                  formatter={(value) => [`₹${value.toLocaleString()}`, 'Earnings']}
                />
                <Area type="monotone" dataKey="gmv" stroke="#1B4332" strokeWidth={4} fillOpacity={1} fill="url(#colorGmv)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Campaign / Recommendations */}
        <section className="xl:col-span-2 space-y-6">
          <div className="bg-primary text-on-primary p-8 rounded-3xl relative overflow-hidden shadow-xl">
             <div className="relative z-10">
                <h3 className="text-2xl font-black font-headline mb-2">Market Insight</h3>
                <p className="opacity-80 font-body mb-6 text-sm">Your organic fruit prices are 12% lower than the regional mandi average. Strong demand expected!</p>
                <button className="bg-white text-primary px-6 py-2 rounded-full font-bold text-xs transition-all active:scale-95">Optimize Prices</button>
             </div>
             <CloudSun className="absolute top-0 right-0 w-32 h-32 text-white/10 -mr-8 -mt-8 rotate-12" />
          </div>

          <div className="bg-surface-container rounded-3xl p-8 border border-outline-variant h-fit">
            <h3 className="text-2xl font-black text-primary font-headline mb-4">Regional Mandi</h3>
            <p className="text-xs text-on-surface-variant font-bold mb-6">LIVE BENCHMARKS</p>
            <div className="space-y-4">
               {[
                 { market: 'Azadpur', price: '₹2,450', trend: 'rising' },
                 { market: 'Okhla', price: '₹2,320', trend: 'stable' }
               ].map((item, idx) => (
                 <div key={idx} className="flex justify-between items-center p-4 bg-surface rounded-2xl border border-outline-variant">
                    <div>
                      <span className="block font-black text-primary">{item.market}</span>
                      <span className="text-[10px] text-on-surface-variant uppercase tracking-widest">{item.trend}</span>
                    </div>
                    <span className="text-xl font-black text-primary">{item.price}</span>
                 </div>
               ))}
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  );
};

const MandiPricesView = () => {
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const response = await api.get('/mandi');
        setPrices(response.data);
      } catch (err) {
        console.error("Error fetching prices", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPrices();
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="bg-surface-container rounded-3xl p-8 border border-outline-variant">
        <h3 className="text-2xl font-black text-primary font-headline mb-8">Live Market Feed</h3>
        {loading ? (
          <div className="animate-pulse space-y-4">
            {[1,2,3,4].map(i => <div key={i} className="h-20 bg-surface rounded-2xl" />)}
          </div>
        ) : prices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {prices.map((item, idx) => (
              <div key={idx} className="bg-surface p-6 rounded-2xl border border-outline-variant hover:shadow-lg transition-all">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-black text-primary text-xl">{item.commodity}</h4>
                  <span className="text-[10px] font-black px-2 py-1 bg-primary/10 text-primary rounded-full uppercase">{item.market}</span>
                </div>
                <div className="space-y-1 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-on-surface-variant font-bold">Min Price</span>
                    <span className="font-black text-error">₹{item.minPrice}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-on-surface-variant font-bold">Max Price</span>
                    <span className="font-black text-secondary">₹{item.maxPrice}</span>
                  </div>
                </div>
                <div className="pt-4 border-t border-outline-variant/30 text-center">
                  <p className="text-xs text-on-surface-variant/60 font-bold uppercase tracking-widest">Modal Price</p>
                  <p className="text-3xl font-black text-primary">₹{item.modalPrice}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 opacity-60">
            <TrendingUp size={48} className="mx-auto mb-4" />
            <p className="font-bold text-on-surface-variant">No live prices available. Falling back to regional averages.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const InventoryView = ({ userId, onEdit }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const data = await getProducts({ farmerId: userId });
      setProducts(data);
    } catch (err) {
      console.error("Inventory fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) fetchProducts();
  }, [userId]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to remove this product from the marketplace?')) {
      try {
        await deleteProduct(id);
        setProducts(products.filter(p => p.id !== id));
        alert('Product removed successfully');
      } catch (err) {
        alert('Failed to delete product');
      }
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {loading ? (
          [1,2,3,4].map(i => <div key={i} className="h-64 bg-surface-container animate-pulse rounded-3xl" />)
        ) : products.length > 0 ? (
          products.map(product => (
            <div key={product.id} className="bg-surface-container rounded-3xl overflow-hidden border border-outline-variant hover:shadow-xl transition-all relative group">
              <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <button onClick={() => onEdit(product)} className="p-2 bg-white/90 backdrop-blur rounded-full text-primary shadow-sm hover:bg-primary hover:text-white transition-all">
                  <Settings size={16} />
                </button>
                <button onClick={() => handleDelete(product.id)} className="p-2 bg-white/90 backdrop-blur rounded-full text-error shadow-sm hover:bg-error hover:text-white transition-all">
                  <X size={16} />
                </button>
              </div>
              <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h4 className="font-black text-primary text-xl mb-1">{product.name}</h4>
                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-4">{product.category}</p>
                <div className="flex justify-between items-center pt-4 border-t border-outline-variant">
                  <div>
                    <p className="text-[10px] font-black uppercase opacity-60">Listing Price</p>
                    <p className="font-black text-primary">₹{product.price}/{product.unit}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black uppercase opacity-60">Stock</p>
                    <p className="font-black text-secondary">{product.quantity} {product.unit}</p>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-20 bg-surface-container rounded-3xl border-2 border-dashed border-outline-variant">
            <Package size={48} className="mx-auto mb-4 opacity-20" />
            <p className="text-on-surface-variant font-bold">You haven't listed any crops yet.</p>
            <p className="text-xs text-on-surface-variant opacity-60">Click 'List New Crop' to get started!</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const MyFarmView = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
    <div className="bg-surface-container rounded-3xl p-8 border border-outline-variant">
      <h3 className="text-2xl font-black text-primary font-headline mb-6">Farm Configuration</h3>
      <div className="space-y-6">
        <div className="flex items-center gap-4 p-6 bg-surface rounded-2xl border border-outline-variant">
           <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <MapPin size={28} />
           </div>
           <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Location</p>
              <p className="text-xl font-bold text-primary">Western Ghats Organic Belt</p>
           </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
           <div className="p-6 bg-surface rounded-2xl border border-outline-variant">
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-2">Soil Type</p>
              <p className="font-black text-primary text-lg">Loamy Clay</p>
           </div>
           <div className="p-6 bg-surface rounded-2xl border border-outline-variant">
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-2">Irrigation</p>
              <p className="font-black text-primary text-lg">Drip System</p>
           </div>
        </div>
      </div>
    </div>
    <div className="bg-primary text-on-primary rounded-3xl p-8 shadow-xl relative overflow-hidden">
      <div className="relative z-10">
        <h3 className="text-2xl font-black font-headline mb-4">Farm Health: Excellent</h3>
        <p className="opacity-80 font-body mb-8">All sensors report optimal moisture and nutrient levels. Predicted yield is 15% above average.</p>
        <div className="space-y-4">
           <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white w-[88%] rounded-full" />
           </div>
           <p className="text-xs font-black uppercase tracking-widest text-center opacity-60">Resource Efficiency: 88%</p>
        </div>
      </div>
      <Tractor size={120} className="absolute bottom-0 right-0 text-white/5 -mb-6 -mr-6" />
    </div>
  </motion.div>
);

const FarmerDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('analytics');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Vegetables');
  const [description, setDescription] = useState('');
  const [marketPrice, setMarketPrice] = useState('');
  const [mandiPrice, setMandiPrice] = useState('');
  const [unit, setUnit] = useState('kg');
  const [quantity, setQuantity] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const handleEditInitiate = (product) => {
    setEditingId(product.id);
    setName(product.name);
    setCategory(product.category);
    setDescription(product.description || '');
    setMarketPrice(product.price);
    setMandiPrice(product.mandiRefPrice || '');
    setUnit(product.unit);
    setQuantity(product.quantity);
    setImageUrl(product.imageUrl);
    setIsModalOpen(true);
  };

  const handleListItem = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const productData = {
      name,
      category,
      description,
      price: parseFloat(marketPrice),
      mandiRefPrice: parseFloat(mandiPrice),
      unit,
      quantity: parseFloat(quantity),
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80',
    };

    try {
      if (editingId) {
        await updateProduct(editingId, productData);
        alert('Product updated successfully!');
      } else {
        await createProduct(productData);
        alert('Product listed successfully!');
      }
      setIsModalOpen(false);
      setEditingId(null);
      resetForm();
      if (activeTab === 'inventory') {
        // Trigger re-fetch
        setActiveTab('analytics');
        setTimeout(() => setActiveTab('inventory'), 50);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Action failed');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setName(''); setCategory('Vegetables'); setDescription(''); setMarketPrice(''); setMandiPrice(''); setQuantity(''); setImageUrl('');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'analytics': return <AnalyticsView />;
      case 'mandi': return <MandiPricesView />;
      case 'inventory': return <InventoryView userId={user?.id} onEdit={handleEditInitiate} />;
      case 'myfarm': return <MyFarmView />;
      default: return <AnalyticsView />;
    }
  };

  const navItems = [
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'mandi', icon: TrendingUp, label: 'Mandi Prices' },
    { id: 'myfarm', icon: Tractor, label: 'My Farm' },
    { id: 'inventory', icon: Package, label: 'Inventory' },
  ];

  return (
    <div className="min-h-screen bg-surface flex pt-20">
      <aside className="w-64 border-r border-outline-variant hidden lg:flex flex-col p-6 sticky top-20 h-[calc(100vh-80px)]">
        <div className="mb-10 pl-2">
          <h2 className="text-xl font-black text-primary font-headline">Farmer Portal</h2>
          <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">{user?.name || 'Green Valley Organic'}</p>
        </div>
        
        <nav className="flex-1 space-y-2">
          <Link 
            to="/marketplace"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-on-surface-variant hover:bg-surface-container-low transition-all mb-4"
          >
            <Package size={20} /> Marketplace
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

      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <header className="flex justify-between items-end mb-10">
          <div>
            <span className="text-on-surface-variant text-sm font-bold uppercase tracking-widest">
              {navItems.find(i => i.id === activeTab)?.label || 'Dashboard'}
            </span>
            <h1 className="text-4xl font-black text-primary font-headline mt-1">
              {activeTab === 'analytics' ? 'Welcome Back!' : navItems.find(i => i.id === activeTab)?.label}
            </h1>
          </div>
          <div className="flex gap-4">
            <div className="hidden md:flex flex-col items-end mr-4">
              <span className="text-[10px] font-black text-primary/40 uppercase tracking-widest">Account Type</span>
              <span className="text-sm font-bold text-primary">{user?.role?.toUpperCase() || 'FARMER'}</span>
            </div>
            <button 
              onClick={() => { resetForm(); setIsModalOpen(true); }}
              className="bg-primary text-white px-6 py-2 rounded-full flex items-center gap-2 font-bold shadow-lg hover:shadow-primary/20 transition-all active:scale-95"
            >
              <Plus size={18} /> List New Crop
            </button>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-surface w-full max-w-lg rounded-3xl shadow-2xl p-8 overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-black text-primary font-headline">{editingId ? 'Edit Product' : 'List New Crop'}</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-surface-container-low rounded-full transition-colors">
                  <X />
                </button>
              </div>

              <form onSubmit={handleListItem} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-primary font-headline uppercase tracking-widest">Crop Name</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-surface-container-low border border-outline rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary font-body" placeholder="e.g. Organic Alphonso Mango" required />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-primary font-headline uppercase tracking-widest">Category</label>
                    <select 
                      value={category} 
                      onChange={(e) => setCategory(e.target.value)} 
                      className="w-full bg-surface-container-low border border-outline rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary font-bold"
                    >
                      <option value="Vegetables">Vegetables</option>
                      <option value="Fruits">Fruits</option>
                      <option value="Grains">Grains</option>
                      <option value="Dairy">Dairy</option>
                      <option value="Spices">Spices</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-primary font-headline uppercase tracking-widest">Arboretum Price</label>
                    <input type="number" value={marketPrice} onChange={(e) => setMarketPrice(e.target.value)} className="w-full bg-surface-container-low border border-outline rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary font-black" placeholder="₹ per unit" required />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-primary font-headline uppercase tracking-widest">Mandi Reference</label>
                    <input type="number" value={mandiPrice} onChange={(e) => setMandiPrice(e.target.value)} className="w-full bg-surface-container-low border border-outline rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary font-black" placeholder="₹ per unit" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-bold text-primary font-headline uppercase tracking-widest">Current Inventory</label>
                  <div className="flex gap-2">
                    <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} className="flex-1 bg-surface-container-low border border-outline rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary font-black" placeholder="Amount" required />
                    <select value={unit} onChange={(e) => setUnit(e.target.value)} className="bg-surface-container-low border border-outline rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary font-bold">
                      <option value="kg">kg</option>
                      <option value="quintal">quintal</option>
                      <option value="ton">ton</option>
                      <option value="pcs">pcs</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-bold text-primary font-headline uppercase tracking-widest">Harvest Description</label>
                  <textarea 
                    value={description} 
                    onChange={(e) => setDescription(e.target.value)} 
                    className="w-full bg-surface-container-low border border-outline rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary min-h-[100px] font-body" 
                    placeholder="Describe your harvest (e.g. Organic, Freshly picked, No pesticides...)"
                  ></textarea>
                </div>

                <div className="space-y-4">
                  <label className="block text-sm font-bold text-primary font-headline uppercase tracking-widest">Product Image</label>
                  <div className="flex flex-col items-center justify-center border-2 border-dashed border-outline-variant rounded-2xl p-6 bg-surface-container-low hover:bg-surface-container transition-colors cursor-pointer relative group">
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files[0];
                        if (!file) return;
                        
                        const formData = new FormData();
                        formData.append('image', file);
                        
                        try {
                          setLoading(true);
                          const res = await api.post('/upload', formData, {
                            headers: { 'Content-Type': 'multipart/form-data' }
                          });
                          setImageUrl(res.data.imageUrl);
                        } catch (err) {
                          setError('Image upload failed. Please try again.');
                        } finally {
                          setLoading(false);
                        }
                      }}
                      className="absolute inset-0 opacity-0 cursor-pointer z-10"
                    />
                    
                    {imageUrl ? (
                      <div className="relative w-full aspect-video rounded-xl overflow-hidden">
                        <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <p className="text-white font-bold text-sm">Change Image</p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <Upload className="text-primary/40" size={40} />
                        <p className="text-sm font-bold text-on-surface-variant">Click to upload image</p>
                        <p className="text-[10px] text-on-surface-variant/60 uppercase">JPG, PNG, WEBP (Max 5MB)</p>
                      </div>
                    )}
                  </div>
                </div>

                {error && <p className="text-error text-sm font-bold p-3 bg-error/10 rounded-xl font-headline uppercase tracking-tighter">{error}</p>}

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-primary text-white py-5 rounded-2xl font-black text-xl shadow-xl hover:shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 mt-4"
                >
                  {loading ? 'Processing...' : editingId ? 'Update Marketplace Listing' : 'List Crop to Marketplace'} <ArrowUpRight />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FarmerDashboard;
