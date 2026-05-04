import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, ShoppingBag, Trash2, Edit3, Tag, IndianRupee, MapPin, Tractor, ExternalLink, PackageCheck } from 'lucide-react';
import api from '../../services/api';

const MarketOversight = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('ALL');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/admin/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = (p.name + p.farmer.name).toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'ALL' || p.category === category;
    return matchesSearch && matchesCategory;
  });

  const categories = ['ALL', ...new Set(products.map(p => p.category))];

  return (
    <div className="p-8 lg:p-12 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-on-surface font-headline tracking-tight mb-2">Market Oversight</h1>
          <p className="text-on-surface-variant font-medium">Monitor global product inventory and quality standards.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-emerald-50 text-emerald-600 px-4 py-2 rounded-full font-black text-xs uppercase tracking-widest border border-emerald-100 flex items-center gap-2">
            <PackageCheck size={14} /> {products.length} Active Items
          </div>
        </div>
      </div>

      {/* Grid of Products */}
      <div className="flex flex-col gap-8">
        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
            <input 
              type="text" 
              placeholder="Search by product or farmer name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border border-outline rounded-2xl focus:ring-4 focus:ring-primary/10 outline-none transition-all shadow-sm"
            />
          </div>
          <div className="flex items-center gap-3 bg-white border border-outline rounded-2xl px-6 py-4 shadow-sm text-xs font-black uppercase tracking-widest text-primary">
            <Tag size={20} className="text-on-surface-variant" />
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-transparent border-none outline-none cursor-pointer w-full"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat.charAt(0) + cat.slice(1).toLowerCase()}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Display */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {loading ? (
            [1,2,3,4].map(i => <div key={i} className="h-48 bg-white rounded-[32px] animate-pulse border border-outline-variant" />)
          ) : filteredProducts.map((product) => (
            <motion.div 
              key={product.id}
              layoutId={product.id}
              className="bg-white rounded-[32px] p-6 border border-outline-variant hover:border-primary/30 transition-all hover:shadow-2xl hover:translate-y-[-4px] group flex flex-col md:flex-row gap-6"
            >
              <div className="w-full md:w-40 h-40 bg-surface-container rounded-2xl overflow-hidden relative border border-outline-variant">
                {product.imageUrl ? (
                  <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                ) : (
                  <div className="flex items-center justify-center h-full text-primary/20"><ShoppingBag size={48} /></div>
                )}
                <div className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-[10px] font-black uppercase tracking-widest text-primary border border-primary/10">
                  {product.category}
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-black text-on-surface font-headline italic tracking-tighter leading-none">{product.name}</h3>
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-surface-container text-on-surface-variant hover:text-primary rounded-lg transition-all">
                        <Edit3 size={16} />
                      </button>
                      <button className="p-2 hover:bg-rose-50 text-on-surface-variant hover:text-rose-600 rounded-lg transition-all">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-1 text-primary font-black italic">
                      <IndianRupee size={16} /> {product.price}
                      <span className="text-[10px] opacity-60 ml-0.5">/{product.unit}</span>
                    </div>
                    <div className="w-1 h-1 bg-outline-variant rounded-full" />
                    <div className="text-xs font-black text-on-surface-variant uppercase tracking-widest">
                      {product.quantity} {product.unit} In Stock
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-surface-container rounded-xl border border-outline-variant group-hover:bg-primary/5 group-hover:border-primary/20 transition-all">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-primary font-black shadow-sm text-[10px]">
                      {product.farmer.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                       <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest leading-none mb-1">Farmer</p>
                       <p className="text-xs font-bold text-on-surface truncate">{product.farmer.name}</p>
                    </div>
                    <button className="p-1.5 text-on-surface-variant hover:text-primary">
                      <ExternalLink size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {!loading && filteredProducts.length === 0 && (
          <div className="py-20 text-center">
            <h3 className="text-2xl font-black text-on-surface font-headline tracking-tight">No products found</h3>
            <p className="text-on-surface-variant font-medium">The market seems empty for this filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MarketOversight;
