import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Tractor, Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AuthModal = ({ isOpen, onClose }) => {
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('CONSUMER');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  
  const { login, register, verifyEmail, forgotPassword, googleLogin } = useAuth();
  const navigate = useNavigate();

  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const code = verificationCode.join('');
      if (code.length !== 6) {
        setError('Please enter all 6 digits');
        return;
      }
      const user = await verifyEmail(email, code);
      onClose();
      navigate(user.role === 'FARMER' ? '/farmer/dashboard' : '/consumer/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed. Please check the code.');
    }
  };

  const handleCodeChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newCode = [...verificationCode];
    newCode[index] = value.slice(-1);
    setVerificationCode(newCode);
    
    // Auto focus next input
    if (value && index < 5) {
      document.getElementById(`code-${index + 1}`).focus();
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setError('');
      const loggedUser = await googleLogin(role);
      onClose();
      navigate(loggedUser.role === 'FARMER' ? '/farmer/dashboard' : '/consumer/dashboard');
    } catch (err) {
      console.error('Google login error:', err);
      setError(err.message || 'Google login failed');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isForgotPassword) {
        await forgotPassword(email);
        setResetSent(true);
        return;
      }

      if (isLogin) {
        const user = await login(email, password);
        onClose();
        navigate(user.role === 'FARMER' ? '/farmer/dashboard' : '/consumer/dashboard');
      } else {
        const user = await register(name, email, password, role);
        onClose();
        navigate(user.role === 'FARMER' ? '/farmer/dashboard' : '/consumer/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Authentication failed');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative bg-surface w-full max-w-md rounded-2xl shadow-2xl overflow-hidden overflow-y-auto max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-6 pb-0 flex justify-between items-center">
          <h2 className="text-2xl font-black text-primary font-headline">
            {isVerifying ? 'Verify Email' : (isForgotPassword ? 'Reset Password' : (isLogin ? 'Welcome back' : 'Create Account'))}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-surface-container-low rounded-full transition-colors">
            <X className="w-6 h-6 text-on-surface-variant" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 pt-4">
          <AnimatePresence mode="wait">
            {resetSent ? (
              <motion.div 
                key="reset-sent"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                  <Mail size={32} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">Check your email</h3>
                <p className="text-on-surface-variant mb-8">We've sent a password reset link to <span className="text-primary font-bold">{email}</span></p>
                <button 
                  onClick={() => { setResetSent(false); setIsForgotPassword(false); }}
                  className="w-full bg-primary text-white py-4 rounded-xl font-black"
                >
                  Back to Login
                </button>
              </motion.div>
            ) : isVerifying ? (
              <motion.div 
                key="verifying"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 py-4"
              >
                <div className="text-center space-y-2">
                  <p className="text-on-surface-variant text-sm font-medium">We've sent a 6-digit code to</p>
                  <p className="text-primary font-black">{email}</p>
                </div>

                <form onSubmit={handleVerify} className="space-y-6">
                  <div className="flex justify-between gap-2">
                    {verificationCode.map((digit, idx) => (
                      <input
                        key={idx}
                        id={`code-${idx}`}
                        type="text"
                        value={digit}
                        onChange={(e) => handleCodeChange(idx, e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Backspace' && !digit && idx > 0) {
                            document.getElementById(`code-${idx - 1}`).focus();
                          }
                        }}
                        className="w-12 h-14 text-center text-2xl font-black text-primary bg-surface border border-outline rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all"
                        maxLength={1}
                        required
                      />
                    ))}
                  </div>

                  {error && <p className="text-error text-sm font-bold bg-error/10 p-3 rounded-lg text-center">{error}</p>}

                  <button type="submit" className="w-full bg-primary text-on-primary py-4 rounded-xl font-black text-lg shadow-lg hover:shadow-primary/20 transition-all active:scale-[0.98]">
                    Verify & Continue
                  </button>

                  <button 
                    type="button"
                    onClick={() => setIsVerifying(false)}
                    className="w-full text-on-surface-variant font-bold text-sm hover:underline"
                  >
                    Back to Login
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div key="auth-form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {/* Role Selector Tabs (Only if not in Forgot Password) */}
                {!isForgotPassword && (
                  <div className="flex bg-surface-container-low p-1 rounded-xl mb-8">
                    <button 
                      onClick={() => setRole('CONSUMER')}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition-all ${role === 'CONSUMER' ? 'bg-primary text-white shadow-md' : 'text-on-surface hover:bg-surface-container-high'}`}
                    >
                      <User size={18} /> Consumer
                    </button>
                    <button 
                      onClick={() => setRole('FARMER')}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition-all ${role === 'FARMER' ? 'bg-primary text-white shadow-md' : 'text-on-surface hover:bg-surface-container-high'}`}
                    >
                      <Tractor size={18} /> Farmer
                    </button>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  {!isLogin && !isForgotPassword && (
                    <div>
                      <label className="block text-sm font-bold text-primary mb-2 font-headline">Full Name</label>
                      <div className="relative">
                        <User size={18} className="absolute left-4 top-3.5 text-on-surface-variant" />
                        <input 
                          type="text" 
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full pl-12 pr-4 py-3 bg-surface border border-outline rounded-xl focus:ring-2 focus:ring-primary outline-none font-body" 
                          placeholder="Arjun Singh" 
                          required
                        />
                      </div>
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-bold text-primary mb-2 font-headline">Email Address</label>
                    <div className="relative">
                      <Mail size={18} className="absolute left-4 top-3.5 text-on-surface-variant" />
                      <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-surface border border-outline rounded-xl focus:ring-2 focus:ring-primary outline-none font-body" 
                        placeholder="name@example.com" 
                        required
                      />
                    </div>
                  </div>
                  
                  {!isForgotPassword && (
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="block text-sm font-bold text-primary font-headline">Password</label>
                        {isLogin && (
                          <button 
                            type="button"
                            onClick={() => setIsForgotPassword(true)}
                            className="text-xs font-bold text-secondary hover:underline"
                          >
                            Forgot Password?
                          </button>
                        )}
                      </div>
                      <div className="relative">
                        <Lock size={18} className="absolute left-4 top-3.5 text-on-surface-variant" />
                        <input 
                          type="password" 
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full pl-12 pr-4 py-3 bg-surface border border-outline rounded-xl focus:ring-2 focus:ring-primary outline-none font-body" 
                          placeholder="••••••••" 
                          required
                        />
                      </div>
                    </div>
                  )}

                  {error && <p className="text-error text-sm font-bold bg-error/10 p-3 rounded-lg">{error}</p>}

                  <button type="submit" className="w-full bg-primary text-on-primary py-4 rounded-xl font-black text-lg shadow-lg hover:shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                    {isForgotPassword ? 'Send Reset Link' : (isLogin ? 'Sign In' : 'Create Account')} <ArrowRight size={20} />
                  </button>
                </form>

                <div className="mt-8 text-center space-y-4">
                  <button 
                    onClick={() => {
                      if (isForgotPassword) {
                        setIsForgotPassword(false);
                      } else {
                        setIsLogin(!isLogin);
                      }
                    }}
                    className="text-on-surface-variant hover:text-primary transition-colors font-bold text-sm"
                  >
                    {isForgotPassword ? 'Back to Login' : (isLogin ? "Don't have an account? Sign Up" : "Already have an account? Log In")}
                  </button>
                  
                  {!isForgotPassword && (
                    <>
                      <div className="flex items-center gap-4 text-on-surface-variant/40 py-2">
                        <div className="h-px bg-current flex-1"></div>
                        <span className="text-xs uppercase font-black tracking-widest">or</span>
                        <div className="h-px bg-current flex-1"></div>
                      </div>
                      <button 
                        onClick={handleGoogleLogin}
                        className="w-full flex items-center justify-center gap-3 py-3 border border-outline rounded-xl hover:bg-surface-container-low transition-colors font-bold"
                      >
                        <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
                        Continue with Google
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthModal;
