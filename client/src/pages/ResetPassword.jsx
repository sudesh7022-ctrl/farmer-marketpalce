import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, ArrowRight, CheckCircle, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { resetPassword } = useAuth();
  
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const token = searchParams.get('token');

  useEffect(() => {
    if (!token) {
      setError('Invalid or missing reset token.');
    }
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await resetPassword(token, newPassword);
      setSuccess(true);
      setTimeout(() => navigate('/'), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password. The link may be expired.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen bg-surface flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-surface-container rounded-[40px] p-8 lg:p-12 border border-outline-variant shadow-sm"
      >
        <div className="mb-8 text-center">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldCheck size={32} />
          </div>
          <h1 className="text-3xl font-black text-primary font-headline mb-2">Create New Password</h1>
          <p className="text-on-surface-variant font-medium">Please enter a strong password for your account.</p>
        </div>

        {success ? (
          <div className="text-center py-8 space-y-6">
            <div className="w-20 h-20 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle size={40} />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-primary">Password Updated!</h3>
              <p className="text-on-surface-variant">Your password has been reset successfully. Redirecting you to home...</p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-primary mb-2 font-headline">New Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-4 text-on-surface-variant" />
                  <input 
                    type="password" 
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-surface border border-outline rounded-2xl focus:ring-2 focus:ring-primary outline-none font-body" 
                    placeholder="••••••••" 
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-primary mb-2 font-headline">Confirm Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-4 text-on-surface-variant" />
                  <input 
                    type="password" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-surface border border-outline rounded-2xl focus:ring-2 focus:ring-primary outline-none font-body" 
                    placeholder="••••••••" 
                    required
                  />
                </div>
              </div>
            </div>

            {error && (
              <div className="p-4 bg-error/10 text-error rounded-xl text-sm font-bold border border-error/20">
                {error}
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading || !token}
              className="w-full bg-primary text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-primary/20 hover:translate-y-[-4px] transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 disabled:translate-y-0"
            >
              {loading ? 'Resetting...' : 'Reset Password'} <ArrowRight size={20} />
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
};

export default ResetPassword;
