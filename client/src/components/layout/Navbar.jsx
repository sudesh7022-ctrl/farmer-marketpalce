import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useChat } from '../../context/ChatContext';
import AuthModal from '../auth/AuthModal';

const Navbar = () => {
  const location = useLocation();
  const { cartCount } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { unreadCount } = useChat();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  
  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav className="fixed top-0 w-full z-[60] bg-surface/80 backdrop-blur-md border-b border-outline-variant/30">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-2xl font-black text-primary font-headline tracking-tight">Agro</Link>
            <div className="hidden md:flex items-center gap-6 font-headline tracking-tight">
              <Link 
                className={`font-bold transition-colors ${isActive('/') ? 'text-primary' : 'text-on-surface hover:text-primary'}`} 
                to="/"
              >
                Home
              </Link>
              
              {(!isAuthenticated || user?.role === 'CONSUMER') && (
                <Link 
                  className={`transition-colors px-2 py-1 rounded ${isActive('/marketplace') ? 'text-primary font-bold' : 'text-on-surface hover:bg-surface-container-low'}`} 
                  to="/marketplace"
                >
                  Marketplace
                </Link>
              )}

              <Link 
                className={`transition-colors px-2 py-1 rounded ${isActive('/sustainability') ? 'text-primary font-bold' : 'text-on-surface hover:bg-surface-container-low'}`} 
                to="/sustainability"
              >
                Sustainability
              </Link>
              <Link 
                className={`transition-colors px-2 py-1 rounded ${isActive('/mandi-prices') ? 'text-primary font-bold' : 'text-on-surface hover:bg-surface-container-low'}`} 
                to="/mandi-prices"
              >
                Mandi Prices
              </Link>

              {(!isAuthenticated || user?.role === 'FARMER') && (
                <Link 
                  className={`transition-colors px-2 py-1 rounded ${isActive('/farmer/register') ? 'text-primary font-bold' : 'text-on-surface hover:bg-surface-container-low'}`} 
                  to="/farmer/register"
                >
                  Sell Produce
                </Link>
              )}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="material-symbols-outlined text-on-surface-variant p-2 hover:bg-surface-container-low rounded-full transition-all active:scale-95"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? 'dark_mode' : 'light_mode'}
            </button>

            {isAuthenticated && user?.role === 'CONSUMER' && (
              <div className="relative">
                <Link to="/checkout" aria-label="Checkout" className="material-symbols-outlined text-primary p-2 hover:bg-surface-container-low rounded-full transition-all active:scale-95 duration-150 block">
                  shopping_cart
                </Link>
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-secondary text-on-secondary text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full pointer-events-none">
                    {cartCount}
                  </span>
                )}
              </div>
            )}

            
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                {user?.role === 'ADMIN' && (
                  <Link to="/admin/overview" className="hidden md:block text-sm font-black text-error hover:bg-error-container hover:text-on-error-container px-3 py-1 bg-error-container/50 rounded-lg transition-colors">
                    Admin
                  </Link>
                )}
                <Link 
                  to={user?.role === 'FARMER' ? '/farmer/dashboard' : user?.role === 'ADMIN' ? '/admin/overview' : '/consumer/dashboard'} 
                  className="hidden md:block text-sm font-bold text-primary hover:underline"
                >
                  My Dashboard
                </Link>
                <Link 
                  to="/messages" 
                  className="hidden md:flex items-center gap-1 text-sm font-bold text-on-surface-variant hover:text-primary transition-colors"
                >
                  Messages
                  {unreadCount > 0 && (
                    <span className="w-2 h-2 bg-error rounded-full animate-pulse shadow-[0_0_8px_rgba(255,0,0,0.5)]"></span>
                  )}
                </Link>
                <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-high border-2 border-primary-fixed group relative cursor-pointer" title="Click to logout">
                  <img 
                    alt="User profile" 
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=AgroUser" 
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity" onClick={logout}>
                    <span className="text-[10px] text-white font-bold">Logout</span>
                  </div>
                </div>
              </div>
            ) : (
              <button 
                onClick={() => setIsAuthOpen(true)}
                className="bg-primary text-on-primary px-6 py-2 rounded-full font-bold hover:bg-primary-container transition-all active:scale-95"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </nav>
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </>
  );
};


export default Navbar;

