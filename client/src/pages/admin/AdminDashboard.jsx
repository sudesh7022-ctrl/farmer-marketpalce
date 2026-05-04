import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, 
  Users, 
  ShoppingBag, 
  Settings, 
  Search, 
  Bell, 
  LayoutDashboard, 
  LifeBuoy, 
  LogOut,
  TrendingUp,
  Package,
  ArrowRightLeft,
  ShieldCheck,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminDashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Overview', path: '/admin/overview' },
    { icon: Users, label: 'Users', path: '/admin/users' },
    { icon: Package, label: 'Products', path: '/admin/products' },
    { icon: ArrowRightLeft, label: 'All Orders', path: '/admin/orders' },
    { icon: LifeBuoy, label: 'Support Inbox', path: '/admin/support' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-body">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="fixed left-0 top-0 h-screen bg-white border-r border-outline-variant z-50 flex flex-col shadow-xl"
      >
        {/* Logo */}
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <LayoutDashboard size={24} />
          </div>
          <AnimatePresence>
            {isSidebarOpen && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="font-black text-xl text-primary font-headline tracking-tight"
              >
                Arboretum <span className="text-on-surface-variant font-medium text-xs">Admin</span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Menu */}
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {menuItems.map((item) => (
            <Link 
              key={item.label}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all group relative ${
                location.pathname === item.path 
                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
              }`}
            >
              <item.icon size={22} className={`${location.pathname === item.path ? '' : 'group-hover:scale-110 transition-transform'}`} />
              {isSidebarOpen && (
                <span className="font-bold tracking-tight">{item.label}</span>
              )}
              {location.pathname === item.path && !isSidebarOpen && (
                <div className="absolute right-0 w-1 h-6 bg-white rounded-l-full" />
              )}
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-outline-variant space-y-2">
           <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-error hover:bg-error/10 transition-colors font-bold"
          >
            <LogOut size={22} />
            {isSidebarOpen && <span>Sign Out</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 transition-all duration-300" style={{ marginLeft: isSidebarOpen ? 280 : 80 }}>
        {/* Top Navbar */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-outline-variant sticky top-0 z-40 px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-surface-container-low rounded-xl text-on-surface-variant transition-colors"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="relative hidden md:block w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
              <input 
                type="text" 
                placeholder="Search global market..."
                className="w-full pl-12 pr-4 py-2.5 bg-surface-container-low border border-outline rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative p-2 text-on-surface-variant hover:bg-surface-container-low rounded-xl transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full ring-2 ring-white"></span>
            </button>
            
            <div className="flex items-center gap-4 pl-6 border-l border-outline-variant">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-black text-on-surface leading-tight">{user?.name || 'Administrator'}</p>
                <p className="text-[10px] font-black text-primary uppercase tracking-widest">{user?.role}</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-black shadow-inner border border-primary/20">
                {user?.name?.[0] || 'A'}
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="min-h-[calc(100vh-80px)]">
           <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
