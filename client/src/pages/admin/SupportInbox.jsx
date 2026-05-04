import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Calendar, User, CheckCircle, Clock, Search, Filter, MessageSquare, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const SupportInbox = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('ALL');
  const [selectedMessage, setSelectedMessage] = useState(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await api.get('/support');
      setMessages(response.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/support/${id}`, { status });
      setMessages(messages.map(m => m.id === id ? { ...m, status } : m));
      if (selectedMessage?.id === id) {
        setSelectedMessage({ ...selectedMessage, status });
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const filteredMessages = messages.filter(m => {
    const matchesSearch = (m.firstName + ' ' + m.lastName + m.email + m.subject).toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'ALL' || m.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="pt-24 min-h-screen bg-surface p-6 lg:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 text-primary mb-2">
              <Link to="/consumer/dashboard" className="p-2 hover:bg-primary/10 rounded-full transition-colors">
                <ArrowLeft size={20} />
              </Link>
              <h1 className="text-4xl font-black font-headline tracking-tight">Support Inbox</h1>
            </div>
            <p className="text-on-surface-variant font-medium">Manage and respond to user inquiries.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-primary/10 text-primary px-4 py-2 rounded-full font-bold text-sm">
              {messages.length} Total Messages
            </span>
            <span className="bg-secondary/10 text-secondary px-4 py-2 rounded-full font-bold text-sm">
              {messages.filter(m => m.status === 'PENDING').length} Unresolved
            </span>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="relative col-span-1 lg:col-span-2">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
            <input 
              type="text" 
              placeholder="Search by name, email or subject..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-outline rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-2 bg-white border border-outline rounded-2xl px-4 py-3">
            <Filter size={20} className="text-on-surface-variant" />
            <select 
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="bg-transparent border-none outline-none font-bold text-on-surface w-full"
            >
              <option value="ALL">All Status</option>
              <option value="PENDING">Pending</option>
              <option value="RESOLVED">Resolved</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* List */}
          <div className="lg:col-span-1 space-y-4">
            {loading ? (
              [1, 2, 3].map(i => (
                <div key={i} className="h-24 bg-white rounded-3xl animate-pulse border border-outline-variant" />
              ))
            ) : filteredMessages.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 text-center border border-outline-variant">
                <p className="text-on-surface-variant font-bold">No messages found.</p>
              </div>
            ) : (
              filteredMessages.map(msg => (
                <motion.div 
                  key={msg.id}
                  layoutId={msg.id}
                  onClick={() => setSelectedMessage(msg)}
                  className={`p-6 rounded-3xl border cursor-pointer transition-all ${
                    selectedMessage?.id === msg.id 
                    ? 'border-primary bg-primary/5 shadow-lg' 
                    : 'border-outline-variant bg-white hover:border-primary/50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className={`text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest ${
                      msg.status === 'PENDING' ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'
                    }`}>
                      {msg.status}
                    </span>
                    <span className="text-[10px] text-on-surface-variant font-bold">
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="font-bold text-on-surface truncate mb-1">{msg.subject}</h3>
                  <p className="text-xs text-on-surface-variant truncate">{msg.firstName} {msg.lastName}</p>
                </motion.div>
              ))
            )}
          </div>

          {/* Details */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {selectedMessage ? (
                <motion.div 
                  key={selectedMessage.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[40px] p-8 lg:p-12 shadow-2xl border border-outline-variant h-full flex flex-col"
                >
                  <div className="flex flex-wrap items-center justify-between gap-6 mb-10 pb-10 border-b border-outline-variant">
                    <div className="flex items-center gap-5">
                      <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center text-primary">
                        <User size={32} />
                      </div>
                      <div>
                        <h2 className="text-2xl font-black text-primary font-headline">
                          {selectedMessage.firstName} {selectedMessage.lastName}
                        </h2>
                        <div className="flex items-center gap-2 text-on-surface-variant text-sm font-medium">
                          <Mail size={14} /> {selectedMessage.email}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {selectedMessage.status === 'PENDING' ? (
                        <button 
                          onClick={() => updateStatus(selectedMessage.id, 'RESOLVED')}
                          className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-2xl font-black hover:shadow-xl transition-all"
                        >
                          <CheckCircle size={20} /> Mark as Resolved
                        </button>
                      ) : (
                        <button 
                          onClick={() => updateStatus(selectedMessage.id, 'PENDING')}
                          className="flex items-center gap-2 bg-secondary/10 text-secondary px-6 py-3 rounded-2xl font-black"
                        >
                          <Clock size={20} /> Reopen Ticket
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="flex-1 space-y-8">
                    <div>
                      <span className="text-[10px] font-black uppercase text-on-surface-variant tracking-widest block mb-1">Subject</span>
                      <h3 className="text-xl font-black text-on-surface font-headline">{selectedMessage.subject}</h3>
                    </div>

                    <div>
                      <span className="text-[10px] font-black uppercase text-on-surface-variant tracking-widest block mb-4">Message</span>
                      <div className="bg-surface p-8 rounded-3xl text-on-surface whitespace-pre-wrap leading-relaxed font-medium">
                        {selectedMessage.message}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6 pt-10">
                      <div className="flex items-center gap-3 p-4 bg-surface-container rounded-2xl border border-outline-variant">
                        <Calendar className="text-primary" size={20} />
                        <div>
                          <p className="text-[10px] font-black text-on-surface-variant">SUBMITTED</p>
                          <p className="font-bold text-sm">{new Date(selectedMessage.createdAt).toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-surface-container rounded-2xl border border-outline-variant">
                        <MessageSquare className="text-primary" size={20} />
                        <div>
                          <p className="text-[10px] font-black text-on-surface-variant">TICKET ID</p>
                          <p className="font-bold text-sm uppercase">{selectedMessage.id.split('-')[0]}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-white rounded-[40px] border border-dashed border-outline-variant flex flex-col items-center justify-center p-20 text-center h-full">
                  <div className="w-20 h-20 bg-surface-container rounded-full flex items-center justify-center mb-6 text-on-surface-variant">
                    <Mail size={40} />
                  </div>
                  <h3 className="text-2xl font-black text-on-surface font-headline">No Message Selected</h3>
                  <p className="text-on-surface-variant max-w-xs mt-2">Select an inquiry from the inbox to view details and respond.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportInbox;
