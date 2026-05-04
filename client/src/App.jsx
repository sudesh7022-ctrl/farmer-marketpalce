import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ChatWidget from './components/common/ChatWidget';

import { useAuth } from './context/AuthContext';
import { useCart } from './context/CartContext';
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import Sustainability from './pages/Sustainability';
import FarmerRegister from './pages/FarmerRegister';
import Support from './pages/Support';
import SupportInbox from './pages/admin/SupportInbox';
import FarmerDashboard from './pages/farmer/Dashboard';
import ConsumerDashboard from './pages/consumer/Dashboard';
import Checkout from './pages/Checkout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminOverview from './pages/admin/AdminOverview';
import UserManagement from './pages/admin/UserManagement';
import MarketOversight from './pages/admin/MarketOversight';
import GlobalOrders from './pages/admin/GlobalOrders';
import MandiPrices from './pages/MandiPrices';
import ProductDetails from './pages/ProductDetails';
import Messages from './pages/Messages';
import ResetPassword from './pages/ResetPassword';


import ProtectedRoute from './components/auth/ProtectedRoute';

function App() {
  const { user, isAuthenticated, loading } = useAuth();
  const [email, setEmail] = React.useState('');
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/mandi-prices" element={<MandiPrices />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/farmer/register" element={<FarmerRegister />} />

          <Route path="/support" element={<Support />} />
          <Route path="/messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
          <Route path="/reset-password" element={<ResetPassword />} />
          
          <Route 
            path="/farmer/dashboard" 
            element={
              <ProtectedRoute allowedRoles={['FARMER']}>
                <FarmerDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/consumer/dashboard" 
            element={
              <ProtectedRoute allowedRoles={['CONSUMER']}>
                <ConsumerDashboard />
              </ProtectedRoute>
            } 
          />
          <Route path="/checkout" element={<Checkout />} />
          
          {/* Admin Routes */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          >
            <Route path="overview" element={<AdminOverview />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="products" element={<MarketOversight />} />
            <Route path="orders" element={<GlobalOrders />} />
            <Route path="support" element={<SupportInbox />} />
          </Route>
        </Routes>
        
        {/* Newsletter Section - Global or specific? Let's leave it global as in original UI */}
        <section className="py-24 px-6 font-body">
          <div className="max-w-5xl mx-auto bg-primary-container rounded-xl p-12 md:p-20 relative overflow-hidden text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-tertiary-container/10 rounded-full -ml-32 -mb-32 blur-3xl"></div>
            
            {subscribed ? (
              <div className="relative z-10 text-on-primary-container">
                <h2 className="text-4xl font-black mb-4 font-headline">Thank you for joining!</h2>
                <p className="text-xl">You'll hear from the harvest soon.</p>
              </div>
            ) : (
              <>
                <h2 className="text-4xl md:text-5xl font-black text-on-primary-container mb-6 relative z-10 font-headline">Start Eating Better Today</h2>
                <p className="text-on-primary-container/80 text-xl mb-10 max-w-xl mx-auto relative z-10">Join 15,000+ families supporting local sustainable agriculture.</p>
                <form onSubmit={handleSubscribe} className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto relative z-10">
                  <input 
                    className="flex-1 px-6 py-4 rounded-lg bg-surface/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-primary-fixed" 
                    placeholder="Enter your email" 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="bg-primary-fixed text-on-primary-fixed px-8 py-4 rounded-lg font-bold hover:scale-105 transition-transform active:scale-95">
                    Subscribe
                  </button>
                </form>
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <ChatWidget />
    </div>

  );
}

export default App;
