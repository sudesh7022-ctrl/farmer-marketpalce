import React, { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { toggleFavorite, checkFavorite } from '../../services/api';
import { Heart, MapPin, Navigation as NavigationIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { optimizeImage } from '../../utils/imageOptimizer';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated, user } = useAuth();
  const [added, setAdded] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);

  // Map product data safely, handling both raw database fields and mapped fields
  const data = {
    id: product?.id || 'mock-id',
    name: product?.name || 'Organic Vine Tomatoes',
    farmName: product?.farmer?.name || product?.farmName || 'Local Farm',
    marketPrice: product?.marketPrice ?? product?.price ?? 0,
    mandiPrice: product?.mandiPrice ?? product?.mandiRefPrice ?? (product?.price ? product.price * 1.2 : 0),
    unit: product?.unit || 'kg',
    tag: product?.tag || (product?.quantity > 0 ? 'In Stock' : 'Out of Stock'),
    imageUrl: product?.imageUrl || 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?q=80&w=800&auto=format&fit=crop',
    distance: product?.distance
  };

  useEffect(() => {
    if (isAuthenticated && data.id !== 'mock-id') {
      const getFavStatus = async () => {
        try {
          const res = await checkFavorite(data.id);
          setIsFavorited(res.isFavorite);
        } catch (err) {
          console.error("Error checking favorite", err);
        }
      };
      getFavStatus();
    }
  }, [isAuthenticated, data.id]);

  const handleCardClick = () => {
    if (data.id !== 'mock-id') {
      navigate(`/product/${data.id}`);
    }
  };

  const handleFavorite = async (e) => {
    e.stopPropagation();
    if (!isAuthenticated) return alert("Please login to add favorites");
    try {
      const res = await toggleFavorite(data.id);
      setIsFavorited(res.isFavorite);
    } catch (err) {
      console.error("Error toggling favorite", err);
    }
  };

  const handleAdd = (e) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      alert("Please sign in to add items to your cart.");
      return;
    }
    addToCart(data);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const savings = Math.round(((data.mandiPrice - data.marketPrice) / (data.mandiPrice || 1)) * 100);

  return (
    <div 
      onClick={handleCardClick}
      className="bg-surface-container-lowest rounded-[2rem] p-4 transition-all hover:shadow-2xl hover:shadow-primary/5 group relative cursor-pointer border border-outline-variant/30"
    >
      {/* Favorite Button */}
      <button 
        onClick={handleFavorite}
        className={`absolute top-8 right-8 z-20 p-3 rounded-full backdrop-blur-md transition-all shadow-lg ${isFavorited ? 'bg-error text-white' : 'bg-surface-container-high text-on-surface hover:scale-110 hover:bg-surface-container-highest'}`}
      >
        <Heart size={20} fill={isFavorited ? "currentColor" : "none"} />
      </button>

      <div className="aspect-square rounded-[1.5rem] overflow-hidden mb-6 relative shadow-inner bg-surface-container">
        <img 
          alt={data.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" 
          src={optimizeImage(data.imageUrl, { width: 600, height: 600, crop: 'fill' })} 
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?q=80&w=800&auto=format&fit=crop';
          }}
        />
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className="bg-surface-container-highest/80 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-primary shadow-sm border border-outline-variant/20">{data.tag}</span>
          {savings > 0 && (
            <span className="bg-secondary text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">Save {savings}%</span>
          )}
        </div>
        
        {/* Hover overlay button */}
        {(!isAuthenticated || user?.role === 'CONSUMER') && (
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8 px-8">
            <button 
              onClick={handleAdd}
              className={`w-full ${added ? 'bg-secondary ring-4 ring-secondary/20' : 'bg-primary ring-4 ring-primary/20'} text-white py-4 rounded-2xl font-black text-sm tracking-widest uppercase transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 active:scale-95 shadow-2xl`}
            >
              {added ? 'Added to Cart' : 'Quick Add'}
            </button>
          </div>
        )}
      </div>

      <div className="px-1">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-black text-primary font-headline tracking-tighter leading-tight group-hover:text-secondary transition-colors">{data.name}</h3>
        </div>
        <p className="text-xs font-bold text-on-surface-variant/60 mb-6 flex items-center justify-between uppercase tracking-widest">
          <span className="flex items-center gap-2">
            <MapPin size={12} className="text-secondary" /> {data.farmName || 'Local Farm'}
          </span>
          {data.distance !== undefined && (
            <span className="text-primary flex items-center gap-1">
              <NavigationIcon size={10} className="rotate-45" /> {data.distance} km
            </span>
          )}
        </p>

        
        <div className="flex items-center justify-between p-4 bg-surface-container rounded-2xl border border-outline-variant/30 group-hover:bg-primary/5 transition-colors">
          <div>
            <span className="block text-[8px] uppercase tracking-widest text-on-surface-variant font-black opacity-50 mb-1">Our Price</span>
            <span className="text-xl font-black text-primary font-body">₹{data.marketPrice.toFixed(0)}<span className="text-xs opacity-50 ml-0.5">/{data.unit}</span></span>
          </div>
          <div className="text-right">
            <span className="block text-[8px] uppercase tracking-widest text-on-surface-variant font-black opacity-50 mb-1">Market Avg</span>
            <span className="text-sm line-through text-on-surface-variant/50 font-bold font-body">₹{data.mandiPrice.toFixed(0)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
