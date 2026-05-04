import React, { useState, useEffect } from 'react';
import { getFavorites } from '../../services/api';
import ProductCard from '../common/ProductCard';
import { Heart, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

const FavoritesList = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const data = await getFavorites();
        setFavorites(data);
      } catch (err) {
        console.error("Error fetching favorites", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, []);

  if (loading) return <div className="p-8 text-center animate-pulse">Loading favorites...</div>;

  if (favorites.length === 0) {
    return (
      <div className="bg-surface-container rounded-3xl p-12 text-center border border-outline-variant">
        <Heart size={48} className="mx-auto text-on-surface-variant/40 mb-4" />
        <h3 className="text-xl font-bold text-primary mb-2">No favorites yet</h3>
        <p className="text-on-surface-variant">Save products you love to find them easily later.</p>
        <button className="mt-6 bg-primary text-white px-8 py-3 rounded-full font-bold hover:shadow-lg transition-all">
          Explore Marketplace
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-black text-primary font-headline">My Favorites</h2>
        <span className="bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-bold">{favorites.length} Items</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {favorites.map((fav) => (
          <motion.div 
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            key={fav.id}
          >
            <ProductCard product={fav.product} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FavoritesList;
