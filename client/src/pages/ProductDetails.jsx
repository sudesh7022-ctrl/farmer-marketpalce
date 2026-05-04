import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProduct, toggleFavorite, checkFavorite, getReviews, getRecommendations, createReview } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { 
  Heart, 
  ShoppingCart, 
  Zap, 
  ShieldCheck, 
  Truck, 
  MapPin, 
  ChevronRight,
  Star,
  ArrowLeft,
  Calendar,
  Leaf,
  QrCode,
  Shield,
  MessageCircle
} from 'lucide-react';
import { optimizeImage } from '../utils/imageOptimizer';
import ChatWindow from '../components/chat/ChatWindow';
import ProductCard from '../components/common/ProductCard';
import { QRCodeSVG } from 'qrcode.react';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFavorited, setIsFavorited] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [showChat, setShowChat] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        setLoading(true);
        const [productData, reviewsData, recData] = await Promise.all([
          getProduct(id),
          getReviews(id),
          getRecommendations(id)
        ]);
        setProduct(productData);
        setReviews(reviewsData);
        setRecommendations(recData);
        
        if (isAuthenticated) {
          const favRes = await checkFavorite(id);
          setIsFavorited(favRes.isFavorite);
        }
      } catch (err) {
        console.error("Failed to fetch product data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProductData();
    window.scrollTo(0, 0); // Scroll to top when product changes
  }, [id, isAuthenticated]);

  const handleFavorite = async () => {
    if (!isAuthenticated) return alert("Please login to add favorites");
    try {
      const res = await toggleFavorite(id);
      setIsFavorited(res.isFavorite);
    } catch (err) {
      console.error("Error toggling favorite", err);
    }
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) return alert("Please sign in to add items to your cart.");
    for (let i = 0; i < quantity; i++) {
      addToCart({
        ...product,
        marketPrice: product.price,
        farmName: product.farmer?.name || 'Local Farm'
      });
    }
    alert("Added to cart!");
  };

  const handleBuyNow = () => {
    if (!isAuthenticated) return alert("Please sign in to buy items.");
    addToCart({
      ...product,
      marketPrice: product.price,
      farmName: product.farmer?.name || 'Local Farm'
    });
    navigate('/checkout');
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return alert("Please login to write a review");
    try {
      const newReview = await createReview({
        productId: id,
        rating: reviewRating,
        comment: reviewComment
      });
      setReviews([newReview, ...reviews]);
      setReviewComment('');
      alert("Review submitted successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to submit review");
    }
  };


  if (loading) {
    return (
      <div className="pt-32 pb-20 px-6 flex justify-center items-center min-h-screen">
        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-32 pb-20 px-6 text-center">
        <h2 className="text-3xl font-black text-primary">Product not found</h2>
        <button onClick={() => navigate('/marketplace')} className="mt-4 text-secondary font-bold">Back to Marketplace</button>
      </div>
    );
  }

  const savings = Math.round(((product.mandiRefPrice - product.price) / (product.mandiRefPrice || 1)) * 100);

  return (
    <div className="pt-24 pb-20 bg-surface min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-sm font-bold text-on-surface-variant mb-8 opacity-60">
          <button onClick={() => navigate('/marketplace')} className="hover:text-primary transition-colors">Marketplace</button>
          <ChevronRight size={14} />
          <span className="text-primary">{product.category}</span>
          <ChevronRight size={14} />
          <span className="truncate">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-surface-container rounded-[40px] p-8 lg:p-12 border border-outline-variant shadow-sm">
          {/* Image Gallery */}
          <div className="space-y-6">
            <div className="aspect-square rounded-3xl overflow-hidden bg-surface-container relative group border border-outline-variant/30">
              <img 
                src={optimizeImage(product.imageUrl, { width: 1200, height: 1200, crop: 'fill' }) || 'https://via.placeholder.com/800x800?text=No+Image'} 
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <button 
                onClick={handleFavorite}
                className={`absolute top-6 right-6 p-4 rounded-full backdrop-blur-md transition-all shadow-lg ${isFavorited ? 'bg-error text-white' : 'bg-surface-container-high text-on-surface hover:scale-110'}`}
              >
                <Heart size={24} fill={isFavorited ? "currentColor" : "none"} />
              </button>
              
              {savings > 0 && (
                <div className="absolute top-6 left-6 bg-secondary text-white px-4 py-2 rounded-xl font-black text-sm shadow-lg">
                  SAVE {savings}%
                </div>
              )}
            </div>
            
            <div className="flex gap-4 overflow-x-auto pb-2">
              {[0, 1, 2].map((i) => (
                <button 
                  key={i}
                  className={`w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 ${activeImage === i ? 'border-primary shadow-lg ring-4 ring-primary/10' : 'border-outline-variant hover:border-primary/50'}`}
                >
                  <img src={optimizeImage(product.imageUrl, { width: 300, height: 300, crop: 'fill' })} className="w-full h-full object-cover opacity-80" alt="" />
                </button>
              ))}
            </div>

            {/* Traceability Card */}
            <div className="p-6 bg-surface-container-low rounded-3xl border border-outline-variant/30 shadow-sm relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors"></div>
              <div className="flex items-start gap-6 relative z-10">
                <div className="p-2 bg-surface-container-high rounded-xl shadow-md border border-outline-variant/20">
                  <QRCodeSVG 
                    value={window.location.href} 
                    size={80}
                    level={"H"}
                    includeMargin={false}
                    imageSettings={{
                      src: "/favicon.ico",
                      x: undefined,
                      y: undefined,
                      height: 20,
                      width: 20,
                      excavate: true,
                    }}
                  />
                </div>
                <div>
                  <h4 className="text-lg font-black text-primary font-headline flex items-center gap-2 mb-1">
                    <QrCode size={20} className="text-secondary" /> Farm Traceability
                  </h4>
                  <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Certified Harvest ID: {product.id.slice(0,8).toUpperCase()}</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-[10px] font-black flex items-center gap-1">
                      <Shield size={10} /> VERIFIED FARMER
                    </span>
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-black flex items-center gap-1">
                      <Leaf size={10} /> 100% ORGANIC
                    </span>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs font-medium text-on-surface-variant leading-relaxed opacity-70">
                Scan this code to view the digital harvest certificate, pesticide-free lab reports, and GPS origin of this batch.
              </p>
            </div>
          </div>


          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest">{product.category}</span>
                <span className="flex items-center gap-1 text-secondary font-black text-sm">
                  <Star size={14} fill="currentColor" /> {product.averageRating || 'New'} ({product.reviewCount || 0} Reviews)
                </span>
              </div>

              <h1 className="text-5xl font-black text-primary font-headline tracking-tighter leading-none mb-4">{product.name}</h1>
              <p className="text-lg text-on-surface-variant font-body flex items-center gap-2">
                <MapPin size={18} className="text-secondary" /> 
                Grown at <span className="font-black text-primary underline decoration-secondary decoration-2 underline-offset-4 cursor-pointer">{product.farmer?.name || 'Sustainable Farm'}</span>
              </p>
            </div>

            <div className="p-8 bg-surface-container-highest rounded-3xl mb-8 border border-outline-variant/30 relative overflow-hidden">
              <div className="flex items-end gap-4 mb-2">
                <span className="text-5xl font-black text-primary font-body">₹{product.price?.toFixed(2) || '0.00'}</span>
                <span className="text-xl text-on-surface-variant/50 line-through font-body mb-1">₹{(product.mandiRefPrice || (product.price ? product.price * 1.2 : 0)).toFixed(2)}</span>
                <span className="text-secondary font-black text-lg mb-1 font-body">/{product.unit}</span>
              </div>
              <p className="text-sm font-bold text-secondary flex items-center gap-2 mb-6">
                <Zap size={14} /> You save ₹{((product.mandiRefPrice || (product.price ? product.price * 1.2 : 0)) - (product.price || 0)).toFixed(2)} compared to traditional retail.
              </p>

              <div className="flex items-center gap-6">
                <div className="flex items-center bg-surface border border-outline rounded-2xl p-1 shadow-inner">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 flex items-center justify-center text-2xl font-black text-primary hover:bg-surface-container-low rounded-xl transition-colors"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-black text-xl text-primary">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 flex items-center justify-center text-2xl font-black text-primary hover:bg-surface-container-low rounded-xl transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {(!isAuthenticated || user?.role === 'CONSUMER') && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                <button 
                  onClick={handleAddToCart}
                  className="flex-1 bg-surface border-2 border-primary text-primary py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-primary/5 transition-all active:scale-[0.98]"
                >
                  <ShoppingCart size={20} /> Add to Cart
                </button>
                <button 
                  onClick={handleBuyNow}
                  className="flex-1 bg-primary text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-xl shadow-primary/20 hover:translate-y-[-4px] transition-all active:scale-[0.98]"
                >
                  <Zap size={20} fill="currentColor" /> Buy Now
                </button>
              </div>
            )}

            {user?.role === 'FARMER' && (
              <div className="p-6 bg-secondary/5 rounded-2xl border border-secondary/20 mb-10 text-center">
                <p className="text-secondary font-bold">Farmer accounts are for selling produce. Switch to a consumer account to shop.</p>
              </div>
            )}

            {user?.role === 'CONSUMER' && (
              <button 
                onClick={() => setShowChat(true)}
                className="w-full bg-secondary/10 text-secondary py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-3 hover:bg-secondary/20 transition-all active:scale-[0.98] mb-10"
              >
                <MessageCircle size={18} /> Message Farmer
              </button>
            )}

            <div className="space-y-6 pt-8 border-t border-outline-variant/30">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary flex-shrink-0">
                  <Truck size={24} />
                </div>
                <div>
                  <h4 className="font-black text-primary text-sm uppercase tracking-wider">Zero-Emission Delivery</h4>
                  <p className="text-xs text-on-surface-variant font-medium leading-relaxed">Guaranteed fresh arrival within 24 hours of harvest. Straight to your door.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section - Amazon Style */}
        <div className="mt-24 pt-20 border-t border-outline-variant/30">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <h3 className="text-3xl font-black text-primary font-headline mb-6">Customer Reviews</h3>
              <div className="flex items-center gap-4 mb-8">
                <div className="text-6xl font-black text-primary">{product.averageRating || '0.0'}</div>
                <div>
                  <div className="flex text-secondary mb-1">
                    {[1,2,3,4,5].map(i => <Star key={i} size={18} fill={product.averageRating >= i ? "currentColor" : "none"} />)}
                  </div>
                  <p className="text-sm font-bold text-on-surface-variant">{product.reviewCount || 0} verified ratings</p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { star: 5, pct: 92 },
                  { star: 4, pct: 6 },
                  { star: 3, pct: 2 },
                  { star: 2, pct: 0 },
                  { star: 1, pct: 0 },
                ].map((row) => (
                  <div key={row.star} className="flex items-center gap-4 text-sm font-bold text-on-surface-variant">
                    <span className="w-4">{row.star}</span>
                    <div className="flex-1 h-2 bg-surface-container-high rounded-full overflow-hidden">
                      <div className="h-full bg-secondary" style={{ width: `${row.pct}%` }}></div>
                    </div>
                    <span className="w-10 text-right opacity-60">{row.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex-1 space-y-10">
              <div className="flex justify-between items-center pb-6 border-b border-outline-variant/30">
                <h4 className="text-xl font-black text-primary font-headline">Customer Feedback</h4>
              </div>
              
              {/* Review Form */}
              {isAuthenticated && user?.role === 'CONSUMER' && (
                <form onSubmit={handleSubmitReview} className="bg-surface-container rounded-3xl p-8 border border-outline-variant/30 mb-12">
                  <h4 className="font-black text-primary mb-4">Share your experience</h4>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-sm font-bold text-on-surface-variant">Rating:</span>
                    <div className="flex gap-1 text-secondary">
                      {[1,2,3,4,5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className="hover:scale-110 transition-transform"
                        >
                          <Star size={24} fill={reviewRating >= star ? "currentColor" : "none"} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="What did you like about this harvest?"
                    className="w-full bg-surface border border-outline-variant rounded-2xl p-4 text-sm focus:ring-2 focus:ring-primary outline-none min-h-[100px] mb-4"
                    required
                  />
                  <button type="submit" className="bg-primary text-white px-8 py-3 rounded-xl font-black text-sm shadow-lg hover:translate-y-[-2px] transition-all">
                    Submit Review
                  </button>
                </form>
              )}

              {reviews.length === 0 ? (
                <p className="text-on-surface-variant opacity-60 italic">No reviews yet. Be the first to share your thoughts!</p>
              ) : (
                reviews.map((rev, i) => (
                  <div key={rev.id || i} className="space-y-3 pb-8 border-b border-outline-variant/10">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center font-bold text-xs text-primary">
                        {rev.user?.name?.[0] || 'U'}
                      </div>
                      <div>
                        <span className="block font-black text-sm text-primary">{rev.user?.name || 'Anonymous'}</span>
                        <div className="flex text-secondary scale-75 origin-left -mt-1">
                          {[...Array(5)].map((_, j) => (
                            <Star key={j} size={14} fill={rev.rating > j ? "currentColor" : "none"} />
                          ))}
                        </div>
                      </div>
                      <span className="ml-auto text-[10px] font-black uppercase text-on-surface-variant opacity-40">
                        {new Date(rev.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-on-surface-variant font-body text-sm leading-relaxed">{rev.comment}</p>
                  </div>
                ))
              )}
            </div>

          </div>
        </div>

        {/* Recommended Products - Flipkart Style */}
        <div className="mt-32">
          <h3 className="text-3xl font-black text-primary font-headline mb-10">You May Also Like</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {recommendations.length > 0 ? (
              recommendations.map(item => (
                <ProductCard key={item.id} product={item} />
              ))
            ) : (
              [1,2,3,4].map(i => (
                <div key={i} className="bg-surface-container rounded-3xl p-4 border border-outline-variant/30 animate-pulse">
                  <div className="aspect-square bg-surface-container-high rounded-2xl mb-4"></div>
                  <div className="h-4 bg-surface-container-high rounded-full w-2/3 mb-2"></div>
                  <div className="h-4 bg-surface-container-high rounded-full w-1/2"></div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {showChat && product.farmer && (
        <ChatWindow 
          participantId={product.farmerId} 
          participantName={product.farmer.name} 
          onClose={() => setShowChat(false)} 
        />
      )}
    </div>
  );
};

export default ProductDetails;
