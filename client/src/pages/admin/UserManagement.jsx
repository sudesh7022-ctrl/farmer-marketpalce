import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, Mail, Shield, Filter, MoreVertical, Trash2, Edit3, UserPlus, ArrowLeft, ExternalLink } from 'lucide-react';
import api from '../../services/api';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/admin/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(u => {
    const matchesSearch = (u.name + u.email).toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'ALL' || u.role === filter;
    return matchesSearch && matchesFilter;
  });

  const getRoleColor = (role) => {
    switch (role) {
      case 'ADMIN': return 'bg-rose-50 text-rose-600 border-rose-100';
      case 'FARMER': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      default: return 'bg-blue-50 text-blue-600 border-blue-100';
    }
  };

  return (
    <div className="p-8 lg:p-12 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-on-surface font-headline tracking-tight mb-2">User Management</h1>
          <p className="text-on-surface-variant font-medium">Oversee all marketplace participants and their activity.</p>
        </div>
        <button className="bg-primary text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-primary/20 hover:scale-105 transition-all flex items-center gap-3 active:scale-95">
          <UserPlus size={22} /> Add New User
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
          <input 
            type="text" 
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border border-outline rounded-2xl focus:ring-4 focus:ring-primary/10 outline-none transition-all shadow-sm"
          />
        </div>
        <div className="flex items-center gap-3 bg-white border border-outline rounded-2xl px-6 py-4 shadow-sm">
          <Filter size={20} className="text-on-surface-variant" />
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-transparent border-none outline-none font-black text-primary w-full cursor-pointer uppercase tracking-widest text-xs"
          >
            <option value="ALL">All Roles</option>
            <option value="ADMIN">Administrators</option>
            <option value="FARMER">Farmers</option>
            <option value="CONSUMER">Consumers</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-[40px] border border-outline-variant shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="px-8 py-6 font-black text-xs text-on-surface-variant uppercase tracking-widest">Participant</th>
                <th className="px-8 py-6 font-black text-xs text-on-surface-variant uppercase tracking-widest">Role</th>
                <th className="px-8 py-6 font-black text-xs text-on-surface-variant uppercase tracking-widest">Joined</th>
                <th className="px-8 py-6 font-black text-xs text-on-surface-variant uppercase tracking-widest text-right">Activity</th>
                <th className="px-8 py-6 font-black text-xs text-on-surface-variant uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {loading ? (
                [1,2,3,4,5].map(i => (
                  <tr key={i} className="animate-pulse">
                    <td colSpan="5" className="px-8 py-8"><div className="h-4 bg-surface-container-high rounded w-full" /></td>
                  </tr>
                ))
              ) : filteredUsers.map((user) => (
                <motion.tr 
                  key={user.id} 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="hover:bg-primary/5 transition-colors group"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-surface-container-high flex items-center justify-center text-primary font-black shadow-inner border border-outline-variant group-hover:border-primary/30 group-hover:bg-white transition-all">
                        {user.name[0]}
                      </div>
                      <div>
                        <p className="font-bold text-on-surface tracking-tight">{user.name}</p>
                        <p className="text-sm text-on-surface-variant">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-4 py-1.5 rounded-full text-xs font-black border tracking-widest uppercase ${getRoleColor(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-sm font-medium text-on-surface-variant italic">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex flex-col items-end">
                      <p className="text-sm font-black text-on-surface">
                        {user.role === 'FARMER' ? `${user._count.products} Products` : `${user._count.orders} Orders`}
                      </p>
                      <p className="text-[10px] font-black text-primary uppercase tracking-widest opacity-60">Lifetime Activity</p>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                       <button className="p-3 hover:bg-white hover:text-primary rounded-xl text-on-surface-variant border border-transparent hover:border-outline-variant transition-all">
                        <Edit3 size={18} />
                      </button>
                      <button className="p-3 hover:bg-rose-50 hover:text-rose-600 rounded-xl text-on-surface-variant border border-transparent hover:border-rose-100 transition-all">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {!loading && filteredUsers.length === 0 && (
          <div className="py-20 text-center">
            <div className="w-20 h-20 bg-surface-container rounded-full flex items-center justify-center mx-auto mb-6 text-on-surface-variant">
              <User size={40} />
            </div>
            <h3 className="text-2xl font-black text-on-surface font-headline tracking-tight">No participants found</h3>
            <p className="text-on-surface-variant font-medium">Try adjusting your search or filters.</p>
          </div>
        )}

        <div className="px-8 py-6 bg-surface-container-low border-t border-outline-variant flex justify-between items-center overflow-hidden">
          <p className="text-sm text-on-surface-variant font-bold italic">
            Showing {filteredUsers.length} of {users.length} total participants
          </p>
          <div className="flex gap-2 relative">
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mb-16 blur-2xl pointer-events-none"></div>
             <button className="px-4 py-2 border border-outline rounded-lg text-sm font-bold opacity-50 cursor-not-allowed">Previous</button>
             <button className="px-4 py-2 border border-outline rounded-lg text-sm font-bold hover:bg-white transition-colors">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
