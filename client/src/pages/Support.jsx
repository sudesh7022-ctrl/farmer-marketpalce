import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Mail, MessageSquare, Phone, ChevronDown, Send, ShieldCheck, LifeBuoy } from 'lucide-react';

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-outline-variant">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left hover:text-primary transition-colors"
      >
        <span className="text-lg font-bold font-headline">{question}</span>
        <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-on-surface-variant leading-relaxed font-body">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

import api from '../services/api';

const Support = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: 'Shipping & Delivery',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const faqs = [
    // ... existing faqs
    {
      question: "How do I start selling as a farmer?",
      answer: "Submit your registration through our 'Register as a Farmer' page. Once your location and farm details are verified, you can start listing your harvest immediately."
    },
    {
      question: "How does the direct delivery work?",
      answer: "Agro connects you directly with local farmers. When you place an order, the farmer prepares the harvest specifically for you, and our logistics partners ensure zero-waste delivery to your doorstep."
    },
    {
      question: "Is the pricing really better for farmers?",
      answer: "Yes! By removing the long chain of middlemen, we ensure farmers receive 30-40% more than the traditional Mandi prices while keeping high quality affordable for consumers."
    },
    {
      question: "How do you ensure produce quality?",
      answer: "We partner exclusively with certified organic and sustainable farms. Each harvest is inspected at the source and tracked via our impact-led logistics system."
    }
  ];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/support', formData);
      setSubmitted(true);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        subject: 'Shipping & Delivery',
        message: ''
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-surface">
      {/* Hero Section */}
      <section className="bg-primary/5 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex p-3 bg-surface-container-high rounded-2xl shadow-lg text-primary mb-8"
          >
            <LifeBuoy size={32} />
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-black text-primary font-headline mb-6 tracking-tight">How can we help?</h1>
          <p className="text-xl text-on-surface-variant font-body mb-10">Search our knowledge base or get in touch with our support team.</p>
          
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-on-surface-variant" size={24} />
            <input 
              type="text" 
              placeholder="Search for questions, terms, or topics..." 
              className="w-full pl-16 pr-8 py-5 bg-surface-container border border-outline rounded-2xl shadow-xl focus:ring-4 focus:ring-primary/10 outline-none transition-all text-lg font-body text-on-surface"
            />
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="max-w-7xl mx-auto px-6 -mt-10 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Mail, label: 'Email Support', detail: 'support@agro.farm', desc: 'Response within 24 hours' },
            { icon: MessageSquare, label: 'Live Chat', detail: 'Available 9AM - 6PM', desc: 'Avg. wait time: 2 mins' },
            { icon: Phone, label: 'Phone Line', detail: '+91 800 123 4567', desc: 'Mon - Sat support' }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-surface-container p-8 rounded-3xl border border-outline-variant shadow-lg hover:shadow-xl transition-all group"
            >
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <item.icon size={24} />
              </div>
              <h3 className="text-xl font-black text-primary font-headline mb-2">{item.label}</h3>
              <p className="text-on-surface font-bold mb-1">{item.detail}</p>
              <p className="text-sm text-on-surface-variant">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ & Form */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-3xl font-black text-primary font-headline mb-8">Frequently Asked Questions</h2>
            <div className="bg-surface-container rounded-3xl p-4 lg:p-8">
              {faqs.map((faq, idx) => (
                <FAQItem key={idx} {...faq} />
              ))}
            </div>
          </div>

          <div>
            <div className="bg-surface-container-high rounded-3xl p-10 shadow-2xl border border-outline-variant relative overflow-hidden">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10"
                  >
                    <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                      <ShieldCheck size={40} />
                    </div>
                    <h3 className="text-2xl font-black text-primary mb-2">Message Sent!</h3>
                    <p className="text-on-surface-variant font-medium mb-8">We've received your inquiry and will get back to you shortly.</p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="bg-primary text-white px-8 py-3 rounded-xl font-bold"
                    >
                      Send Another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <h2 className="text-3xl font-black text-primary font-headline mb-2">Still need help?</h2>
                    <p className="text-on-surface-variant mb-8">Send us a direct message and our team will assist you.</p>
                    
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-primary px-1">First Name</label>
                          <input 
                            type="text" 
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            required 
                            className="w-full px-4 py-3 bg-surface border border-outline rounded-xl focus:ring-2 focus:ring-primary outline-none" 
                            placeholder="Arjun" 
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-primary px-1">Last Name</label>
                          <input 
                            type="text" 
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            required 
                            className="w-full px-4 py-3 bg-surface border border-outline rounded-xl focus:ring-2 focus:ring-primary outline-none" 
                            placeholder="Singh" 
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-primary px-1">Email</label>
                        <input 
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required 
                          className="w-full px-4 py-3 bg-surface border border-outline rounded-xl focus:ring-2 focus:ring-primary outline-none" 
                          placeholder="arjun@example.com" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-primary px-1">Subject</label>
                        <select 
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-surface border border-outline rounded-xl focus:ring-2 focus:ring-primary outline-none text-on-surface"
                        >
                          <option>Shipping & Delivery</option>
                          <option>Farmer Registration</option>
                          <option>Payments & Billing</option>
                          <option>Account Access</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-primary px-1">Message</label>
                        <textarea 
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          required 
                          className="w-full px-4 py-3 bg-surface border border-outline rounded-xl focus:ring-2 focus:ring-primary outline-none h-32" 
                          placeholder="Tell us more about your issue..."
                        ></textarea>
                      </div>
                    </div>

                    {error && <p className="text-error text-xs font-bold">{error}</p>}

                    <button 
                      type="submit" 
                      disabled={loading}
                      className="w-full bg-primary text-white py-4 rounded-xl font-black text-lg flex items-center justify-center gap-3 hover:shadow-primary/20 transition-all disabled:opacity-50"
                    >
                      {loading ? 'Sending...' : 'Send Message'} <Send size={20} />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Support;
