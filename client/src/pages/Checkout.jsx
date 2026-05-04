import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, 
  Truck, 
  ChevronRight, 
  X, 
  CheckCircle2, 
  MapPin, 
  Navigation as NavigationIcon, 
  ShoppingBag,
  ArrowRight,
  ShieldEllipsis,
  CreditCard
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

import api from '../services/api';

const Checkout = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { cart, cartCount, clearCart, removeFromCart, updateQuantity } = useCart();
  const [success, setSuccess] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [purchasedItems, setPurchasedItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);


  const [shippingData, setShippingData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: '',
    city: '',
    pincode: '',
    useGPS: false
  });

  const subtotal = cart.reduce((sum, item) => sum + (item.marketPrice * (item.quantity || 1)), 0);
  const deliveryFee = 45;
  const total = subtotal + deliveryFee;

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }
    
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setShippingData(prev => ({
          ...prev,
          address: `Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)} (GPS Mode)`,
          useGPS: true
        }));
        setLoading(false);
      },
      (err) => {
        setError('Unable to retrieve your location');
        setLoading(false);
      }
    );
  };

  const handleRazorpayPayment = async (e) => {
    e.preventDefault();
    if (!shippingData.address || !shippingData.phone) {
      setError('Please provide shipping details');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      // 1. Get Razorpay Key from backend
      const { data: keyData } = await api.get('/payments/razorpay-key');
      
      // 2. Create Razorpay Order on server
      const { data: orderData } = await api.post('/payments/razorpay-order', {
        amount: total,
        receipt: `receipt_${Date.now()}`
      });

      // 3. Open Razorpay Checkout Modal
      const options = {
        key: keyData.key,
        amount: orderData.amount,
        currency: "INR",
        name: "Agro",
        description: "Fresh Farm Produce Purchase",
        image: "/logo.png",
        order_id: orderData.id,
        handler: async (response) => {
          try {
            // 3. Verify Payment Signature
            const verifyRes = await api.post('/payments/razorpay-verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            });

            if (verifyRes.data.success) {
              // 4. Finalize Internal Order
              const orderRes = await api.post('/orders', {
                items: cart,
                totalAmount: total,
                shippingAddress: shippingData.address,
                paymentIntentId: response.razorpay_payment_id,
                status: 'PAID'
              });

              setPlacedOrder(orderRes.data.order);
              setPurchasedItems([...cart]);
              setSuccess(true);
              clearCart();
            }
          } catch (err) {
            setError('Payment verification failed. Please contact support.');
          }
        },
        prefill: {
          name: shippingData.name,
          contact: shippingData.phone,
          email: user?.email || ""
        },
        theme: {
          color: "#2E7D32" // Primary Green
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response){
        setError(response.error.description);
      });
      rzp.open();
      
    } catch (err) {
      setError(err.response?.data?.message || 'Payment initiation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadReceipt = () => {
    if (!placedOrder) return;
    
    const receiptHtml = `
      <html>
        <head>
          <title>Receipt - #${placedOrder.id.slice(0, 8)}</title>
          <style>
            body { font-family: system-ui, sans-serif; padding: 40px; color: #111; max-width: 800px; margin: 0 auto; }
            .header { display: flex; justify-content: space-between; border-bottom: 2px solid #eee; padding-bottom: 20px; margin-bottom: 30px; }
            .logo { font-size: 24px; font-weight: 900; color: #2E7D32; }
            .order-id { color: #666; font-size: 14px; }
            .details { display: flex; justify-content: space-between; margin-bottom: 40px; }
            .table { width: 100%; border-collapse: collapse; }
            .table th, .table td { padding: 12px; text-align: left; border-bottom: 1px solid #eee; }
            .total-row { font-weight: 900; font-size: 18px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="logo">AGRO Marketplace</div>
            <div class="order-id">
              <strong>Order ID:</strong> #${placedOrder.id.slice(0, 8)}<br>
              <strong>Date:</strong> ${new Date().toLocaleDateString()}
            </div>
          </div>
          <div class="details">
            <div>
              <strong>Billed To:</strong><br>
              ${shippingData.name}<br>
              ${shippingData.phone}
            </div>
            <div>
              <strong>Shipping Address:</strong><br>
              ${shippingData.address}
            </div>
          </div>
          <table class="table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              ${purchasedItems.map(item => `
                <tr>
                  <td>${item.name}</td>
                  <td>${item.quantity || 1}</td>
                  <td>Rs. ${item.marketPrice.toFixed(2)}</td>
                  <td>Rs. ${(item.marketPrice * (item.quantity || 1)).toFixed(2)}</td>
                </tr>
              `).join('')}
              <tr>
                <td colspan="3" style="text-align: right"><strong>Subtotal:</strong></td>
                <td>Rs. ${subtotal.toFixed(2)}</td>
              </tr>
              <tr>
                <td colspan="3" style="text-align: right"><strong>Eco-Delivery Fee:</strong></td>
                <td>Rs. ${deliveryFee.toFixed(2)}</td>
              </tr>
              <tr class="total-row">
                <td colspan="3" style="text-align: right">Total Paid:</td>
                <td>Rs. ${total.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>
          <p style="text-align: center; margin-top: 50px; color: #666; font-size: 12px;">
            Thank you for supporting sustainable farming!
          </p>
        </body>
      </html>
    `;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(receiptHtml);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 250);
  };

  if (success) {
    return (
      <div className="pt-32 pb-20 flex flex-col items-center justify-center min-h-[90vh] text-center px-6">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }}
          className="w-32 h-32 bg-secondary text-white rounded-full flex items-center justify-center mb-10 shadow-2xl shadow-secondary/30 ring-8 ring-secondary/10"
        >
          <CheckCircle2 size={64} />
        </motion.div>
        <h2 className="text-5xl font-black text-primary font-headline mb-4 tracking-tighter">Order Confirmed!</h2>
        <p className="text-xl text-on-surface-variant max-w-lg mb-4 font-body font-medium">
          Order ID: <span className="font-black text-primary">#{placedOrder?.id?.slice(0, 8)}</span>
        </p>
        <p className="text-on-surface-variant max-w-lg mb-12 opacity-80 leading-relaxed font-body">
          We've notified the farmers. Your fresh harvest is being prepared for zero-emission delivery.
        </p>
        <div className="flex gap-4">
          <button 
            onClick={handleDownloadReceipt}
            className="bg-primary text-white px-10 py-5 rounded-2xl font-black text-lg shadow-xl hover:translate-y-[-4px] transition-all"
          >
            Download Receipt
          </button>
          <button 
            onClick={() => window.location.href = '/marketplace'}
            className="bg-surface border border-outline-variant text-primary px-10 py-5 rounded-2xl font-black text-lg hover:bg-white transition-all"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 bg-surface min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-5xl font-black text-primary font-headline tracking-tighter leading-none">Checkout</h1>
            <p className="text-on-surface-variant font-bold mt-2 flex items-center gap-2 opacity-60 uppercase tracking-widest text-xs">
              <ShieldEllipsis size={14} className="text-secondary" /> Secure Razorpay Loop
            </p>
          </div>
          <img src="/logo.png" className="h-12 opacity-20 grayscale" alt="" />
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Form Area */}
          <div className="flex-1">
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-surface-container rounded-3xl p-8 border border-outline-variant shadow-sm"
            >
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-4">
                  <span className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-black text-lg shadow-lg">1</span>
                  <h2 className="text-3xl font-black text-primary font-headline">Shipping Details</h2>
                </div>
                <button 
                  type="button"
                  onClick={handleGetLocation}
                  className="flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-xl font-bold text-sm hover:bg-secondary/20 transition-all"
                >
                  <NavigationIcon size={16} /> {loading ? 'Locating...' : 'Use Current GPS'}
                </button>
              </div>

              <form onSubmit={handleRazorpayPayment} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={shippingData.name}
                      onChange={(e) => setShippingData({...shippingData, name: e.target.value})}
                      className="w-full bg-surface border border-outline rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="+91..."
                      value={shippingData.phone}
                      onChange={(e) => setShippingData({...shippingData, phone: e.target.value})}
                      className="w-full bg-surface border border-outline rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary" 
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant">Shipping Address</label>
                    <textarea 
                      required
                      value={shippingData.address}
                      onChange={(e) => setShippingData({...shippingData, address: e.target.value})}
                      className="w-full bg-surface border border-outline rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary h-24"
                      placeholder="Locality, City, Landmark, Pincode..."
                    ></textarea>
                  </div>
                </div>
                
                <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10 flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <CreditCard className="text-primary" />
                  </div>
                  <div>
                    <p className="font-black text-primary uppercase text-xs tracking-widest">Razorpay Test Mode</p>
                    <p className="text-xs text-on-surface-variant font-bold leading-tight mt-1 opacity-70">
                      Standard UPI/Card checkout for India. No real money will be charged.
                    </p>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-white py-5 rounded-2xl font-black text-xl shadow-xl hover:translate-y-[-4px] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                >
                  {loading ? (
                    <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>Pay ₹{total.toFixed(2)} with Razorpay <ArrowRight size={24} /></>
                  )}
                </button>
                
                {error && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-error text-center font-black text-xs uppercase tracking-tighter bg-error/10 py-3 rounded-xl"
                  >
                    {error}
                  </motion.p>
                )}
              </form>
            </motion.section>
          </div>

          {/* Sidebar Area */}
          <aside className="w-full lg:w-[420px]">
             <div className="bg-white rounded-[40px] p-8 border border-outline-variant shadow-2xl shadow-primary/5 sticky top-28">
              <div className="flex justify-between items-center mb-8 pb-4 border-b border-outline-variant/30">
                <h3 className="text-2xl font-black text-primary font-headline tracking-tight">Order Summary</h3>
                <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-xs font-black tracking-widest uppercase">{cartCount} Items</span>
              </div>

              <div className="space-y-6 mb-8 max-h-[300px] overflow-y-auto pr-4 custom-scrollbar">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex gap-4 group">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-sm bg-surface-container">
                      <img src={item.imageUrl} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all" alt={item.name} />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-primary text-sm line-clamp-1">{item.name}</h4>
                        <button onClick={() => removeFromCart(item.id)} className="text-on-surface-variant hover:text-error transition-colors">
                          <X size={14} />
                        </button>
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center gap-2 bg-surface-container-low px-2 py-1 rounded-lg border border-outline-variant">
                          <button 
                            onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                            className="w-5 h-5 flex items-center justify-center text-primary hover:bg-primary/10 rounded"
                          >
                            -
                          </button>
                          <span className="text-xs font-black w-4 text-center">{item.quantity || 1}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                            className="w-5 h-5 flex items-center justify-center text-primary hover:bg-primary/10 rounded"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-black text-primary text-sm">₹{(item.marketPrice * (item.quantity || 1)).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-6 border-t border-outline-variant">
                <div className="flex justify-between text-sm font-bold text-on-surface-variant opacity-60">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-on-surface-variant opacity-60">
                  <span>Eco-Delivery Fee</span>
                  <span>₹{deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-3xl font-black text-primary font-headline pt-4 border-t border-dashed border-outline-variant">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
