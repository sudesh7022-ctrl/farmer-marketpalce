import React, { useState, useEffect } from 'react';
import { getProfile, updateProfile } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { 
  User, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  CreditCard, 
  ExternalLink, 
  CheckCircle,
  AlertCircle,
  HelpCircle,
  Lock
} from 'lucide-react';
import { motion } from 'framer-motion';

const ProfileSettings = () => {
  const { updateAuthUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '' // Display name for location
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile();
        setFormData({
          name: data.name || '',
          phone: data.phone || '',
          locationLat: data.locationLat || '',
          locationLng: data.locationLng || ''
        });
      } catch (err) {
        console.error("Error fetching profile", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const res = await updateProfile(formData);
      updateAuthUser(res.user);
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to update profile. Please try again.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-center animate-pulse">Loading settings...</div>;

  return (
    <div className="max-w-4xl space-y-12">
      {/* Profile Section */}
      <section>
        <h2 className="text-2xl font-black text-primary font-headline mb-8 flex items-center gap-2">
          <User size={24} /> Personal Information
        </h2>
        
        <form onSubmit={handleSubmit} className="bg-surface-container rounded-3xl p-8 border border-outline-variant space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
                Full Name
              </label>
              <div className="relative">
                <input 
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-surface border border-outline-variant rounded-xl px-4 py-3 pl-11 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="Your Name"
                />
                <User size={18} className="absolute left-4 top-3.5 text-on-surface-variant/40" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
                Phone Number
              </label>
              <div className="relative">
                <input 
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-surface border border-outline-variant rounded-xl px-4 py-3 pl-11 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="+91 98765 43210"
                />
                <Phone size={18} className="absolute left-4 top-3.5 text-on-surface-variant/40" />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
              Delivery Location (Mock Coordinates)
            </label>
            <div className="flex gap-4">
              <div className="relative flex-1">
                <input 
                  type="text"
                  readOnly
                  value={formData.locationLat ? `${formData.locationLat}, ${formData.locationLng}` : 'Location not set'}
                  className="w-full bg-surface/50 border border-outline-variant rounded-xl px-4 py-3 pl-11 text-on-surface-variant"
                />
                <MapPin size={18} className="absolute left-4 top-3.5 text-on-surface-variant/40" />
              </div>
              <button type="button" className="bg-primary/5 text-primary px-6 py-3 rounded-xl font-bold hover:bg-primary/10 transition-colors">
                Update on Map
              </button>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between">
            {message && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }}
                className={`flex items-center gap-2 text-sm font-bold ${message.type === 'success' ? 'text-secondary' : 'text-error'}`}
              >
                {message.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                {message.text}
              </motion.div>
            )}
            <div className="flex-1" />
            <button 
              type="submit" 
              disabled={saving}
              className="bg-primary text-white px-8 py-3 rounded-full font-black hover:shadow-xl transition-all disabled:opacity-50 active:scale-95"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </section>

      {/* Payment Integration Guide Section */}
      <section>
        <h2 className="text-2xl font-black text-primary font-headline mb-8 flex items-center gap-2">
          <CreditCard size={24} /> Payment Integration (Developer Tools)
        </h2>
        
        <div className="bg-primary-container/30 rounded-3xl p-8 border border-primary/20 space-y-6">
          <div className="flex items-start gap-4">
            <div className="bg-primary/10 p-3 rounded-2xl text-primary mt-1">
              <HelpCircle size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary mb-2">How to integrate Payments for FREE?</h3>
              <p className="text-on-surface-variant mb-4 font-body leading-relaxed">
                You can implement full payment functionality without spending a single rupee by using <strong>Stripe Test Mode</strong> or <strong>Razorpay Sandbox</strong>.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="bg-surface rounded-2xl p-6 border border-outline-variant hover:border-primary transition-all">
                  <h4 className="font-black text-primary uppercase text-xs tracking-widest mb-4">Option 1: Stripe (Recommended)</h4>
                  <ul className="space-y-3 text-sm text-on-surface-variant font-medium">
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-secondary" /> Create free account at stripe.com</li>
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-secondary" /> Use "Test Mode" API keys</li>
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-secondary" /> Use fake card numbers (4242 4242...)</li>
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-secondary" /> Integrated Dashboard to see payments</li>
                  </ul>
                  <a href="https://stripe.com/docs/testing" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-primary font-bold text-xs">
                    View Integration Guide <ExternalLink size={14} />
                  </a>
                </div>

                <div className="bg-surface rounded-2xl p-6 border border-outline-variant hover:border-secondary transition-all">
                  <h4 className="font-black text-secondary uppercase text-xs tracking-widest mb-4">Option 2: Simulated Gateway</h4>
                  <p className="text-xs text-on-surface-variant/80 mb-4 font-medium leading-relaxed">
                    Build a custom internal logic that mimics a real payment flow. This allows you to test checkout flows without external APIs.
                  </p>
                  <ul className="space-y-3 text-sm text-on-surface-variant font-medium">
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-secondary" /> Instant setup (zero dependencies)</li>
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-secondary" /> Custom logic for success/failure</li>
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-secondary" /> Works 100% offline</li>
                  </ul>
                  <button className="mt-6 bg-secondary/10 text-secondary px-4 py-2 rounded-lg font-bold text-xs hover:bg-secondary/20 transition-all">
                    Try Simulation Below
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simulation Demo Section */}
      <section className="bg-surface-container rounded-3xl p-8 border border-outline-variant relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-bold text-primary">Simulated Checkout Test</h3>
              <p className="text-xs text-on-surface-variant font-bold">This simulates a real payment integration flow</p>
            </div>
            <Lock size={20} className="text-on-surface-variant/40" />
          </div>

          <div className="max-w-md bg-surface p-6 rounded-2xl border border-outline-variant shadow-lg mx-auto">
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-black uppercase tracking-widest opacity-60">Test Transaction</span>
                <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Dev Mode</span>
              </div>
              
              <div>
                <p className="text-[10px] uppercase font-black text-on-surface-variant mb-1">Testing Product</p>
                <div className="flex justify-between items-center bg-surface-container p-3 rounded-xl border border-outline-variant/30">
                  <span className="font-bold text-primary">Organic Harvest Box</span>
                  <span className="font-black">₹1,240.00</span>
                </div>
              </div>

              <button 
                onClick={() => alert("Simulation: Redirecting to (Dummy) Secure Gateway...")}
                className="w-full bg-primary text-white py-4 rounded-xl font-black shadow-lg hover:scale-[1.02] active:scale-95 transition-all mt-4"
              >
                Start Fake Payment
              </button>
              
              <div className="flex items-center justify-center gap-2 text-[10px] text-on-surface-variant font-bold opacity-60 pt-2">
                <ShieldCheck size={12} /> Securely encrypted via Virtual Gateway
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Account Security Placeholder */}
      <section className="pt-8 border-t border-outline-variant opacity-60">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-on-surface flex items-center gap-2">
            <Lock size={18} /> Password & Security
          </h3>
          <button disabled className="text-primary font-bold text-sm bg-primary/5 px-4 py-2 rounded-full">
            Coming Soon
          </button>
        </div>
      </section>
    </div>
  );
};

export default ProfileSettings;
