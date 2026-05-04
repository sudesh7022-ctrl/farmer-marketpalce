import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, Lock, MapPin, Tractor, ArrowRight } from 'lucide-react';

const FarmerRegister = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    farmName: '',
    location: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
  
  const { register, verifyEmail } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCodeChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newCode = [...verificationCode];
    newCode[index] = value.slice(-1);
    setVerificationCode(newCode);
    
    // Auto focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const code = verificationCode.join('');
      if (code.length !== 6) {
        setError('Please enter all 6 digits');
        return;
      }
      const user = await verifyEmail(formData.email, code);
      navigate(user.role === 'FARMER' ? '/farmer/dashboard' : '/consumer/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed. Please check the code.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await register(formData.name, formData.email, formData.password, 'FARMER');
      setIsVerifying(true);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen bg-surface">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl mx-auto bg-surface-container rounded-3xl p-10 shadow-2xl border border-outline-variant"
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="p-4 bg-primary/10 rounded-2xl text-primary">
            <Tractor size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-primary font-headline tracking-tight">
              {isVerifying ? 'Verify Your Email' : 'Farmer Registration'}
            </h1>
            <p className="text-on-surface-variant font-body">
              {isVerifying ? `We've sent a code to ${formData.email}` : 'Grow your business by connecting directly with consumers.'}
            </p>
          </div>
        </div>
        
        {isVerifying ? (
          <form onSubmit={handleVerify} className="space-y-8">
            <div className="flex justify-between gap-2 md:gap-4 px-2">
              {verificationCode.map((digit, idx) => (
                <input
                  key={idx}
                  id={`code-${idx}`}
                  type="text"
                  value={digit}
                  onChange={(e) => handleCodeChange(idx, e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Backspace' && !digit && idx > 0) {
                      const prevInput = document.getElementById(`code-${idx - 1}`);
                      if (prevInput) prevInput.focus();
                    }
                  }}
                  className="w-full h-16 text-center text-3xl font-black text-primary bg-surface border border-outline rounded-2xl focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all shadow-sm"
                  maxLength={1}
                  required
                />
              ))}
            </div>

            {error && <p className="bg-error/10 text-error text-sm font-bold p-4 rounded-xl text-center">{error}</p>}

            <div className="space-y-4">
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-primary text-on-primary py-5 rounded-2xl font-black text-lg shadow-xl hover:shadow-primary/20 transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3"
              >
                {loading ? 'Verifying...' : 'Verify & Enter Dashboard'} <ArrowRight size={22} />
              </button>
              
              <button 
                type="button"
                onClick={() => setIsVerifying(false)}
                className="w-full text-on-surface-variant font-bold text-sm hover:underline"
              >
                Back to registration
              </button>
            </div>

            <p className="text-xs text-center text-on-surface-variant/60 font-medium italic">
              *If you don't receive the email, please check your server terminal for the verification code.
            </p>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 font-body">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-xs font-black text-primary px-1 uppercase tracking-widest">Full Name</label>
                <div className="relative">
                  <User size={18} className="absolute left-4 top-4 text-on-surface-variant" />
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-surface border border-outline focus:ring-2 focus:ring-primary outline-none transition-all shadow-sm" 
                    placeholder="Arjun Singh" 
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-primary px-1 uppercase tracking-widest">Farm Name</label>
                <div className="relative">
                  <Tractor size={18} className="absolute left-4 top-4 text-on-surface-variant" />
                  <input 
                    type="text" 
                    name="farmName"
                    value={formData.farmName}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-surface border border-outline focus:ring-2 focus:ring-primary outline-none transition-all shadow-sm" 
                    placeholder="Green Valley Farms" 
                    required
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-primary px-1 uppercase tracking-widest">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-4 text-on-surface-variant" />
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-surface border border-outline focus:ring-2 focus:ring-primary outline-none transition-all shadow-sm" 
                  placeholder="name@farm.com" 
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-primary px-1 uppercase tracking-widest">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-4 text-on-surface-variant" />
                <input 
                  type="password" 
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-surface border border-outline focus:ring-2 focus:ring-primary outline-none transition-all shadow-sm" 
                  placeholder="••••••••" 
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-primary px-1 uppercase tracking-widest">Location</label>
              <div className="relative">
                <MapPin size={18} className="absolute left-4 top-4 text-on-surface-variant" />
                <input 
                  type="text" 
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-surface border border-outline focus:ring-2 focus:ring-primary outline-none transition-all shadow-sm" 
                  placeholder="Nagpur, Maharashtra" 
                  required
                />
              </div>
            </div>

            {error && <p className="bg-error/10 text-error text-sm font-bold p-4 rounded-xl">{error}</p>}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-primary text-on-primary py-5 rounded-2xl font-black text-lg shadow-xl hover:shadow-primary/20 transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3"
            >
              {loading ? 'Creating Account...' : 'Continue to Verification'} <ArrowRight size={22} />
            </button>
            
            <div className="text-center mt-6">
              <p className="text-on-surface-variant text-sm font-medium">
                Already have an account? <Link to="/" className="text-secondary font-black hover:underline">Log In</Link>
              </p>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
};

export default FarmerRegister;
