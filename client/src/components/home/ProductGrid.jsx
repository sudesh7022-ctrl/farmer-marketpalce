import React, { useState, useEffect } from 'react';
import ProductCard from '../common/ProductCard';
import { getProducts } from '../../services/api';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ProductGrid = ({ category, maxPrice, search, sortBy, lat, lng, maxDistance, initialLimit = 12, showPagination = true }) => {
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({ page: 1, pages: 1, total: 0 });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Reset to page 1 when filters change
    setPage(1);
  }, [category, maxPrice, search, sortBy, maxDistance]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const params = {
          category: category !== 'All' ? category : undefined,
          maxPrice,
          search,
          sortBy,
          lat,
          lng,
          maxDistance,
          page,
          limit: initialLimit
        };
        const response = await getProducts(params);
        
        // Handle both old array format (for safety) and new object format
        const data = response.products || response;
        const metadata = response.meta || { page: 1, pages: 1, total: data.length };

        setMeta(metadata);
        
        if (data && data.length > 0) {
          setProducts(data.map(p => ({
            id: p.id,
            name: p.name,
            farmName: p.farmer?.name || 'Local Farm',
            marketPrice: p.price,
            mandiPrice: p.mandiRefPrice || p.price * 1.2,
            unit: p.unit,
            tag: p.quantity > 0 ? 'In Stock' : 'Out of Stock',
            imageUrl: p.imageUrl || 'https://via.placeholder.com/400x400?text=No+Image',
            distance: p.distance
          })));
        } else {
          setProducts([]);
        }
      } catch (err) {
        console.error('Failed to fetch products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category, maxPrice, search, sortBy, lat, lng, maxDistance, page, initialLimit]);


  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-surface-container h-80 rounded-3xl mb-4" />
            <div className="h-6 bg-surface-container rounded-full w-2/3 mb-2" />
            <div className="h-4 bg-surface-container rounded-full w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="py-20 text-center">
        <div className="bg-surface-container w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="material-symbols-outlined text-4xl text-on-surface-variant">search_off</span>
        </div>
        <h3 className="text-xl font-black text-primary mb-2">No harvest found</h3>
        <p className="text-on-surface-variant">Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {showPagination && meta.pages > 1 && (
        <div className="flex items-center justify-center gap-4 py-8 border-t border-outline-variant">
          <button 
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-2 rounded-full border border-outline hover:bg-surface-container disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          
          <div className="flex items-center gap-2">
            {[...Array(meta.pages)].map((_, i) => {
              const p = i + 1;
              // Simple pagination logic: show current, first, last, and neighbors
              if (
                p === 1 || 
                p === meta.pages || 
                (p >= page - 1 && p <= page + 1)
              ) {
                return (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-10 h-10 rounded-xl font-bold transition-all ${
                      page === p 
                        ? 'bg-primary text-white scale-110 shadow-lg' 
                        : 'hover:bg-surface-container text-on-surface'
                    }`}
                  >
                    {p}
                  </button>
                );
              }
              if (p === page - 2 || p === page + 2) {
                return <span key={p} className="text-on-surface-variant">...</span>;
              }
              return null;
            })}
          </div>

          <button 
            onClick={() => setPage(p => Math.min(meta.pages, p + 1))}
            disabled={page === meta.pages}
            className="p-2 rounded-full border border-outline hover:bg-surface-container disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
