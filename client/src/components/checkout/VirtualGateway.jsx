import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, 
  CheckCircle2, 
  X, 
  QrCode, 
  Smartphone, 
  CreditCard, 
  Lock,
  ArrowRight,
  Loader2,
  RefreshCw
} from 'lucide-react';

const VirtualGateway = ({ amount, onPaymentSuccess, onCancel }) => {
  const [step, setStep] = useState('selection'); // selection, processing, success
  const [selectedMethod, setSelectedMethod] = useState(null);

  const handlePay = () => {
    setStep('processing');
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        onPaymentSuccess();
      }, 2000);
    }, 2500);
  };

  const methods = [
    { id: 'upi', name: 'UPI (PhonePe, GPay, Paytm)', icon: <Smartphone className="text-blue-500" /> },
    { id: 'qr', name: 'Scan QR Code', icon: <QrCode className="text-purple-500" /> },
    { id: 'card', name: 'Stored Cards', icon: <CreditCard className="text-emerald-500" /> },
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onCancel}
      />

      <motion.div 
        layout
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
      >
        <div className="p-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
                <ShieldCheck className="text-white w-5 h-5" />
              </div>
              <span className="font-black text-primary uppercase tracking-tighter text-sm">Secure Arboretum Pay</span>
            </div>
            <button onClick={onCancel} className="p-2 hover:bg-surface rounded-full transition-colors">
              <X size={20} className="text-on-surface-variant" />
            </button>
          </div>

          <AnimatePresence mode="wait">
            {step === 'selection' && (
              <motion.div 
                key="selection"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
              >
                <div className="mb-8">
                  <p className="text-on-surface-variant font-bold text-sm uppercase tracking-widest mb-1">Payable Amount</p>
                  <h2 className="text-5xl font-black text-primary tracking-tighter">₹{amount.toFixed(2)}</h2>
                </div>

                <div className="space-y-3 mb-8">
                  {methods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setSelectedMethod(method.id)}
                      className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${
                        selectedMethod === method.id 
                        ? 'border-primary bg-primary/5 ring-4 ring-primary/5' 
                        : 'border-outline-variant hover:border-primary/30 bg-surface'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${selectedMethod === method.id ? 'bg-primary/10' : 'bg-surface-container'}`}>
                          {method.icon}
                        </div>
                        <span className="font-bold text-on-surface">{method.name}</span>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedMethod === method.id ? 'border-primary bg-primary' : 'border-outline-variant'}`}>
                        {selectedMethod === method.id && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                    </button>
                  ))}
                </div>

                {selectedMethod === 'qr' && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="mb-8 p-4 bg-surface-container rounded-3xl flex flex-col items-center gap-4 border border-dashed border-outline-variant"
                  >
                    <div className="relative p-2 bg-white rounded-2xl shadow-sm border border-outline-variant">
                       {/* Mock QR Code */}
                       <div className="w-32 h-32 bg-primary/5 flex items-center justify-center border-4 border-primary/10 rounded-xl">
                          <QrCode size={64} className="text-primary/20" />
                          <div className="absolute inset-0 flex items-center justify-center">
                             <div className="w-2 h-2 bg-primary rounded-full animate-ping" />
                          </div>
                       </div>
                    </div>
                    <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest text-center leading-tight">
                      Scan this Virtual QR using<br/>GPay, PhonePe or any BHIM UPI App
                    </p>
                  </motion.div>
                )}

                <button
                  disabled={!selectedMethod}
                  onClick={handlePay}
                  className="w-full bg-primary text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-primary/10 hover:translate-y-[-2px] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-40 disabled:grayscale"
                >
                  Pay ₹{amount.toFixed(2)} Securely <ArrowRight size={20} />
                </button>
                
                <div className="flex items-center justify-center gap-2 mt-6 opacity-40 grayscale pointer-events-none">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" className="h-4" alt="UPI" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Rupay-Logo.png/640px-Rupay-Logo.png" className="h-2" alt="RuPay" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Mastercard_2019_logo.svg/1200px-Mastercard_2019_logo.svg.png" className="h-3" alt="Mastercard" />
                </div>
              </motion.div>
            )}

            {step === 'processing' && (
              <motion.div 
                key="processing"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-12"
              >
                <div className="relative mb-8">
                  <Loader2 className="w-20 h-20 text-primary animate-spin" strokeWidth={1} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <RefreshCw className="w-8 h-8 text-primary/40 animate-pulse" />
                  </div>
                </div>
                <h3 className="text-2xl font-black text-primary font-headline mb-2">Securing Connection...</h3>
                <p className="text-on-surface-variant font-medium text-center max-w-[200px]">
                  Talking to your bank securely. Please do not refresh.
                </p>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 12 }}
                  className="w-24 h-24 bg-secondary text-white rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-secondary/20"
                >
                  <CheckCircle2 size={48} />
                </motion.div>
                <h3 className="text-3xl font-black text-primary font-headline mb-2 leading-none">Successful!</h3>
                <p className="text-secondary font-black uppercase tracking-widest text-xs mb-8">Verification code: 812903</p>
                
                <div className="w-full bg-secondary/5 border border-secondary/20 p-4 rounded-2xl flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
                    <Lock size={20} strokeWidth={3} />
                  </div>
                  <p className="text-[10px] font-bold text-secondary/80 leading-tight">
                    This was a Virtual Test Payment. In production, this would be handled by Razorpay or UPI.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer info */}
        <div className="bg-surface-container py-4 flex items-center justify-center gap-4 text-[10px] font-black text-on-surface-variant opacity-40 uppercase tracking-widest">
          <span className="flex items-center gap-1"><Lock size={10} /> 256-bit AES</span>
          <span className="w-1 h-1 bg-on-surface-variant rounded-full" />
          <span>PCI-DSS Compliant</span>
        </div>
      </motion.div>
    </div>
  );
};

export default VirtualGateway;
