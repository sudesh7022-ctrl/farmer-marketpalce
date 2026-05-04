import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { Search, MapPin, TrendingUp, Filter, Calendar } from 'lucide-react';
import { getMandiPrices, getMandiTrends } from '../services/api';

const MandiPrices = () => {
  const [prices, setPrices] = useState([]);
  const [trends, setTrends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    commodity: 'Wheat',
    state: 'Maharashtra',
    market: 'Pune'
  });

  const commodities = ['Wheat', 'Rice', 'Tomato', 'Onion', 'Potato'];
  const states = ['Maharashtra', 'Punjab', 'Karnataka', 'Uttar Pradesh'];

  useEffect(() => {
    fetchData();
  }, [filters]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [priceData, trendData] = await Promise.all([
        getMandiPrices(filters),
        getMandiTrends(filters)
      ]);
      setPrices(priceData);
      
      // Format trend data for Recharts
      const formattedTrends = trendData.map(item => ({
        date: new Date(item.priceDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
        price: item.modalPrice,
        min: item.minPrice,
        max: item.maxPrice
      }));
      setTrends(formattedTrends);
    } catch (error) {
      console.error("Error fetching mandi data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-surface pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <h1 className="text-5xl font-black text-primary font-headline mb-4 tracking-tight">Market Intelligence</h1>
            <p className="text-on-surface-variant text-xl max-w-2xl">
              Real-time price tracking from across Indian Mandis. Empowering farmers with data-driven selling.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-primary-container px-4 py-2 rounded-full text-on-primary-container font-bold animate-pulse">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            LIVE MARKET DATA
          </div>
        </div>

        {/* Filters Panel */}
        <div className="bg-surface-container-low rounded-3xl p-8 mb-8 border border-outline-variant shadow-sm transition-all hover:shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-surface-variant flex items-center gap-2">
                <Search size={16} /> Commodity
              </label>
              <select 
                name="commodity" 
                value={filters.commodity} 
                onChange={handleFilterChange}
                className="w-full bg-surface border-2 border-outline rounded-xl px-4 py-3 font-bold focus:border-primary focus:outline-none transition-colors"
              >
                {commodities.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-surface-variant flex items-center gap-2">
                <MapPin size={16} /> State
              </label>
              <select 
                name="state" 
                value={filters.state} 
                onChange={handleFilterChange}
                className="w-full bg-surface border-2 border-outline rounded-xl px-4 py-3 font-bold focus:border-primary focus:outline-none transition-colors"
              >
                {states.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-surface-variant flex items-center gap-2">
                <Filter size={16} /> Market
              </label>
              <select 
                name="market" 
                value={filters.market} 
                onChange={handleFilterChange}
                className="w-full bg-surface border-2 border-outline rounded-xl px-4 py-3 font-bold focus:border-primary focus:outline-none transition-colors"
              >
                <option value="Pune">Pune</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Lucknow">Lucknow</option>
              </select>
            </div>
          </div>
        </div>

        {/* Analytics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Chart */}
          <div className="lg:col-span-2 bg-surface-container-high rounded-3xl p-8 border border-outline-variant relative overflow-hidden">
             <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-black text-on-surface font-headline">{filters.commodity} Price Trends</h3>
                    <p className="text-on-surface-variant font-medium">Last 30 days in {filters.market}, {filters.state}</p>
                  </div>
                  <div className="bg-secondary-container px-4 py-2 rounded-xl text-on-secondary-container flex items-center gap-2">
                    <TrendingUp size={20} />
                    <span className="font-black">↑ 4.2%</span>
                  </div>
                </div>
                
                <div className="h-[400px] w-full">
                  {loading ? (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  ) : (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={trends}>
                        <defs>
                          <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--outline-variant)" />
                        <XAxis 
                          dataKey="date" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{fill: 'var(--on-surface-variant)', fontSize: 12, fontWeight: 600}}
                        />
                        <YAxis 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{fill: 'var(--on-surface-variant)', fontSize: 12, fontWeight: 600}}
                          tickFormatter={(value) => `₹${value}`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'var(--surface-container-high)', 
                            borderRadius: '16px', 
                            border: '1px solid var(--outline-variant)',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                          }}
                          itemStyle={{ fontWeight: 800, color: 'var(--primary)' }}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="price" 
                          stroke="var(--primary)" 
                          strokeWidth={4}
                          fillOpacity={1} 
                          fill="url(#colorPrice)" 
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                </div>
             </div>
             {/* Background Decoration */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
          </div>

          {/* Side Info / Table */}
          <div className="space-y-6">
            <div className="bg-primary text-on-primary rounded-3xl p-8 shadow-lg shadow-primary/20">
              <h4 className="text-xl font-black mb-4">Today's Modal Price</h4>
              <div className="text-5xl font-black mb-2 font-headline">
                ₹{trends.length > 0 ? trends[trends.length - 1].price.toFixed(0) : '---'}
              </div>
              <p className="text-on-primary/70 font-medium">per quintal in {filters.market}</p>
              
              <div className="mt-8 pt-8 border-t border-on-primary/10 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest font-black opacity-60 mb-1">Min Price</p>
                  <p className="text-xl font-black">₹{trends.length > 0 ? (trends[trends.length - 1].price * 0.9).toFixed(0) : '---'}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-black opacity-60 mb-1">Max Price</p>
                  <p className="text-xl font-black">₹{trends.length > 0 ? (trends[trends.length - 1].price * 1.1).toFixed(0) : '---'}</p>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low rounded-3xl p-8 border border-outline-variant">
              <h4 className="text-xl font-black text-on-surface mb-6 flex items-center gap-2">
                 <Calendar size={20} className="text-primary" /> Recent Prices
              </h4>
              <div className="space-y-4">
                {trends.slice(-5).reverse().map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center py-3 border-b border-outline-variant last:border-0">
                    <div>
                      <p className="font-black text-on-surface">{item.date}</p>
                      <p className="text-xs text-on-surface-variant font-bold uppercase">{filters.market}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-primary">₹{item.price.toFixed(0)}</p>
                      <p className="text-[10px] text-secondary font-black">STABLE</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MandiPrices;
