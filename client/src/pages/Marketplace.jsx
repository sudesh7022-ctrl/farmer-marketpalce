import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductGrid from '../components/home/ProductGrid';
import { Search, Filter, MapPin, Grid, List as ListIcon, TrendingUp, TrendingDown, ChevronLeft, ChevronRight, Navigation as NavigationIcon } from 'lucide-react';

const Marketplace = () => {
  const [category, setCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(5000);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [maxDistance, setMaxDistance] = useState(500); // 500km default
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => console.log("Location access denied")
      );
    }
  }, []);


  return (
    <div className="pt-20 bg-surface">
      {/* Search Header */}
      <div className="bg-primary-container px-6 py-12 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <h1 className="text-6xl font-black mb-6 font-headline leading-tight">Direct from <br/> <span className="text-secondary-fixed-dim">the Earth.</span></h1>
          <p className="text-white/80 max-w-lg mb-10 font-body">Skip the middleman. Connect with verified local farmers and experience harvest-fresh quality delivered to your pantry.</p>
          
          <div className="flex flex-wrap gap-4">
            <Link to="/marketplace" className="bg-secondary-container text-on-secondary-container px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform flex items-center justify-center gap-2">
              Start Shopping <ChevronRight size={20} />
            </Link>
            <Link to="/farmer/register" className="bg-surface-container-high/20 backdrop-blur-md border border-outline-variant/20 text-white px-8 py-3 rounded-full font-bold hover:bg-surface-container-high/40 transition-all text-center">
              Sell Your Crop
            </Link>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-20 pointer-events-none">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-white">
            <path d="M40,-62.7C53.3,-56.3,66.5,-47.5,73.1,-35.3C79.7,-23.1,79.7,-7.6,76.5,6.5C73.3,20.6,66.9,33.3,57.5,44.4C48,55.5,35.5,64.9,21.9,69.5C8.3,74.1,-6.4,73.9,-20.5,69.5C-34.6,65.1,-48.1,56.5,-58.5,45.1C-68.9,33.7,-76.2,19.5,-77.8,4.7C-79.5,-10.1,-75.4,-25.5,-67.2,-38.7C-58.9,-51.9,-46.5,-62.9,-33.1,-69.3C-19.6,-75.6,-5.2,-77.3,8.1,-88.4C21.4,-99.5,33.5,-120,40,-62.7Z" transform="translate(100 100)" />
          </svg>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12">
        <aside className="w-full lg:w-72 space-y-10">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 text-on-surface-variant w-5 h-5" />
            <input 
              type="text" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-surface-container border border-outline rounded-xl focus:ring-2 focus:ring-primary outline-none font-body text-on-surface" 
              placeholder="Search harvest..."
            />
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-widest text-primary mb-6 flex items-center gap-2">
              <Filter size={16} /> Filters
            </h3>
            <div className="space-y-6">
              <section>
                <h4 className="font-bold text-sm mb-4">CATEGORY</h4>
                <div className="space-y-2">
                  {['All', 'Fruits', 'Vegetables', 'Grains', 'Dairy', 'Spices'].map(cat => (
                    <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="radio" 
                        name="category"
                        className="w-4 h-4 text-primary focus:ring-primary" 
                        checked={category === cat} 
                        onChange={() => setCategory(cat)} 
                      />
                      <span className={`text-sm font-medium transition-colors ${category === cat ? 'text-primary font-bold' : 'text-on-surface group-hover:text-primary'}`}>{cat}</span>
                    </label>
                  ))}
                </div>
              </section>

              <section>
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-bold text-sm uppercase">Price Range</h4>
                  <span className="text-xs font-black text-primary">₹{priceRange}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="5000" 
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-primary h-1 bg-surface-container-high rounded-lg appearance-none cursor-pointer" 
                />
                <div className="flex justify-between mt-2 text-[10px] font-bold text-on-surface-variant uppercase">
                  <span>₹0</span>
                  <span>₹5000+</span>
                </div>
              </section>

              <section>
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-bold text-sm uppercase">Max Distance</h4>
                  <span className="text-xs font-black text-secondary">{maxDistance} km</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="2000" 
                  value={maxDistance}
                  onChange={(e) => setMaxDistance(Number(e.target.value))}
                  className="w-full accent-secondary h-1 bg-surface-container-high rounded-lg appearance-none cursor-pointer" 
                />
                {!userLocation && (
                  <p className="text-[10px] text-on-surface-variant/60 mt-2 italic flex items-center gap-1">
                    <NavigationIcon size={10} /> Allow location for local results
                  </p>
                )}
              </section>

              <div className="bg-secondary-fixed text-on-secondary-fixed p-5 rounded-2xl relative overflow-hidden shadow-sm">
                <TrendingUp size={48} className="absolute -right-4 -bottom-4 opacity-10" />
                <h5 className="font-black text-[10px] uppercase tracking-widest mb-2 flex items-center gap-2">
                  <TrendingDown size={14} /> Mandi Insight
                </h5>
                <p className="text-xs font-medium leading-relaxed">
                  Daily averages show direct-farm prices are currently **18% lower** than traditional mandis.
                </p>
              </div>
            </div>
          </div>
        </aside>

        <section className="flex-1">
          <div className="flex justify-between items-center mb-10 pb-4 border-b border-outline-variant">
            <div>
              <h2 className="text-3xl font-black text-primary font-headline">Fresh Harvest</h2>
              <p className="text-sm font-medium text-on-surface-variant">Curated produce direct from local farms</p>
            </div>
            <div className="flex items-center gap-4">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-surface border border-outline rounded-full px-6 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-primary cursor-pointer shadow-sm"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          <ProductGrid 
            category={category} 
            maxPrice={priceRange} 
            search={search} 
            sortBy={sortBy} 
            lat={userLocation?.lat}
            lng={userLocation?.lng}
            maxDistance={maxDistance}
          />
        </section>

      </div>
    </div>
  );
};

export default Marketplace;
